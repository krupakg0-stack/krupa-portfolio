import { SkillCategory } from '../data/portfolio';

type IconKey = SkillCategory['items'][number]['iconKey'];

export function SkillIcon({ iconKey, className = 'w-5 h-5' }: { iconKey: IconKey; className?: string }) {
  switch (iconKey) {
    case 'c':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 9.4A4.2 4.2 0 1 0 15.2 14.6"
            stroke="#5B8CFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3C9.2 3 9.4 4.2 9.4 4.2V6.4H14.6V7.2H7.2C7.2 7.2 4 6.9 4 11.4C4 15.9 6.8 15.6 6.8 15.6H8.6V13.4C8.6 13.4 8.5 10.6 11.4 10.6H14.8C14.8 10.6 17 10.6 17 8.3V4.8C17 4.8 17.3 3 12 3Z"
            stroke="#5B8CFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 21C14.8 21 14.6 19.8 14.6 19.8V17.6H9.4V16.8H16.8C16.8 16.8 20 17.1 20 12.6C20 8.1 17.2 8.4 17.2 8.4H15.4V10.6C15.4 10.6 15.5 13.4 12.6 13.4H9.2C9.2 13.4 7 13.4 7 15.7V19.2C7 19.2 6.7 21 12 21Z"
            stroke="#9B7BFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 3.5H19.5L18.1 18.6L12 20.5L5.9 18.6L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8H15.5M8.8 12H15.2L14.8 15.6L12 16.5L9.2 15.6L9 14"
            stroke="#5B8CFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 3.5H19.5L18.1 18.6L12 20.5L5.9 18.6L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8H15.5L15 12H9.2M15 12L14.6 15.6L12 16.5L9.4 15.6"
            stroke="#9B7BFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M10.5 10.5V15.5C10.5 16.6 9.8 17.2 8.8 17.2C8.1 17.2 7.6 16.9 7.3 16.4M16.5 11.4C16.1 10.8 15.4 10.5 14.6 10.5C13.5 10.5 12.9 11.1 12.9 12C12.9 12.9 13.6 13.3 14.8 13.6C16 13.9 16.8 14.4 16.8 15.5C16.8 16.6 15.9 17.2 14.6 17.2C13.6 17.2 12.8 16.8 12.3 16"
            stroke="#5B8CFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="#5B8CFF" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#5B8CFF" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#9B7BFF"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.3 3.2L5.4 13.2C4.8 14 5.3 15 6.3 15H11.8L10.7 20.8L18.6 10.8C19.2 10 18.7 9 17.7 9H12.2L13.3 3.2Z"
            stroke="#5B8CFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="6.5" cy="6.5" r="2" stroke="#5B8CFF" strokeWidth="1.6" />
          <circle cx="17.5" cy="9.5" r="2" stroke="#9B7BFF" strokeWidth="1.6" />
          <circle cx="6.5" cy="17.5" r="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 8.5V15.5M8.5 6.5H12.5C14.7 6.5 16.5 7.5 17.2 7.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 16.2 5.22 19.76 9 21.02C9.48 21.11 9.65 20.81 9.65 20.56V18.92C7 19.5 6.44 17.64 6.44 17.64C6.01 16.54 5.38 16.25 5.38 16.25C4.52 15.66 5.45 15.67 5.45 15.67C6.4 15.74 6.91 16.65 6.91 16.65C7.76 18.1 9.13 17.68 9.68 17.44C9.76 16.82 10.01 16.41 10.28 16.17C8.17 15.93 5.95 15.11 5.95 11.47C5.95 10.43 6.32 9.59 6.93 8.92C6.83 8.68 6.51 7.71 7.02 6.4C7.02 6.4 7.82 6.14 9.63 7.37C10.39 7.16 11.2 7.05 12 7.05C12.8 7.05 13.61 7.16 14.37 7.37C16.18 6.14 16.98 6.4 16.98 6.4C17.49 7.71 17.17 8.68 17.07 8.92C17.68 9.59 18.05 10.43 18.05 11.47C18.05 15.12 15.82 15.93 13.71 16.16C14.05 16.45 14.35 17.03 14.35 17.92V20.56C14.35 20.82 14.52 21.12 15.01 21.02C18.78 19.76 21.5 16.2 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M16.8 3.5L20.5 5.3V18.7L16.8 20.5L8.2 12.9L4.8 15.5L3.5 14.4L6.7 12L3.5 9.6L4.8 8.5L8.2 11.1L16.8 3.5Z"
            stroke="#5B8CFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M16.8 7.8V16.2L11.6 12L16.8 7.8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function LinkedInIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M7.5 10.5V16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="7.5" cy="7.5" r="1" fill="currentColor" />
      <path
        d="M11.5 16.5V10.5M11.5 12.6C11.5 11.2 12.6 10.4 13.9 10.4C15.3 10.4 16.5 11.3 16.5 13V16.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return <SkillIcon iconKey="github" className={className} />;
}
