import type { ReactNode } from "react";
import type { StackToolId } from "./toolLogos";

export default function ToolLogoSvg({
  id,
  className = "size-8",
}: {
  id: StackToolId;
  className?: string;
}): ReactNode {
  switch (id) {
    case "google-calendar":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="5" y="5" width="38" height="38" rx="7" fill="#fff" />
          <path d="M5 12a7 7 0 0 1 7-7h22v9H5v-2Z" fill="#4285F4" />
          <rect x="5" y="14" width="9" height="20" fill="#4285F4" />
          <path d="M34 5h2a7 7 0 0 1 7 7v2h-9V5Z" fill="#1967D2" />
          <rect x="34" y="14" width="9" height="20" fill="#FBBC04" />
          <path d="M5 34h9v9h-2a7 7 0 0 1-7-7v-2Z" fill="#34A853" />
          <rect x="14" y="34" width="20" height="9" fill="#34A853" />
          <path d="M34 34h9l-9 9v-9Z" fill="#EA4335" />
          <rect x="13" y="13" width="22" height="22" rx="3" fill="#fff" />
          <text
            x="24"
            y="29.5"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fontFamily="Inter, Arial, sans-serif"
            fill="#1a73e8"
          >
            31
          </text>
        </svg>
      );
    case "outlook":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="16" y="12" width="27" height="26" rx="4" fill="#28a8ea" />
          <path d="M16 12h27v6L29.5 27 16 18v-6Z" fill="#0a2767" />
          <path d="M16 18l13.5 9L16 38V18Z" fill="#50d9ff" />
          <path d="M43 18l-13.5 9L43 38V18Z" fill="#1490df" />
          <rect x="5" y="11" width="22" height="26" rx="4.5" fill="#0f6cbd" />
          <ellipse cx="16" cy="24" rx="5.2" ry="6.5" fill="none" stroke="#fff" strokeWidth="3.2" />
        </svg>
      );
    case "gmail":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="5" y="15" width="8.5" height="23" rx="2.5" fill="#4285F4" />
          <rect x="34.5" y="15" width="8.5" height="23" rx="2.5" fill="#34A853" />
          <path
            d="M5 15.5c0-5.5 5.5-4.3 5.5-4.3L24 21.5l13.5-10.3s5.5-1.2 5.5 4.3V19L24 32.5 5 19v-3.5Z"
            fill="#EA4335"
          />
          <path d="M34.5 16L43 10.8v7.7l-8.5 6.3V16Z" fill="#FBBC04" />
          <path d="M13.5 16L5 10.8v7.7l8.5 6.3V16Z" fill="#C5221F" />
        </svg>
      );
    case "twilio":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="16.5" fill="none" stroke="#F22F46" strokeWidth="4.5" />
          <circle cx="18.6" cy="18.6" r="3.6" fill="#F22F46" />
          <circle cx="29.4" cy="18.6" r="3.6" fill="#F22F46" />
          <circle cx="18.6" cy="29.4" r="3.6" fill="#F22F46" />
          <circle cx="29.4" cy="29.4" r="3.6" fill="#F22F46" />
        </svg>
      );
    case "stripe":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="5" y="5" width="38" height="38" rx="9" fill="#635BFF" />
          <text
            x="24"
            y="33.5"
            textAnchor="middle"
            fontSize="28"
            fontWeight="800"
            fontFamily="Inter Tight, Inter, Arial, sans-serif"
            fill="#fff"
          >
            S
          </text>
        </svg>
      );
    case "zapier":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <g stroke="#FF4A00" strokeWidth="5.2" strokeLinecap="round">
            <line x1="24" y1="6.5" x2="24" y2="17.8" />
            <line x1="24" y1="30.2" x2="24" y2="41.5" />
            <line x1="6.5" y1="24" x2="17.8" y2="24" />
            <line x1="30.2" y1="24" x2="41.5" y2="24" />
            <line x1="11.6" y1="11.6" x2="19.6" y2="19.6" />
            <line x1="28.4" y1="28.4" x2="36.4" y2="36.4" />
            <line x1="36.4" y1="11.6" x2="28.4" y2="19.6" />
            <line x1="19.6" y1="28.4" x2="11.6" y2="36.4" />
          </g>
        </svg>
      );
    case "hubspot":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <g stroke="#FF7A59" strokeWidth="3.2" strokeLinecap="round">
            <line x1="24" y1="24" x2="24" y2="9.5" />
            <line x1="24" y1="24" x2="37.5" y2="29" />
            <line x1="24" y1="24" x2="10.5" y2="36.5" />
          </g>
          <circle cx="24" cy="9.5" r="3.5" fill="#FF7A59" />
          <circle cx="37.5" cy="29" r="4.6" fill="#FF7A59" />
          <circle cx="10.5" cy="36.5" r="3.2" fill="#FF7A59" />
          <circle cx="24" cy="24" r="7.6" fill="#141412" stroke="#FF7A59" strokeWidth="3.6" />
        </svg>
      );
    case "slack":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="6.5" y="16" width="15" height="6.2" rx="3.1" fill="#36C5F0" />
          <circle cx="18.5" cy="10" r="3.1" fill="#36C5F0" />
          <rect x="26" y="6.5" width="6.2" height="15" rx="3.1" fill="#2EB67D" />
          <circle cx="38.2" cy="18.5" r="3.1" fill="#2EB67D" />
          <rect x="26.5" y="26" width="15" height="6.2" rx="3.1" fill="#ECB22E" />
          <circle cx="29.5" cy="38.2" r="3.1" fill="#ECB22E" />
          <rect x="16" y="26.5" width="6.2" height="15" rx="3.1" fill="#E01E5A" />
          <circle cx="10" cy="29.5" r="3.1" fill="#E01E5A" />
        </svg>
      );
  }
}
