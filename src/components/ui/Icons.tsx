import type { ReactNode } from "react";

interface IconProps {
  size?: number;
}

interface StrokeIconProps extends IconProps {
  strokeWidth?: number;
  children: ReactNode;
}

function StrokeIcon({ size = 28, strokeWidth = 1.8, children }: StrokeIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function SolidIcon({ size = 18, path }: IconProps & { path: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <StrokeIcon size={19} strokeWidth={2.4}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </StrokeIcon>
  );
}

export function MenuIcon() {
  return (
    <StrokeIcon size={20} strokeWidth={2.4}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </StrokeIcon>
  );
}

export function LeafIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="M12 21c-5 0-8-3.4-8-9V5c6 0 12 1 14 3-1 7-3 13-6 13Z" />
      <path d="M4 21c2-6 6-10 11-12" />
    </StrokeIcon>
  );
}

export function LayersIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="m12 3 9 5-9 5-9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </StrokeIcon>
  );
}

export function PaletteIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="8.5" cy="10" r="1.3" fill="currentColor" />
      <circle cx="15.5" cy="9" r="1.3" fill="currentColor" />
      <path d="M12 21c4 0 7-2.4 8.4-6H13a2.5 2.5 0 0 1-2.4-3.2C11.4 9.6 10 8 8 8" />
    </StrokeIcon>
  );
}

export function ClockIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.6 2M9 2.5h6" />
    </StrokeIcon>
  );
}

export function GlobeIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9S14.6 18.3 12 21c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3Z" />
    </StrokeIcon>
  );
}

export function PinIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="M12 21.5s7-6.4 7-11.7a7 7 0 1 0-14 0c0 5.3 7 11.7 7 11.7Z" />
      <circle cx="12" cy="9.8" r="2.5" />
    </StrokeIcon>
  );
}

export function MailIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </StrokeIcon>
  );
}

export function DocumentIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="M6 3h9l4 4v14H6Z" />
      <path d="M9 12h7M9 16h5" />
    </StrokeIcon>
  );
}

export function PencilIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="M12 19l7-7a4.2 4.2 0 1 0-6-6l-7 7-1.5 7.5Z" />
      <path d="m14.5 6.5 3 3" />
    </StrokeIcon>
  );
}

export function PrinterIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="M6 9V3h12v6" />
      <rect x="3" y="9" width="18" height="8" rx="2" />
      <path d="M6 14h12v7H6Z" />
    </StrokeIcon>
  );
}

export function TruckIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="M2 7h12v10H2ZM14 10h4l3 3v4h-7" />
      <circle cx="6.5" cy="19" r="1.8" />
      <circle cx="17" cy="19" r="1.8" />
    </StrokeIcon>
  );
}

export function FacebookIcon() {
  return (
    <SolidIcon path="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
  );
}

export function XIcon() {
  return (
    <SolidIcon
      size={17}
      path="M17.8 4h2.7l-6 6.8L21.5 20h-5.5l-4.3-5.6L6.7 20H4l6.4-7.3L3.7 4h5.7l3.9 5.1L17.8 4Zm-1 14.3h1.5L8.6 5.6H7L16.8 18.3Z"
    />
  );
}

export function InstagramIcon() {
  return (
    <StrokeIcon size={18} strokeWidth={2}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </StrokeIcon>
  );
}

export function LinkedInIcon() {
  return (
    <SolidIcon path="M6.4 8.9H3.6V21h2.8V8.9ZM5 3.5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM21 13.7c0-3-1.6-4.9-4.2-4.9-1.5 0-2.4.8-2.9 1.5V8.9H11V21h2.9v-6.4c0-1.3.6-2.1 1.8-2.1 1.1 0 1.5.8 1.5 2.1V21H21v-7.3Z" />
  );
}
