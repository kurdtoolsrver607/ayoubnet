import React, { useState } from 'react';
import { type SocialUser } from '../core/socialCore';

interface AvatarImgProps {
  user?: Pick<SocialUser, 'displayName' | 'username' | 'avatarUrl' | 'frameStyle'> | null;
  name?: string;
  src?: string;
  size?: number;
  online?: boolean;
  lastActiveText?: string;
  className?: string;
  onClick?: () => void;
}

export const AvatarImg: React.FC<AvatarImgProps> = ({
  user,
  name,
  src,
  size = 44,
  online,
  lastActiveText,
  className = '',
  onClick,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const displayName = user?.displayName || name || 'K';
  const avatarSrc = src || user?.avatarUrl || '';
  const frameCls =
    user?.frameStyle && user.frameStyle !== 'none' ? `kc-frame-${user.frameStyle}` : '';

  const showImg = Boolean(avatarSrc && !imgFailed);

  return (
    <div
      className={`kc-avatar-wrap ${className}`}
      style={{ width: size, height: size, cursor: onClick ? 'pointer' : undefined }}
      onClick={onClick}
    >
      <div
        className={`kc-avatar-circle ${frameCls}`}
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          overflow: 'hidden',
          fontSize: Math.max(13, Math.round(size * 0.38)),
        }}
      >
        {showImg ? (
          <img
            src={avatarSrc}
            alt={displayName}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <span>{displayName.slice(0, 1).toUpperCase()}</span>
        )}
      </div>
      {online && <span className="kc-avatar-status-dot" title="Active" />}
      {!online && lastActiveText && (
        <span className="kc-avatar-time-pill">{lastActiveText}</span>
      )}
    </div>
  );
};
