import React from 'react';
import type { Service } from '../types';

interface ServiceIconProps {
  service: Service;
  iconNames: {
    primary: any[];
    badge: any;
    trust: any;
    service: any;
  };
  index: number;
  size?: number;
  variant?: 'circle' | 'square' | 'badge';
  backgroundColor?: string;
  iconColor?: string;
}

export function ServiceIcon({
  service,
  iconNames,
  index,
  size = 24,
  variant = 'square',
  backgroundColor,
  iconColor,
}: ServiceIconProps) {
  const iconUrl = service.icon && String(service.icon).trim();
  const displayBgColor = backgroundColor || 'var(--accent)';

  const containerStyle: React.CSSProperties =
    variant === 'circle'
      ? {
          width: `${size * 2.3}px`,
          height: `${size * 2.3}px`,
          background: displayBgColor,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }
      : variant === 'badge'
      ? {
          width: `${size * 2}px`,
          height: `${size * 2}px`,
          background: displayBgColor,
          borderRadius: 'var(--radius-sm)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }
      : {
          width: `${size * 2}px`,
          height: `${size * 2}px`,
          background: displayBgColor,
          borderRadius: 'var(--radius-sm)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        };

  return (
    <div style={containerStyle}>
      {iconUrl ? (
        <img
          src={iconUrl}
          alt={service.name || ''}
          className="h-full w-full object-contain p-0.5"
          loading="eager"
          decoding="async"
        />
      ) : null}
    </div>
  );
}

