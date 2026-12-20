import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Globe,
  ImagePlus,
  Lock,
  Search,
  Users,
  X,
} from 'lucide-react';
import { type LangCode, type SocialUser, normalizeUsername } from '../core/socialCore';
import { AvatarImg } from './AvatarImg';

interface CreateGroupModalProps {
  isOpen: boolean;
  lang: LangCode;
  currentUser: SocialUser;
  users: SocialUser[];
  onClose: () => void;
  onCreateGroup: (params: {
    kind: 'group' | 'channel';
    title: string;
    handle: string;
    isPrivate: boolean;
    memberUids: string[];
    avatarFile: File | null;
  }) => Promise<void>;
}

export const CreateGroupModal: React.FC<CreateGroupModalProps> = ({
  isOpen,
  lang,
  currentUser,
  users,
  onClose,
  onCreateGroup,
}) => {
  const [step, setStep] = useState<'pick' | 'details'>('pick');
  const [search, setSearch] = useState('');
  const [selectedUids, setSelectedUids] = useState<string[]>([]);
  const [groupTitle, setGroupTitle] = useState('');
  const [groupHandle, setGroupHandle] = useState('');
  const [groupKind, setGroupKind] = useState<'group' | 'channel'>('group');
  const [isPrivate, setIsPrivate] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [busy, setBusy] = useState(false);

  const isRtl = lang !== 'en';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const candidateUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users
      .filter((u) => u.uid !== currentUser.uid)
      .filter(
        (u) =>
          !q ||
          u.displayName.toLowerCase().includes(q) ||
          u.username.toLowerCase().includes(q)
      );
  }, [users, currentUser.uid, search]);

  const selectedUsers = useMemo(
    () => users.filter((u) => selectedUids.includes(u.uid)),
    [users, selectedUids]
  );

  if (!isOpen) return null;

  const toggleMember = (uid: string) => {
    setSelectedUids((prev) =>
      prev.includes(uid) ? prev.filter((id) => id !== uid) : [...prev, uid]
    );
  };

  const resetAndClose = () => {
    setStep('pick');
    setSearch('');
    setSelectedUids([]);
    setGroupTitle('');
    setGroupHandle('');
    setGroupKind('group');
    setIsPrivate(false);
    setAvatarFile(null);
    setAvatarPreview('');
    onClose();
  };

  const handleSubmitCreate = async () => {
    if (busy) return;
    const fallbackTitle =
      selectedUsers.length > 0
        ? selectedUsers
            .slice(0, 3)
            .map((u) => u.displayName.split(' ')[0])
            .join('، ')
        : groupKind === 'channel'
          ? 'کەناڵی نوێ'
          : 'گروپی نوێ';

    const title = groupTitle.trim() || fallbackTitle;
    const handle = normalizeUsername(groupHandle || `${title}_${Date.now().toString(36).slice(-4)}`);
    setBusy(true);
    try {
      await onCreateGroup({
        kind: groupKind,
        title,
        handle,
        isPrivate,
        memberUids: selectedUids,
        avatarFile,
      });
      resetAndClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label="New group">
      <div className="kc-modal-card kc-msgr-newgroup-modal">
        {/* Top Bar matching Screenshots 3 & 4 */}
        <div className="kc-msgr-newgroup-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="kc-msgr-icon-plain"
              onClick={() => (step === 'details' ? setStep('pick') : resetAndClose())}
              aria-label="Back"
            >
              <BackIcon size={22} />
            </button>
            <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>
              {lang === 'en' ? 'New group' : lang === 'ar' ? 'مجموعة جديدة' : 'گروپی نوێ'}
            </h3>
          </div>

          {step === 'pick' ? (
            <button
              type="button"
              className="kc-msgr-link-btn"
              style={{ fontSize: '0.96rem', fontWeight: 700 }}
              onClick={() => setStep('details')}
            >
              {lang === 'en' ? 'Next' : lang === 'ar' ? 'التالي' : 'دواتر'}
            </button>
          ) : (
            <button
              type="button"
              className="kc-msgr-link-btn"
              style={{ fontSize: '0.96rem', fontWeight: 700 }}
              disabled={busy}
              onClick={() => void handleSubmitCreate()}
            >
              {busy
                ? '...'
                : lang === 'en'
                  ? 'Create'
                  : lang === 'ar'
                    ? 'إنشاء'
                    : 'دروستکردن'}
            </button>
          )}
        </div>

        {step === 'pick' ? (
          <>
            {/* Search Pill */}
            <div className="kc-search-pill-box">
              <Search size={17} style={{ color: 'var(--kc-muted)' }} />
              <input
                className="kc-search-bare"
                placeholder={lang === 'en' ? 'Search' : 'گەڕان...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Selected Members Horizontal Strip with × badges */}
            {selectedUsers.length > 0 && (
              <div className="kc-msgr-selected-strip">
                {selectedUsers.map((u) => (
                  <button
                    key={u.uid}
                    type="button"
                    className="kc-msgr-selected-chip"
                    onClick={() => toggleMember(u.uid)}
                  >
                    <div style={{ position: 'relative' }}>
                      <AvatarImg user={u} size={50} />
                      <span className="kc-msgr-chip-remove">
                        <X size={11} />
                      </span>
                    </div>
                    <span>{u.displayName.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            )}

            <span className="kc-meta-line" style={{ fontWeight: 700 }}>
              {lang === 'en' ? 'Suggested' : 'پێشنیارکراو'}
            </span>

            {/* Suggested Checklist */}
            <div className="kc-msgr-pick-list">
              {candidateUsers.map((u) => {
                const checked = selectedUids.includes(u.uid);
                return (
                  <button
                    key={u.uid}
                    type="button"
                    className="kc-msgr-pick-row"
                    onClick={() => toggleMember(u.uid)}
                  >
                    <div className="kc-author-row">
                      <AvatarImg user={u} size={44} />
                      <div style={{ textAlign: 'start' }}>
                        <strong>{u.displayName}</strong>
                        <span className="kc-meta-line">@{u.username}</span>
                      </div>
                    </div>
                    <span className={`kc-msgr-radio-circle ${checked ? 'checked' : ''}`}>
                      {checked && <Check size={14} strokeWidth={3} />}
                    </span>
                  </button>
                );
              })}
              {candidateUsers.length === 0 && (
                <span className="kc-meta-line" style={{ textAlign: 'center', padding: 12 }}>
                  هیچ ئەندامێکی تر نەدۆزرایەوە — دەتوانیت ڕاستەوخۆ کلیک لە «دواتر» بکەیت
                </span>
              )}
            </div>
          </>
        ) : (
          <div className="kc-subsection">
            {/* Group Avatar + Name Card matching Screenshot 4 */}
            <div className="kc-msgr-group-name-card">
              <label className="kc-msgr-group-photo-picker" title="وێنەی گروپ">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Group avatar" />
                ) : (
                  <ImagePlus size={24} />
                )}
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0] || null;
                    setAvatarFile(f);
                    if (f) {
                      const reader = new FileReader();
                      reader.onload = () => setAvatarPreview(String(reader.result || ''));
                      reader.readAsDataURL(f);
                    } else {
                      setAvatarPreview('');
                    }
                  }}
                />
              </label>

              <div style={{ flex: 1, minWidth: 0 }}>
                <input
                  className="kc-search-bare"
                  style={{ width: '100%', fontSize: '1rem', fontWeight: 600 }}
                  placeholder={
                    lang === 'en' ? 'Group name (optional)' : 'ناوی گروپ یان کەناڵ'
                  }
                  value={groupTitle}
                  onChange={(e) => setGroupTitle(e.target.value)}
                  autoFocus
                />
                <input
                  className="kc-search-bare mono"
                  style={{ width: '100%', fontSize: '0.82rem', color: 'var(--kc-muted)', marginTop: 4 }}
                  placeholder="@handle (ئیختیاری)"
                  value={groupHandle}
                  onChange={(e) => setGroupHandle(e.target.value)}
                />
              </div>
            </div>

            {/* Group vs Community/Channel Card */}
            <div className="kc-msgr-kind-card">
              <button
                type="button"
                className="kc-msgr-pick-row"
                onClick={() => setGroupKind('group')}
              >
                <div className="kc-author-row">
                  <Users size={20} />
                  <strong>{lang === 'en' ? 'Group' : 'گروپ چات'}</strong>
                </div>
                <span className={`kc-msgr-radio-circle ${groupKind === 'group' ? 'checked' : ''}`}>
                  {groupKind === 'group' && <Check size={14} strokeWidth={3} />}
                </span>
              </button>

              <button
                type="button"
                className="kc-msgr-pick-row"
                onClick={() => setGroupKind('channel')}
              >
                <div className="kc-author-row">
                  <Users size={20} />
                  <strong>{lang === 'en' ? 'Community / Channel' : 'کەناڵ / کۆمەڵگا'}</strong>
                </div>
                <span className={`kc-msgr-radio-circle ${groupKind === 'channel' ? 'checked' : ''}`}>
                  {groupKind === 'channel' && <Check size={14} strokeWidth={3} />}
                </span>
              </button>
            </div>

            {/* Group Privacy Type: Public (عام) vs Private (تایبەت) */}
            <div className="kc-msgr-kind-card">
              <button
                type="button"
                className="kc-msgr-pick-row"
                onClick={() => setIsPrivate(false)}
              >
                <div className="kc-author-row">
                  <Globe size={20} />
                  <div style={{ textAlign: 'start' }}>
                    <strong>
                      {lang === 'en' ? 'Public (Open)' : lang === 'ar' ? 'عام (مفتوح)' : 'گشتی / عام'}
                    </strong>
                    <span className="kc-meta-line">
                      {lang === 'en'
                        ? 'Anyone with @handle or invite code can join'
                        : lang === 'ar'
                          ? 'يمكن لأي شخص الانضمام مباشرة'
                          : 'هەر کەسێک بە @ناو یان کۆد دەتوانێت بێتە ژوورەوە'}
                    </span>
                  </div>
                </div>
                <span className={`kc-msgr-radio-circle ${!isPrivate ? 'checked' : ''}`}>
                  {!isPrivate && <Check size={14} strokeWidth={3} />}
                </span>
              </button>

              <button
                type="button"
                className="kc-msgr-pick-row"
                onClick={() => setIsPrivate(true)}
              >
                <div className="kc-author-row">
                  <Lock size={20} />
                  <div style={{ textAlign: 'start' }}>
                    <strong>
                      {lang === 'en' ? 'Private (Admin approval)' : lang === 'ar' ? 'خاص (بموافقة الأدمن)' : 'تایبەت (بە دەستی ئەدمین)'}
                    </strong>
                    <span className="kc-meta-line">
                      {lang === 'en'
                        ? 'Only admins can add or approve members'
                        : lang === 'ar'
                          ? 'لا يمكن لأحد الدخول بدون موافقة الأدمن'
                          : 'کەس ناتوانێت بەبێ پەسەندکردنی ئەدمین جۆین بکات'}
                    </span>
                  </div>
                </div>
                <span className={`kc-msgr-radio-circle ${isPrivate ? 'checked' : ''}`}>
                  {isPrivate && <Check size={14} strokeWidth={3} />}
                </span>
              </button>
            </div>

            <span className="kc-meta-line">
              {isPrivate
                ? lang === 'en'
                  ? 'Private group: users must request to join and wait for an admin to approve.'
                  : lang === 'ar'
                    ? 'مجموعة خاصة: يجب إرسال طلب انضمام وموافقة الأدمن قبل الدخول.'
                    : 'گروپی تایبەت: ئەگەر یوزەر داواکاری بنێرێت، تەنها ئەدمین دەتوانێت قبوڵی بکات یان زیادی بکات.'
                : lang === 'en'
                  ? 'Public group: members can be added or join directly via @handle or invite code.'
                  : lang === 'ar'
                    ? 'مجموعة عامة: يمكن الانضمام مباشرة عبر الرابط أو الكود.'
                    : 'گروپی گشتی (عام): ئەندامەکان دەتوانن ڕاستەوخۆ زیادبکرێن یان لە ڕێگەی لینک و کۆدەوە بێنە ناوەوە.'}
            </span>

            {selectedUsers.length > 0 && (
              <>
                <strong style={{ fontSize: '0.92rem' }}>
                  {lang === 'en' ? 'Invited members' : 'ئەندامە بانگهێشتکراوەکان'} ({selectedUsers.length})
                </strong>
                <div className="kc-msgr-selected-strip">
                  {selectedUsers.map((u) => (
                    <button
                      key={u.uid}
                      type="button"
                      className="kc-msgr-selected-chip"
                      onClick={() => toggleMember(u.uid)}
                    >
                      <div style={{ position: 'relative' }}>
                        <AvatarImg user={u} size={50} />
                        <span className="kc-msgr-chip-remove">
                          <X size={11} />
                        </span>
                      </div>
                      <span>{u.displayName.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
