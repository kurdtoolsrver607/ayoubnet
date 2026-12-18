import { get, onChildAdded, ref, set, update } from 'firebase/database';
import { db } from '../../firebase';
import {
  type CallMediaType,
  type CallMode,
  type CallSession,
  generateClientId,
  isSecureCallContext,
} from '../core/socialCore';

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
};

let sharedAudioCtx: AudioContext | null = null;

/**
 * Must be invoked synchronously inside a user tap/click handler on iOS Safari / WebView
 * BEFORE awaiting getUserMedia or network signaling.
 */
export function unlockAudioOnUserGesture(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume().catch(() => {});
    }
    const osc = sharedAudioCtx.createOscillator();
    const gain = sharedAudioCtx.createGain();
    gain.gain.value = 0.0001;
    osc.connect(gain);
    gain.connect(sharedAudioCtx.destination);
    osc.start();
    osc.stop(sharedAudioCtx.currentTime + 0.02);
  } catch {
    // ignore audio unlock errors on restricted headless browsers
  }
}

export function playSoftRingTone(): () => void {
  if (typeof window === 'undefined') return () => {};
  let stopped = false;
  let timer: number | null = null;

  const pulse = () => {
    if (stopped) return;
    try {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === 'suspended') void sharedAudioCtx.resume().catch(() => {});
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 587.33;
      gain.gain.setValueAtTime(0.06, sharedAudioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, sharedAudioCtx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(sharedAudioCtx.destination);
      osc.start();
      osc.stop(sharedAudioCtx.currentTime + 0.36);
    } catch {
      // ignore autoplay block until gesture
    }
    timer = window.setTimeout(pulse, 1700);
  };

  pulse();
  return () => {
    stopped = true;
    if (timer !== null) window.clearTimeout(timer);
  };
}

/**
 * Crisp Facebook-style pop/bloop chime played when selecting a reaction emoji.
 */
export function playReactionSound(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === 'suspended') void sharedAudioCtx.resume().catch(() => {});

    const t0 = sharedAudioCtx.currentTime;
    const osc = sharedAudioCtx.createOscillator();
    const gain = sharedAudioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, t0);
    osc.frequency.exponentialRampToValueAtTime(880, t0 + 0.065);
    osc.frequency.exponentialRampToValueAtTime(1180, t0 + 0.115);

    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.11, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.13);

    osc.connect(gain);
    gain.connect(sharedAudioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.135);
  } catch {
    // ignore audio errors if blocked
  }
}

/**
 * Picks a MediaRecorder MIME type supported on both iOS Safari (audio/mp4) and Chromium/Android (audio/webm).
 */
export function pickSupportedAudioMime(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/mp4;codecs=mp4a.40.2',
    'audio/mp4',
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
  ];
  for (const mime of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) return mime;
    } catch {}
  }
  return '';
}

export interface MediaAcquireResult {
  stream: MediaStream;
  hasVideo: boolean;
  warning?: string;
}

/**
 * Staged getUserMedia constraints tailored for iOS Safari / WebView HTTPS restrictions.
 */
export async function requestMediaWithIosFallbacks(wantVideo: boolean): Promise<MediaAcquireResult> {
  if (typeof window !== 'undefined' && !isSecureCallContext(window.location, window.isSecureContext)) {
    throw new Error(
      'پەیوەندیی دەنگ و ڤیدیۆ لەسەر iPhone تەنها لەسەر HTTPS (ayoubi.site/social) کاردەکات، لە HTTPـدا Safari مایکڕۆفۆن قفڵ دەکات.'
    );
  }

  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('ئەم وێبگەڕە پشتگیری مایکڕۆفۆن/کامێرا ناکات یان پێویستی بە ڕێگەپێدانی HTTPS هەیە.');
  }

  const audioConstraints: MediaTrackConstraints = {
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: true,
  };

  if (wantVideo) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: audioConstraints,
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
      });
      return { stream, hasVideo: stream.getVideoTracks().length > 0 };
    } catch {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
        return { stream, hasVideo: stream.getVideoTracks().length > 0 };
      } catch {
        // Fallback to audio-only so call still succeeds if camera denied
        const audioOnly = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        return {
          stream: audioOnly,
          hasVideo: false,
          warning: 'کامێرا ڕێگەی پێنەدرا؛ پەیوەندییەکە وەک دەنگی بەردەوامە.',
        };
      }
    }
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: audioConstraints, video: false });
    return { stream, hasVideo: false };
  } catch {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    return { stream, hasVideo: false };
  }
}

export function stopMediaStream(stream: MediaStream | null): void {
  if (!stream) return;
  stream.getTracks().forEach((t) => {
    try {
      t.stop();
    } catch {}
  });
}

function encodeSdpBundle(desc: RTCSessionDescriptionInit): string {
  return btoa(unescape(encodeURIComponent(JSON.stringify(desc))));
}

function decodeSdpBundle(code: string): RTCSessionDescriptionInit {
  const cleaned = code.trim();
  const json = decodeURIComponent(escape(atob(cleaned)));
  return JSON.parse(json) as RTCSessionDescriptionInit;
}

export class KuchatWebRtcBridge {
  private pc: RTCPeerConnection | null = null;
  private pendingRemoteIce: RTCIceCandidateInit[] = [];
  private unsubs: Array<() => void> = [];
  private localStream: MediaStream | null = null;
  public remoteStream: MediaStream = new MediaStream();

  public onRemoteTrack?: (stream: MediaStream) => void;
  public onStateChange?: (state: RTCPeerConnectionState) => void;

  private ensurePeer(localStream: MediaStream): RTCPeerConnection {
    this.closePeerOnly();
    this.localStream = localStream;
    this.remoteStream = new MediaStream();

    const pc = new RTCPeerConnection(RTC_CONFIG);
    localStream.getTracks().forEach((track) => {
      pc.addTrack(track, localStream);
    });

    pc.ontrack = (ev) => {
      ev.streams[0]?.getTracks().forEach((t) => {
        if (!this.remoteStream.getTracks().some((x) => x.id === t.id)) {
          this.remoteStream.addTrack(t);
        }
      });
      if (this.onRemoteTrack) this.onRemoteTrack(this.remoteStream);
    };

    pc.onconnectionstatechange = () => {
      if (this.onStateChange) this.onStateChange(pc.connectionState);
    };

    this.pc = pc;
    return pc;
  }

  // ---------- ONLINE CALL SIGNALING (Firebase RTDB) ----------
  public async startOnlineCall(params: {
    localStream: MediaStream;
    mode: CallMode;
    mediaType: CallMediaType;
    chatId: string;
    chatTitle: string;
    callerUid: string;
    callerName: string;
    callerUsername: string;
    calleeUid?: string;
    calleePhone?: string;
  }): Promise<CallSession> {
    const callId = generateClientId('call');
    const session: CallSession = {
      id: callId,
      mode: params.mode,
      mediaType: params.mediaType,
      chatId: params.chatId,
      chatTitle: params.chatTitle,
      callerUid: params.callerUid,
      callerName: params.callerName,
      callerUsername: params.callerUsername,
      calleeUid: params.calleeUid,
      calleePhone: params.calleePhone,
      status: 'ringing',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    if (!db) throw new Error('Firebase RTDB offline');
    const pc = this.ensurePeer(params.localStream);

    pc.onicecandidate = (ev) => {
      if (ev.candidate && db) {
        const candId = generateClientId('ice');
        void set(ref(db, `kuchat/calls/${callId}/callerIce/${candId}`), ev.candidate.toJSON()).catch(() => {});
      }
    };

    const offer = await pc.createOffer({
      offerToReceiveAudio: true,
      offerToReceiveVideo: params.mediaType === 'video',
    });
    await pc.setLocalDescription(offer);

    session.offerSdp = JSON.stringify(offer);
    await set(ref(db, `kuchat/calls/${callId}`), session);

    // Watch for callee answer
    const answerRef = ref(db, `kuchat/calls/${callId}/answerSdp`);
    const unsubAnswer = onChildAdded(ref(db, `kuchat/calls/${callId}`), async (snap) => {
      if (snap.key === 'answerSdp' && snap.val() && this.pc && !this.pc.currentRemoteDescription) {
        try {
          const ans = JSON.parse(String(snap.val())) as RTCSessionDescriptionInit;
          await this.pc.setRemoteDescription(new RTCSessionDescription(ans));
          await this.drainPendingIce();
        } catch {}
      }
    });
    // Also read answer if set directly via update
    void get(answerRef).catch(() => {});

    const unsubCalleeIce = onChildAdded(ref(db, `kuchat/calls/${callId}/calleeIce`), async (snap) => {
      const cand = snap.val() as RTCIceCandidateInit | null;
      if (!cand || !this.pc) return;
      if (this.pc.remoteDescription) {
        await this.pc.addIceCandidate(new RTCIceCandidate(cand)).catch(() => {});
      } else {
        this.pendingRemoteIce.push(cand);
      }
    });

    this.unsubs.push(unsubAnswer, unsubCalleeIce);
    return session;
  }

  public async answerOnlineCall(call: CallSession, localStream: MediaStream): Promise<void> {
    if (!db || !call.offerSdp) throw new Error('Call offer missing or offline');
    const pc = this.ensurePeer(localStream);

    pc.onicecandidate = (ev) => {
      if (ev.candidate && db) {
        const candId = generateClientId('ice');
        void set(ref(db, `kuchat/calls/${call.id}/calleeIce/${candId}`), ev.candidate.toJSON()).catch(() => {});
      }
    };

    const offer = JSON.parse(call.offerSdp) as RTCSessionDescriptionInit;
    await pc.setRemoteDescription(new RTCSessionDescription(offer));
    await this.drainPendingIce();

    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);

    await update(ref(db, `kuchat/calls/${call.id}`), {
      answerSdp: JSON.stringify(answer),
      status: 'connected',
      updatedAt: Date.now(),
    });

    const unsubCallerIce = onChildAdded(ref(db, `kuchat/calls/${call.id}/callerIce`), async (snap) => {
      const cand = snap.val() as RTCIceCandidateInit | null;
      if (!cand || !this.pc) return;
      if (this.pc.remoteDescription) {
        await this.pc.addIceCandidate(new RTCIceCandidate(cand)).catch(() => {});
      } else {
        this.pendingRemoteIce.push(cand);
      }
    });
    this.unsubs.push(unsubCallerIce);
  }

  public async endOnlineCall(callId: string, status: 'ended' | 'declined' = 'ended'): Promise<void> {
    if (db && callId) {
      try {
        await update(ref(db, `kuchat/calls/${callId}`), {
          status,
          updatedAt: Date.now(),
        });
      } catch {}
    }
    this.closeAll();
  }

  // ---------- OFFLINE LAN / HOTSPOT WEBRTC PEER BRIDGE (No internet needed) ----------
  public async createLanOfferCode(localStream: MediaStream, withVideo: boolean): Promise<string> {
    const pc = this.ensurePeer(localStream);
    const offer = await pc.createOffer({
      offerToReceiveAudio: true,
      offerToReceiveVideo: withVideo,
    });
    await pc.setLocalDescription(offer);
    await this.waitForIceComplete(pc, 2200);
    if (!pc.localDescription) throw new Error('Failed to create local offer');
    return encodeSdpBundle(pc.localDescription);
  }

  public async acceptLanOfferAndCreateAnswerCode(localStream: MediaStream, offerCode: string): Promise<string> {
    const pc = this.ensurePeer(localStream);
    const offer = decodeSdpBundle(offerCode);
    await pc.setRemoteDescription(new RTCSessionDescription(offer));
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    await this.waitForIceComplete(pc, 2200);
    if (!pc.localDescription) throw new Error('Failed to create local answer');
    return encodeSdpBundle(pc.localDescription);
  }

  public async applyLanAnswerCode(answerCode: string): Promise<void> {
    if (!this.pc) throw new Error('Start Offer first before applying Answer');
    const answer = decodeSdpBundle(answerCode);
    await this.pc.setRemoteDescription(new RTCSessionDescription(answer));
  }

  private waitForIceComplete(pc: RTCPeerConnection, timeoutMs: number): Promise<void> {
    if (pc.iceGatheringState === 'complete') return Promise.resolve();
    return new Promise((resolve) => {
      const timer = window.setTimeout(() => {
        pc.removeEventListener('icegatheringstatechange', onChange);
        resolve();
      }, timeoutMs);
      const onChange = () => {
        if (pc.iceGatheringState === 'complete') {
          window.clearTimeout(timer);
          pc.removeEventListener('icegatheringstatechange', onChange);
          resolve();
        }
      };
      pc.addEventListener('icegatheringstatechange', onChange);
    });
  }

  private async drainPendingIce(): Promise<void> {
    if (!this.pc || !this.pc.remoteDescription) return;
    while (this.pendingRemoteIce.length > 0) {
      const c = this.pendingRemoteIce.shift();
      if (c) {
        await this.pc.addIceCandidate(new RTCIceCandidate(c)).catch(() => {});
      }
    }
  }

  private closePeerOnly(): void {
    this.unsubs.forEach((u) => {
      try {
        u();
      } catch {}
    });
    this.unsubs = [];
    this.pendingRemoteIce = [];
    if (this.pc) {
      try {
        this.pc.close();
      } catch {}
      this.pc = null;
    }
  }

  public closeAll(): void {
    this.closePeerOnly();
    stopMediaStream(this.localStream);
    this.localStream = null;
  }
}
