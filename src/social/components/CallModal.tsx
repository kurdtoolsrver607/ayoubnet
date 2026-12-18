import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Phone,
  PhoneCall,
  PhoneOff,
  Radio,
  ShieldAlert,
  Users,
  Video,
  VideoOff,
  WifiOff,
  Copy,
  X,
} from 'lucide-react';
import {
  type CallMediaType,
  type CallMode,
  type CallSession,
  type SocialChat,
  type SocialUser,
  type StorageQuotaState,
  STORAGE_LOCKED_MESSAGE_KU,
  formatCallDuration,
  isMediaUploadLocked,
  isSecureCallContext,
} from '../core/socialCore';
import { type SocialStrings } from '../i18n';
import {
  KuchatWebRtcBridge,
  pickSupportedAudioMime,
  requestMediaWithIosFallbacks,
  stopMediaStream,
  unlockAudioOnUserGesture,
} from '../services/callEngine';

interface CallModalProps {
  t: SocialStrings;
  isOpen: boolean;
  mode: CallMode;
  mediaType: CallMediaType;
  activeChat: SocialChat | null;
  currentUser: SocialUser;
  members: SocialUser[];
  incomingCall: CallSession | null;
  quota: StorageQuotaState;
  inlineDbMediaMode?: boolean;
  adminAccess?: boolean;
  onClose: () => void;
  onSendWalkieBurst: (chatId: string, audioBlob: Blob, filename: string) => Promise<void>;
  onToast: (msg: string) => void;
}

export const CallModal: React.FC<CallModalProps> = ({
  t,
  isOpen,
  mode,
  mediaType,
  activeChat,
  currentUser,
  members,
  incomingCall,
  quota,
  inlineDbMediaMode = false,
  adminAccess = false,
  onClose,
  onSendWalkieBurst,
  onToast,
}) => {
  const [selectedMode, setSelectedMode] = useState<CallMode>(mode);
  const [statusText, setStatusText] = useState<string>('');
  const [errorText, setErrorText] = useState<string>('');
  const [callActive, setCallActive] = useState(false);
  const [muted, setMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(mediaType !== 'video');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [activeCallId, setActiveCallId] = useState<string>('');

  // LAN zero-internet peer bridge states
  const [lanOfferOut, setLanOfferOut] = useState('');
  const [lanOfferIn, setLanOfferIn] = useState('');
  const [lanAnswerOut, setLanAnswerOut] = useState('');
  const [lanAnswerIn, setLanAnswerIn] = useState('');

  // Offline group Walkie-Talkie burst states
  const [recordingBurst, setRecordingBurst] = useState(false);
  const [burstSeconds, setBurstSeconds] = useState(0);

  const bridgeRef = useRef<KuchatWebRtcBridge | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const burstChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    setSelectedMode(mode);
  }, [mode, isOpen]);

  useEffect(() => {
    if (!callActive) {
      setElapsedSec(0);
      return;
    }
    const timer = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [callActive]);

  useEffect(() => {
    if (!recordingBurst) {
      setBurstSeconds(0);
      return;
    }
    const timer = window.setInterval(() => setBurstSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [recordingBurst]);

  useEffect(() => {
    if (!isOpen) {
      cleanupCall();
    }
  }, [isOpen]);

  const cleanupCall = () => {
    if (bridgeRef.current) {
      bridgeRef.current.closeAll();
      bridgeRef.current = null;
    }
    stopMediaStream(localStreamRef.current);
    localStreamRef.current = null;
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {}
    }
    setRecordingBurst(false);
    setCallActive(false);
    setActiveCallId('');
  };

  const attachLocalStream = (stream: MediaStream) => {
    localStreamRef.current = stream;
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = stream;
      void localVideoRef.current.play().catch(() => {});
    }
  };

  const bindBridgeEvents = (bridge: KuchatWebRtcBridge) => {
    bridge.onRemoteTrack = (remoteStream) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = remoteStream;
        void remoteVideoRef.current.play().catch(() => {});
      }
      if (remoteAudioRef.current) {
        remoteAudioRef.current.srcObject = remoteStream;
        void remoteAudioRef.current.play().catch(() => {});
      }
    };
    bridge.onStateChange = (state) => {
      if (state === 'connected') {
        setStatusText('پەیوەندی بەسترا • Connected');
      } else if (state === 'failed' || state === 'disconnected') {
        setStatusText('هێڵ پچڕا — دەتوانیت مۆدی ئۆفڵاین بەکاربهێنیت');
      }
    };
  };

  const handleStartOnlineCall = async () => {
    unlockAudioOnUserGesture();
    setErrorText('');
    setStatusText('دڵنیابوون لە مایکڕۆفۆن و HTTPS...');
    try {
      const media = await requestMediaWithIosFallbacks(mediaType === 'video');
      attachLocalStream(media.stream);
      if (media.warning) setErrorText(media.warning);

      const bridge = new KuchatWebRtcBridge();
      bindBridgeEvents(bridge);
      bridgeRef.current = bridge;

      const peerMember = members.find((m) => m.uid !== currentUser.uid);
      const session = await bridge.startOnlineCall({
        localStream: media.stream,
        mode: 'online',
        mediaType: media.hasVideo ? 'video' : 'audio',
        chatId: activeChat?.id || 'global',
        chatTitle: activeChat?.title || 'KUCHAT Call',
        callerUid: currentUser.uid,
        callerName: currentUser.displayName,
        callerUsername: currentUser.username,
        calleeUid: activeChat?.kind === 'dm' ? peerMember?.uid : undefined,
        calleePhone: peerMember?.phone,
      });
      setActiveCallId(session.id);
      setCallActive(true);
      setStatusText('زەنگ لێدەدات...');
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err));
      setStatusText('');
    }
  };

  const handleAnswerIncoming = async () => {
    if (!incomingCall) return;
    unlockAudioOnUserGesture();
    setErrorText('');
    try {
      const media = await requestMediaWithIosFallbacks(incomingCall.mediaType === 'video');
      attachLocalStream(media.stream);
      const bridge = new KuchatWebRtcBridge();
      bindBridgeEvents(bridge);
      bridgeRef.current = bridge;
      await bridge.answerOnlineCall(incomingCall, media.stream);
      setActiveCallId(incomingCall.id);
      setCallActive(true);
      setStatusText('پەیوەندی چالاکە');
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err));
    }
  };

  const handleHangup = async () => {
    if (bridgeRef.current && activeCallId) {
      await bridgeRef.current.endOnlineCall(activeCallId, 'ended');
    } else {
      cleanupCall();
    }
    onClose();
  };

  const handleToggleMute = () => {
    if (!localStreamRef.current) return;
    const nextMuted = !muted;
    localStreamRef.current.getAudioTracks().forEach((tr) => {
      tr.enabled = !nextMuted;
    });
    setMuted(nextMuted);
  };

  const handleToggleVideo = () => {
    if (!localStreamRef.current) return;
    const nextOff = !videoOff;
    localStreamRef.current.getVideoTracks().forEach((tr) => {
      tr.enabled = !nextOff;
    });
    setVideoOff(nextOff);
  };

  // ---------- LAN ZERO-INTERNET OFFER / ANSWER ----------
  const handleLanCreateOffer = async () => {
    unlockAudioOnUserGesture();
    setErrorText('');
    try {
      const media = await requestMediaWithIosFallbacks(mediaType === 'video');
      attachLocalStream(media.stream);
      const bridge = new KuchatWebRtcBridge();
      bindBridgeEvents(bridge);
      bridgeRef.current = bridge;
      setStatusText('دروستکردنی کۆدی LAN WebRTC...');
      const code = await bridge.createLanOfferCode(media.stream, media.hasVideo);
      setLanOfferOut(code);
      setCallActive(true);
      setStatusText('کۆدەکە بنێرە بۆ کەسەکەی تر لەسەر هەمان Wi-Fi');
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err));
    }
  };

  const handleLanAcceptOffer = async () => {
    if (!lanOfferIn.trim()) return;
    unlockAudioOnUserGesture();
    setErrorText('');
    try {
      const media = await requestMediaWithIosFallbacks(mediaType === 'video');
      attachLocalStream(media.stream);
      const bridge = new KuchatWebRtcBridge();
      bindBridgeEvents(bridge);
      bridgeRef.current = bridge;
      const ans = await bridge.acceptLanOfferAndCreateAnswerCode(media.stream, lanOfferIn);
      setLanAnswerOut(ans);
      setCallActive(true);
      setStatusText('کۆدی وەڵام بدەرەوە بە کەسی یەکەم');
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err));
    }
  };

  const handleLanApplyAnswer = async () => {
    if (!bridgeRef.current || !lanAnswerIn.trim()) return;
    try {
      await bridgeRef.current.applyLanAnswerCode(lanAnswerIn);
      setStatusText('بەستنەوەی LAN تەواوبوو');
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err));
    }
  };

  // ---------- OFFLINE GROUP WALKIE-TALKIE BURST ----------
  const handleToggleWalkieBurst = async () => {
    if (recordingBurst && recorderRef.current) {
      recorderRef.current.stop();
      return;
    }

    if (!inlineDbMediaMode && isMediaUploadLocked(quota, 50_000)) {
      setErrorText(STORAGE_LOCKED_MESSAGE_KU);
      onToast(STORAGE_LOCKED_MESSAGE_KU);
      return;
    }

    unlockAudioOnUserGesture();
    setErrorText('');
    try {
      const media = await requestMediaWithIosFallbacks(false);
      attachLocalStream(media.stream);
      const mime = pickSupportedAudioMime();
      const rec = mime ? new MediaRecorder(media.stream, { mimeType: mime }) : new MediaRecorder(media.stream);
      burstChunksRef.current = [];
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) burstChunksRef.current.push(ev.data);
      };
      rec.onstop = async () => {
        setRecordingBurst(false);
        stopMediaStream(media.stream);
        const finalType = mime || 'audio/mp4';
        const blob = new Blob(burstChunksRef.current, { type: finalType });
        if (blob.size > 0 && activeChat) {
          const ext = finalType.includes('mp4') ? 'm4a' : 'webm';
          await onSendWalkieBurst(activeChat.id, blob, `walkie_${Date.now()}.${ext}`);
          onToast('پەیامی دەنگی بێسیم لە SQLite پاشەکەوتکرا و دوای هاتنەوەی خەت دەنێردرێت');
        }
      };
      recorderRef.current = rec;
      rec.start();
      setRecordingBurst(true);
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err));
    }
  };

  if (!isOpen) return null;

  const isHttpsSafe = typeof window === 'undefined' ? true : isSecureCallContext(window.location, window.isSecureContext);
  const contactsWithPhone = members.filter((m) => m.uid !== currentUser.uid && m.phone);
  const quotaLocked = !inlineDbMediaMode && isMediaUploadLocked(quota, 0);

  return (
    <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label="KUCHAT Call">
      <div className="kc-modal-card kc-call-modal">
        <div className="kc-modal-header">
          <div className="kc-modal-title-group">
            <PhoneCall size={20} className="kc-accent-icon" />
            <div>
              <h3>{activeChat?.title || 'KUCHAT Calling'}</h3>
              <span className="kc-meta-line">
                {selectedMode === 'online'
                  ? t.callOnlineAudio
                  : selectedMode === 'offline_direct'
                    ? t.callOfflineDirect
                    : t.callOfflineGroup}
                {callActive ? ` · ${formatCallDuration(elapsedSec)}` : ''}
              </span>
            </div>
          </div>
          <button type="button" className="kc-icon-btn" onClick={() => void handleHangup()} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {/* Mode Selector Tabs (Offline tabs visible to Admin only) */}
        {adminAccess && (
          <div className="kc-segment-row">
            <button
              type="button"
              className={`kc-seg-btn ${selectedMode === 'online' ? 'active' : ''}`}
              onClick={() => setSelectedMode('online')}
            >
              <Phone size={16} />
              <span>{mediaType === 'video' ? t.callOnlineVideo : t.callOnlineAudio}</span>
            </button>
            <button
              type="button"
              className={`kc-seg-btn ${selectedMode === 'offline_direct' ? 'active' : ''}`}
              onClick={() => setSelectedMode('offline_direct')}
            >
              <WifiOff size={16} />
              <span>{t.callOfflineDirect}</span>
            </button>
            <button
              type="button"
              className={`kc-seg-btn ${selectedMode === 'offline_group' ? 'active' : ''}`}
              onClick={() => setSelectedMode('offline_group')}
            >
              <Users size={16} />
              <span>{t.callOfflineGroup}</span>
            </button>
          </div>
        )}

        {/* HTTPS Warning for iPhone Safari */}
        {!isHttpsSafe && (
          <div className="kc-alert-banner warn">
            <ShieldAlert size={18} />
            <div>
              <strong>{t.httpsWarningTitle}</strong>
              <p>بۆ کارکردنی مایکڕۆفۆن لەسەر ئایفۆن و سافاری، پلاتفۆرمەکە لەسەر https://ayoubi.site/social بکەرەوە.</p>
            </div>
          </div>
        )}

        {errorText && (
          <div className="kc-alert-banner danger">
            <ShieldAlert size={18} />
            <span>{errorText}</span>
          </div>
        )}

        {/* Hidden & Inline Audio/Video Elements with iOS playsInline */}
        <audio ref={remoteAudioRef} autoPlay playsInline />
        {(callActive || mediaType === 'video') && (
          <div className="kc-video-stage">
            <video ref={remoteVideoRef} autoPlay playsInline className="kc-remote-video" />
            <video ref={localVideoRef} autoPlay playsInline muted className="kc-local-video" />
            {statusText && <div className="kc-call-status-overlay">{statusText}</div>}
          </div>
        )}

        {/* Incoming Online Call Banner inside modal */}
        {incomingCall && !callActive && (
          <div className="kc-incoming-box">
            <div>
              <strong>{t.incomingCallTitle}</strong>
              <div className="kc-meta-line">
                {incomingCall.callerName} (@{incomingCall.callerUsername}) · {incomingCall.chatTitle}
              </div>
            </div>
            <div className="kc-btn-row">
              <button type="button" className="kc-btn primary" onClick={() => void handleAnswerIncoming()}>
                <Phone size={16} /> {t.acceptCall}
              </button>
              <button
                type="button"
                className="kc-btn danger"
                onClick={() => void (bridgeRef.current?.endOnlineCall(incomingCall.id, 'declined') || onClose())}
              >
                <PhoneOff size={16} /> {t.declineCall}
              </button>
            </div>
          </div>
        )}

        {/* MODE 1: ONLINE CALL */}
        {selectedMode === 'online' && (
          <div className="kc-call-panel">
            {!callActive ? (
              <button type="button" className="kc-btn primary large" onClick={() => void handleStartOnlineCall()}>
                <PhoneCall size={18} />
                <span>{mediaType === 'video' ? t.callOnlineVideo : t.callOnlineAudio}</span>
              </button>
            ) : (
              <div className="kc-call-controls">
                <button type="button" className="kc-btn" onClick={handleToggleMute}>
                  {muted ? <MicOff size={18} /> : <Mic size={18} />}
                  <span>{muted ? t.unmuteMic : t.muteMic}</span>
                </button>
                <button type="button" className="kc-btn" onClick={handleToggleVideo}>
                  {videoOff ? <VideoOff size={18} /> : <Video size={18} />}
                  <span>{t.toggleCam}</span>
                </button>
                <button type="button" className="kc-btn danger" onClick={() => void handleHangup()}>
                  <PhoneOff size={18} />
                  <span>{t.endCall}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* MODE 2: OFFLINE DIRECT CALL (tel: + LAN SDP Bridge) */}
        {selectedMode === 'offline_direct' && (
          <div className="kc-call-panel">
            <div className="kc-subsection">
              <h4>{t.dialPhone}</h4>
              {contactsWithPhone.length > 0 ? (
                <div className="kc-roster-list">
                  {contactsWithPhone.map((u) => (
                    <div key={u.uid} className="kc-roster-row">
                      <div>
                        <strong>{u.displayName}</strong>
                        <span className="kc-meta-line">@{u.username} · {u.phone}</span>
                      </div>
                      <a className="kc-btn primary" href={`tel:${u.phone}`}>
                        <Phone size={16} /> {t.dialPhone}
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="kc-meta-line">
                  هیچ ئەندامێک ژمارەی تەلەفۆنی پاشەکەوت نەکراوە. ئەندامان دەتوانن لە پڕۆفایلدا ژمارەیان دابنێن بۆ پەیوەندیی سیمکارت لە کاتی بێ ئینتەرنێتدا.
                </p>
              )}
            </div>

            <div className="kc-subsection">
              <h4>{t.lanBridgeTitle}</h4>
              <div className="kc-lan-grid">
                <div className="kc-lan-box">
                  <button type="button" className="kc-btn" onClick={() => void handleLanCreateOffer()}>
                    {t.lanCreateOffer}
                  </button>
                  {lanOfferOut && (
                    <div className="kc-code-copy-box">
                      <textarea readOnly value={lanOfferOut} rows={2} className="kc-input mono" />
                      <button
                        type="button"
                        className="kc-btn"
                        onClick={() => {
                          void navigator.clipboard?.writeText(lanOfferOut);
                          onToast(t.copiedToast);
                        }}
                      >
                        <Copy size={15} />
                      </button>
                    </div>
                  )}
                  <input
                    type="text"
                    className="kc-input mono"
                    placeholder={t.lanPasteAnswer}
                    value={lanAnswerIn}
                    onChange={(e) => setLanAnswerIn(e.target.value)}
                  />
                  <button type="button" className="kc-btn primary" onClick={() => void handleLanApplyAnswer()}>
                    {t.lanApplyAnswer}
                  </button>
                </div>

                <div className="kc-lan-box">
                  <input
                    type="text"
                    className="kc-input mono"
                    placeholder={t.lanPasteOffer}
                    value={lanOfferIn}
                    onChange={(e) => setLanOfferIn(e.target.value)}
                  />
                  <button type="button" className="kc-btn" onClick={() => void handleLanAcceptOffer()}>
                    {t.lanAcceptOffer}
                  </button>
                  {lanAnswerOut && (
                    <div className="kc-code-copy-box">
                      <textarea readOnly value={lanAnswerOut} rows={2} className="kc-input mono" />
                      <button
                        type="button"
                        className="kc-btn"
                        onClick={() => {
                          void navigator.clipboard?.writeText(lanAnswerOut);
                          onToast(t.copiedToast);
                        }}
                      >
                        <Copy size={15} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MODE 3: OFFLINE GROUP CALL (Roster + Walkie-Talkie Outbox Burst) */}
        {selectedMode === 'offline_group' && (
          <div className="kc-call-panel">
            <div className="kc-subsection">
              <h4>{t.walkieTalkieTitle}</h4>
              {quotaLocked ? (
                <div className="kc-alert-banner danger">
                  <ShieldAlert size={18} />
                  <span>{t.quotaLockedMessage}</span>
                </div>
              ) : (
                <button
                  type="button"
                  className={`kc-btn ${recordingBurst ? 'danger' : 'primary'} large`}
                  onClick={() => void handleToggleWalkieBurst()}
                >
                  <Radio size={18} />
                  <span>
                    {recordingBurst ? `${t.stopVoice} (${formatCallDuration(burstSeconds)})` : t.walkieRecordBurst}
                  </span>
                </button>
              )}
            </div>

            <div className="kc-subsection">
              <h4>{activeChat?.title || t.groupKind} — {members.length} ئەندام</h4>
              <div className="kc-roster-list">
                {members.map((m) => (
                  <div key={m.uid} className="kc-roster-row">
                    <div>
                      <strong>{m.displayName}</strong>
                      <span className="kc-meta-line">@{m.username}{m.phone ? ` · ${m.phone}` : ''}</span>
                    </div>
                    {m.phone ? (
                      <a className="kc-btn" href={`tel:${m.phone}`}>
                        <Phone size={15} /> {t.dialPhone}
                      </a>
                    ) : (
                      <span className="kc-meta-line">SQLite Cached</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
