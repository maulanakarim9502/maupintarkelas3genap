import React from 'react';
import { IconKey } from '../types/curriculum';

interface IconProps {
  size?: number;
  className?: string;
}

export function PixelStar({
  filled = true,
  size = 20,
  className = '',
}: IconProps & { filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 1h2v3h1v1h4v2h-2v2h-1v1h1v4h-2v-1H9v-1H7v1H6v1H4v-4h1V9H4V7H2V5h4V4h1V1z"
        fill={filled ? '#f5b800' : '#9ca3af'}
      />
      {filled && <path d="M7 2h1v3H7V2zM4 6h2v1H4V6z" fill="#fff099" />}
      <path
        d="M7 0h2v1H7V0zm2 1h1v3H9V1zM6 1h1v3H6V1zm4 3h5v3h-1V5h-4V4zM1 4h5v1H2v2H1V4zm12 3h1v2h-1V7zM2 7h1v2H2V7zm10 2h1v6h-3v-1h2V9zM3 9h1v5h2v1H3V9zm4 3h2v1H7v-1zm2 1h1v1H9v-1zm-3 0h1v1H6v-1z"
        fill="#1f2328"
      />
    </svg>
  );
}

export function PixelHeart({
  filled = true,
  size = 18,
  className = '',
}: IconProps & { filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 2h3v1h1v1h2V3h1V2h3v1h1v4h-1v2h-2v2H9v2H7v-2H5V9H3V7H2V3h1V2z"
        fill={filled ? '#dc2626' : '#6b7280'}
      />
      {filled && <rect x="4" y="4" width="2" height="2" fill="#fca5a5" />}
      <path
        d="M3 1h3v1H3V1zm7 0h3v1h-3V1zM2 2h1v1H2V2zm4 0h1v1H6V2zm3 0h1v1H9V2zm4 0h1v1h-1V2zM1 3h1v4H1V3zm13 0h1v4h-1V3zM7 3h2v1H7V3zM2 7h1v2H2V7zm11 0h1v2h-1V7zM3 9h2v2H3V9zm8 0h2v2h-2V9zm-6 2h2v2H5v-2zm4 0h2v2H9v-2zm-2 2h2v2H7v-2z"
        fill="#1f2328"
      />
    </svg>
  );
}

export function PixelChest({ size = 48, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="2" width="14" height="12" fill="#1f2328" />
      <rect x="2" y="3" width="12" height="4" fill="#b46c2a" />
      <rect x="2" y="3" width="12" height="1" fill="#d99148" />
      <rect x="2" y="8" width="12" height="5" fill="#8f501a" />
      <rect x="2" y="7" width="12" height="1" fill="#2c2f33" />
      <rect x="6" y="6" width="4" height="4" fill="#f5b800" />
      <rect x="7" y="7" width="2" height="2" fill="#fff099" />
      <rect x="2" y="3" width="1" height="10" fill="#4b321b" />
      <rect x="13" y="3" width="1" height="10" fill="#4b321b" />
    </svg>
  );
}

export function PixelBlockIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="14" height="14" fill="#1f2328" />
      <rect x="2" y="2" width="12" height="4" fill="#5aa844" />
      <rect x="2" y="2" width="12" height="1" fill="#7fd164" />
      <rect x="4" y="6" width="2" height="1" fill="#468c32" />
      <rect x="10" y="6" width="3" height="1" fill="#468c32" />
      <rect x="2" y="6" width="12" height="8" fill="#8c5f3c" />
      <rect x="4" y="6" width="2" height="1" fill="#468c32" />
      <rect x="10" y="6" width="3" height="1" fill="#468c32" />
      <rect x="3" y="8" width="2" height="2" fill="#6b4427" />
      <rect x="9" y="10" width="3" height="2" fill="#6b4427" />
      <rect x="6" y="11" width="2" height="2" fill="#a8764e" />
    </svg>
  );
}

export function SubjectPixelIcon({
  icon,
  size = 40,
  className = '',
}: {
  icon: IconKey;
  size?: number;
  className?: string;
}) {
  const renderGlyph = () => {
    switch (icon) {
      case 'compass': // IPAS
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#2f6e33" />
            <rect x="3" y="3" width="10" height="10" fill="#e8f5e9" />
            <rect x="7" y="4" width="2" height="4" fill="#dc2626" />
            <rect x="7" y="8" width="2" height="4" fill="#2563eb" />
            <rect x="4" y="7" width="3" height="2" fill="#374151" />
            <rect x="9" y="7" width="3" height="2" fill="#374151" />
            <rect x="7" y="7" width="2" height="2" fill="#111827" />
          </>
        );
      case 'calculator': // Matematika
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#1d4ed8" />
            <rect x="3" y="3" width="10" height="3" fill="#bfdbfe" />
            <rect x="3" y="7" width="2" height="2" fill="#ffffff" />
            <rect x="7" y="7" width="2" height="2" fill="#ffffff" />
            <rect x="11" y="7" width="2" height="2" fill="#fbbf24" />
            <rect x="3" y="11" width="2" height="2" fill="#ffffff" />
            <rect x="7" y="11" width="2" height="2" fill="#ffffff" />
            <rect x="11" y="11" width="2" height="2" fill="#34d399" />
          </>
        );
      case 'book': // Bahasa Indonesia
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#b91c1c" />
            <rect x="3" y="3" width="4" height="10" fill="#fef3c7" />
            <rect x="9" y="3" width="4" height="10" fill="#fffbeb" />
            <rect x="7" y="2" width="2" height="12" fill="#7f1d1d" />
            <rect x="4" y="5" width="2" height="1" fill="#78350f" />
            <rect x="4" y="7" width="2" height="1" fill="#78350f" />
            <rect x="10" y="5" width="2" height="1" fill="#78350f" />
            <rect x="10" y="7" width="2" height="1" fill="#78350f" />
          </>
        );
      case 'shield': // Pendidikan Pancasila
        return (
          <>
            <rect x="3" y="2" width="10" height="8" fill="#d97706" />
            <rect x="4" y="10" width="8" height="2" fill="#d97706" />
            <rect x="6" y="12" width="4" height="2" fill="#d97706" />
            <rect x="4" y="3" width="4" height="4" fill="#dc2626" />
            <rect x="8" y="3" width="4" height="4" fill="#ffffff" />
            <rect x="4" y="7" width="4" height="3" fill="#ffffff" />
            <rect x="8" y="7" width="4" height="3" fill="#dc2626" />
            <rect x="7" y="6" width="2" height="2" fill="#facc15" />
          </>
        );
      case 'lamp': // PAI & Budi Pekerti
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#047857" />
            <rect x="5" y="4" width="6" height="6" fill="#fef08a" />
            <rect x="7" y="5" width="4" height="4" fill="#047857" />
            <rect x="9" y="6" width="2" height="2" fill="#facc15" />
            <rect x="4" y="11" width="8" height="2" fill="#a7f3d0" />
          </>
        );
      case 'runner': // PJOK
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#0284c7" />
            <rect x="7" y="3" width="2" height="2" fill="#fef3c7" />
            <rect x="5" y="6" width="6" height="2" fill="#f97316" />
            <rect x="7" y="8" width="2" height="2" fill="#f97316" />
            <rect x="5" y="10" width="2" height="3" fill="#ffffff" />
            <rect x="9" y="10" width="2" height="3" fill="#ffffff" />
          </>
        );
      case 'palette': // Seni & Budaya
        return (
          <>
            <rect x="2" y="3" width="12" height="10" fill="#a16207" />
            <rect x="3" y="4" width="10" height="8" fill="#fef3c7" />
            <rect x="4" y="5" width="2" height="2" fill="#ef4444" />
            <rect x="7" y="5" width="2" height="2" fill="#3b82f6" />
            <rect x="10" y="5" width="2" height="2" fill="#22c55e" />
            <rect x="4" y="8" width="2" height="2" fill="#eab308" />
            <rect x="9" y="9" width="2" height="2" fill="#a16207" />
          </>
        );
      case 'globe': // Bahasa Inggris
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#0369a1" />
            <rect x="4" y="4" width="8" height="8" fill="#38bdf8" />
            <rect x="5" y="5" width="3" height="2" fill="#22c55e" />
            <rect x="8" y="8" width="3" height="3" fill="#22c55e" />
            <rect x="4" y="8" width="2" height="2" fill="#22c55e" />
          </>
        );
      case 'scroll': // Bahasa Jawa
      default:
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#78350f" />
            <rect x="4" y="3" width="8" height="10" fill="#fde68a" />
            <rect x="3" y="2" width="10" height="2" fill="#b45309" />
            <rect x="3" y="12" width="10" height="2" fill="#b45309" />
            <rect x="5" y="6" width="6" height="1" fill="#78350f" />
            <rect x="5" y="8" width="6" height="1" fill="#78350f" />
            <rect x="5" y="10" width="4" height="1" fill="#78350f" />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="14" height="14" fill="#1f2328" />
      {renderGlyph()}
    </svg>
  );
}
