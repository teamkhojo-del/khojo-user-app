import React, { useState, useEffect } from 'react';
import { khojoApi } from './api/khojoApi.js';
import {
  Smartphone,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Bell,
  BellOff,
  MessageCircle,
  MessageSquare,
  Plus,
  MapPin,
  Users,
  Heart,
  Share2,
  Bookmark,
  Home,
  Search,
  Flag,
  Plane,
  CheckCircle2,
  Compass,
  Leaf,
  Wallet,
  Star,
  Camera,
  Mountain,
  Pencil,
  Grid,
  ShoppingBag,
  X,
  Maximize2,
  Check,
  User,
  Trophy,
  Pin,
  Trash2,
  MoreVertical,
  Reply,
  Forward,
  Copy,
  Download,
  Image as ImageIcon,
  Ban,
  Info,
  Paperclip,
  Send,
  RotateCw,
  Crosshair,
  Clock,
  Calendar,
  AlertCircle
} from 'lucide-react';

/**
 * Khojo User App Prototype (Light Mode — iOS & Android)
 * Step-by-step modular architecture built for Indian travelers:
 * 1. Splash -> 2. Onboarding (3 steps) -> 3. Welcome -> 3b. Register Account (9 steps) -> 4. Sign In / OTP
 * 5. Home & 6 Core Modules -> 6. Profile -> 7. Notifications -> 8 & 9. Chats & Thread
 */

// White Rounded-Square "k" Brand Mark (Splash & Auth Welcome)
const KhojoLogoMark = ({ className = 'w-16 h-16' }) => (
  <div
    className={`${className} rounded-2xl bg-white shadow-lg flex items-center justify-center p-2.5 select-none`}
  >
    <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
      <path
        d="M16 10H26V32L42 18H54L36 33L55 54H42L26 36V54H16V10Z"
        fill="#1F2937"
      />
    </svg>
  </div>
);

// Full "khojo" Wordmark Logo with Compass Magnifying-Glass "o" (Registration & Setup Screens)
const KhojoWordmarkLogo = ({ className = 'h-12' }) => (
  <svg
    viewBox="0 0 250 76"
    className={`${className} w-auto select-none`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* White Rounded Square with "k" Cutout */}
    <rect x="6" y="10" width="44" height="44" rx="9" fill="#FFFFFF" />
    <path
      d="M16 10H24V31L36 20H46L32 32L47 54H37L24 35V54H16V10Z"
      fill="#3B126E"
    />
    {/* Lowercase "h" */}
    <path
      d="M57 12H64V28C66 25.5 69 24 72.5 24C78.5 24 82 28 82 34.5V54H75V35.5C75 31.5 73 29.5 69.8 29.5C66.5 29.5 64 31.8 64 35.8V54H57V12Z"
      fill="#FFFFFF"
    />
    {/* Magnifying Glass + Compass Needle forming first "o" */}
    <circle cx="106" cy="39" r="14.5" stroke="#FFFFFF" strokeWidth="4.2" />
    <circle cx="106" cy="39" r="10.5" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.65" />
    {/* Compass Needle */}
    <polygon points="113,32 108,41 104,37" fill="#FFFFFF" />
    <polygon points="99,46 104,37 108,41" fill="#FFFFFF" fillOpacity="0.55" />
    {/* Magnifying Glass Handle */}
    <rect
      x="97"
      y="52"
      width="6.5"
      height="19"
      rx="2.5"
      transform="rotate(24 97 52)"
      fill="#FFFFFF"
    />
    {/* Lowercase "j" */}
    <circle cx="133" cy="16" r="3.8" fill="#FFFFFF" />
    <path
      d="M136.5 25V53C136.5 60 132.5 64 126 64C123.5 64 121.5 63.5 120 62.8L121.5 57.5C122.5 58 123.8 58.3 125.2 58.3C128.2 58.3 129.5 56.5 129.5 52.8V25H136.5Z"
      fill="#FFFFFF"
    />
    {/* Lowercase "o" */}
    <circle cx="158" cy="39.5" r="13" stroke="#FFFFFF" strokeWidth="5.5" />
  </svg>
);

// Custom Crisp SVG Illustrations for the 3 Onboarding Screens
const OnboardingIllustration = ({ step }) => {
  if (step === 0) {
    // Screen 1: "Share your trips" — Dotted world map, pins, traveler & Khojo card
    return (
      <svg viewBox="0 0 340 320" className="w-full max-w-[310px] h-auto mx-auto">
        <defs>
          <pattern id="worldDots" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.4" fill="#3B364C" opacity="0.45" />
          </pattern>
        </defs>
        {/* Warm Peach Blob Backdrop */}
        <path
          d="M42 125C35 72 115 36 198 46C281 56 322 108 310 175C298 242 224 275 142 266C60 257 49 178 42 125Z"
          fill="#F5D3B3"
        />
        {/* Dotted Globe Circle */}
        <circle
          cx="170"
          cy="126"
          r="108"
          fill="url(#worldDots)"
          stroke="#3B364C"
          strokeWidth="1"
          strokeOpacity="0.25"
        />
        {/* Orange & Royal Purple Location Pins */}
        <g transform="translate(86, 62)">
          <path
            d="M12 0C5.4 0 0 5.4 0 12C0 20.5 12 31 12 31C12 31 24 20.5 24 12C24 5.4 18.6 0 12 0Z"
            fill="#F27D24"
          />
          <circle cx="12" cy="11.5" r="4" fill="#FFFFFF" />
        </g>
        <g transform="translate(242, 46)">
          <path
            d="M14 0C6.3 0 0 6.3 0 14C0 24 14 36 14 36C14 36 28 24 28 14C28 6.3 21.7 0 14 0Z"
            fill="#3B126E"
          />
          <circle cx="14" cy="13.5" r="4.5" fill="#FFFFFF" />
        </g>
        <g transform="translate(154, 108)">
          <path
            d="M13 0C5.8 0 0 5.8 0 13C0 22 13 33 13 33C13 33 26 22 26 13C26 5.8 20.2 0 13 0Z"
            fill="#3B126E"
          />
          <circle cx="13" cy="12.5" r="4" fill="#FFFFFF" />
        </g>
        {/* Accent Orange Circle */}
        <circle cx="248" cy="242" r="24" fill="#F27D24" />
        {/* Stylized Traveler */}
        <g transform="translate(52, 118)">
          <circle cx="42" cy="24" r="14" fill="#E2B096" />
          <path d="M28 22C28 10 54 8 56 24C52 19 36 19 28 22Z" fill="#141318" />
          <path d="M22 44C22 38 62 38 64 46L68 94H18L22 44Z" fill="#D4D4D8" />
          <path d="M20 94H66L72 146H16L20 94Z" fill="#3B126E" />
        </g>
        {/* Tilted White Khojo Post Card */}
        <g transform="translate(148, 152) rotate(12)">
          <rect
            x="0"
            y="0"
            width="114"
            height="148"
            rx="10"
            fill="#FFFFFF"
            stroke="#3B126E"
            strokeWidth="1.5"
          />
          <rect x="12" y="12" width="38" height="6" rx="3" fill="#D4D4D8" />
          <rect x="12" y="24" width="90" height="68" rx="6" fill="#E4E4E7" />
          <path d="M46 42H54V58L66 48H75L61 59L76 74H66L54 61V74H46V42Z" fill="#FFFFFF" />
          <circle cx="19" cy="106" r="7" fill="#3B126E" />
          <rect x="12" y="120" width="76" height="5" rx="2.5" fill="#D4D4D8" />
          <rect x="12" y="130" width="54" height="5" rx="2.5" fill="#D4D4D8" />
        </g>
      </svg>
    );
  }

  if (step === 1) {
    // Screen 2: "Plan your Perfect Vacation" — Tent, campfire & camper
    return (
      <svg viewBox="0 0 340 320" className="w-full max-w-[310px] h-auto mx-auto">
        <circle cx="292" cy="48" r="28" fill="#F27D24" />
        <path
          d="M12 96C95 82 225 112 328 134V258C230 278 96 266 12 248V96Z"
          fill="#F5D3B3"
        />
        <circle cx="48" cy="112" r="18" fill="#F6F6F8" />
        {/* Foliage Silhouettes */}
        <path d="M62 215L32 142L82 172L92 122L122 184Z" fill="#D1D5DB" />
        <path d="M210 212L204 134L244 166L276 128L298 205Z" fill="#D1D5DB" />
        {/* Purple Camping Tent */}
        <path d="M112 142L52 226L104 246L146 142H112Z" fill="#2E0E56" />
        <path d="M146 142L104 246L294 234L224 142H146Z" fill="#3B126E" />
        <path
          d="M106 144C106 122 124 112 152 112H192C220 112 236 124 236 144H106Z"
          fill="#3B364C"
        />
        {/* Tent Door & Camper */}
        <rect x="164" y="172" width="58" height="62" rx="4" fill="#240944" />
        <circle cx="186" cy="176" r="10" fill="#E2B096" />
        <path d="M174 174C174 164 198 164 198 175C194 172 180 172 174 174Z" fill="#1F2937" />
        <path d="M172 188H200L212 224H168L172 188Z" fill="#D4D4D8" />
        {/* Campfire */}
        <g transform="translate(216, 206)">
          <rect
            x="2"
            y="42"
            width="38"
            height="6"
            rx="3"
            transform="rotate(18 2 42)"
            fill="#3B364C"
          />
          <rect
            x="6"
            y="48"
            width="38"
            height="6"
            rx="3"
            transform="rotate(-16 6 48)"
            fill="#3B364C"
          />
          <path
            d="M22 0C34 14 38 28 32 38C27 45 14 45 9 38C4 28 10 14 22 0Z"
            fill="#F59E0B"
          />
          <path
            d="M22 14C28 22 30 30 26 37C23 41 18 41 15 37C12 30 15 22 22 14Z"
            fill="#F27D24"
          />
        </g>
      </svg>
    );
  }

  // Screen 3: "Compete in Fun Eco-Challenges" — Traveler watering potted plants
  return (
    <svg viewBox="0 0 340 320" className="w-full max-w-[310px] h-auto mx-auto">
      <path
        d="M14 128C88 122 144 74 214 82C284 90 318 148 296 212C274 276 142 292 14 284V128Z"
        fill="#F5D3B3"
      />
      <circle cx="116" cy="122" r="16" fill="#F6F6F8" />
      {/* Three Potted Plants */}
      <g transform="translate(18, 232)">
        <path d="M12 18L6 4L16 14L22 2L20 18Z" fill="#3B126E" />
        <rect x="2" y="18" width="26" height="6" rx="2" fill="#3B126E" />
        <path d="M4 24H26L23 44H7L4 24Z" fill="#F4F4F5" />
      </g>
      <g transform="translate(56, 198)">
        <path d="M12 34C6 22 6 12 12 4C18 12 18 22 12 34Z" fill="#D4D4D8" />
        <path d="M32 34C26 22 26 12 32 4C38 12 38 22 32 34Z" fill="#3B126E" />
        <rect x="4" y="34" width="38" height="7" rx="2" fill="#3B126E" />
        <path d="M7 41H39L35 78H11L7 41Z" fill="#FFFFFF" />
      </g>
      <g transform="translate(114, 212)">
        <line x1="18" y1="36" x2="18" y2="10" stroke="#3B364C" strokeWidth="1.5" />
        <circle cx="18" cy="8" r="3" fill="#3B126E" />
        <circle cx="10" cy="16" r="2.5" fill="#3B126E" />
        <circle cx="27" cy="14" r="2.5" fill="#3B126E" />
        <rect x="2" y="36" width="34" height="6" rx="2" fill="#3B126E" />
        <path d="M5 42H33L30 64H8L5 42Z" fill="#FFFFFF" />
      </g>
      {/* Woman Watering Plants */}
      <g transform="translate(174, 108)">
        <circle cx="48" cy="26" r="15" fill="#E2B096" />
        <path d="M34 22C36 6 66 6 72 34L58 42C56 26 44 20 34 22Z" fill="#141318" />
        <path d="M52 44C68 38 92 52 108 74L92 98L54 78L52 44Z" fill="#D4D4D8" />
        {/* Arm & Purple Watering Can */}
        <path d="M54 54L38 102L46 106L66 62Z" fill="#E2B096" />
        <g transform="translate(8, 92)">
          <path d="M18 14L34 6L40 24L22 30Z" fill="#3B126E" />
          <path
            d="M18 18L-18 28"
            stroke="#3B126E"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        {/* Purple Trousers */}
        <path d="M88 84L114 78L108 164H92L84 114L72 164H56L88 84Z" fill="#3B126E" />
        <path d="M56 164H72L68 174H48L56 164Z" fill="#141318" />
        <path d="M92 164H108L104 174H84L92 164Z" fill="#141318" />
      </g>
    </svg>
  );
};

// Google & Facebook Social Auth Buttons
const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

const FacebookLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#1877F2">
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
  </svg>
);

// Overlapping Pentagonal Shield Badges for Profile Overview ("41 Challenges Completed")
const ProfileShieldBadges = () => {
  const shields = [
    { color: '#DC2626', accent: '#FCA5A5' },
    { color: '#2563EB', accent: '#93C5FD' },
    { color: '#CA8A04', accent: '#FDE047' },
    { color: '#DB2777', accent: '#F9A8D4' }
  ];
  return (
    <div className="flex items-center -space-x-3.5 select-none">
      {shields.map((s, idx) => (
        <svg key={idx} width="46" height="52" viewBox="0 0 46 52" fill="none">
          <path
            d="M23 2L42 12V34L23 50L4 34V12L23 2Z"
            fill="#E5E7EB"
            stroke="#6B7280"
            strokeWidth="2.2"
          />
          <path d="M23 9L31 21H26L33 31H13L20 21H15L23 9Z" fill={s.color} />
          <rect x="20.5" y="31" width="5" height="6" fill="#4B5563" />
          <path d="M10 38H36L23 47L10 38Z" fill={s.accent} opacity="0.65" />
        </svg>
      ))}
      <div className="w-8 h-11 rounded-r-xl bg-purple-100 border-2 border-gray-500 flex items-center justify-center text-[8px] font-black text-purple-900 leading-none text-center">
        20
        <br />
        25
      </div>
    </div>
  );
};

// Single Pentagonal Shield Badge for Search -> Challenges Grid
const ChallengeSingleShield = ({ variant = 'red', size = 'md' }) => {
  const fillMap = {
    red: '#EF4444',
    gold: '#D99B26',
    blue: '#4F6BED',
    green: '#22C55E',
    pink: '#EC4899',
    purple: '#8B5CF6',
    orange: '#F58220'
  };
  const treeColor = fillMap[variant] || '#EF4444';
  const dims =
    size === 'lg'
      ? { width: 92, height: 102 }
      : size === 'xl'
      ? { width: 112, height: 124 }
      : { width: 54, height: 60 };
  return (
    <svg
      width={dims.width}
      height={dims.height}
      viewBox="0 0 54 60"
      fill="none"
      className="drop-shadow-md"
    >
      <path
        d="M27 2L50 14V40L27 58L4 40V14L27 2Z"
        fill="#E5E7EB"
        stroke="#6B7280"
        strokeWidth="2.4"
      />
      {/* Left Pine Tree Half */}
      <path d="M27 10L36 24H30L38 35H16L24 24H18L27 10Z" fill={treeColor} />
      <rect x="24" y="35" width="6" height="7" fill="#4B5563" />
      <path d="M12 43H42L27 53L12 43Z" fill="#D1D5DB" />
      {/* Right Year Stamp Accent */}
      <path
        d="M27 4L48 15V39L27 55V4Z"
        fill="#1F2937"
        fillOpacity="0.12"
      />
    </svg>
  );
};

// Subtle Repeating Travel Doodle SVG Pattern for Chat Thread Wallpaper
const TravelDoodleWallpaper = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.065]"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern
        id="khojoTravelDoodle"
        width="140"
        height="140"
        patternUnits="userSpaceOnUse"
      >
        <g
          stroke="#1E1B2E"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Airplane */}
          <path d="M22 26L42 18L34 38L29 31L22 26Z" />
          <path d="M29 31L36 24" />
          {/* Camera */}
          <rect x="78" y="16" width="26" height="18" rx="3" />
          <circle cx="91" cy="25" r="4.5" />
          <path d="M84 16L86 12H96L98 16" />
          {/* Suitcase */}
          <rect x="18" y="76" width="24" height="20" rx="3" />
          <path d="M26 76V71H34V76" />
          <line x1="24" y1="76" x2="24" y2="96" />
          <line x1="36" y1="76" x2="36" y2="96" />
          {/* Globe */}
          <circle cx="96" cy="86" r="12" />
          <ellipse cx="96" cy="86" rx="5" ry="12" />
          <line x1="84" y1="86" x2="108" y2="86" />
          {/* Mountain */}
          <path d="M52 58L64 40L72 52L78 44L88 58H52Z" />
          {/* Map Pin */}
          <path d="M58 112C58 106 66 106 66 112C66 117 62 122 62 122C62 122 58 117 58 112Z" />
          <circle cx="62" cy="112" r="1.5" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#khojoTravelDoodle)" />
  </svg>
);

// Custom Squad Emblem Badges (Weekend Warriors, Adventure Squads, Sunday Skaters, Nature's Paradise)
const SquadEmblemCircle = ({ type }) => {
  if (type === 'warriors') {
    return (
      <div className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center">
        <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
          <path d="M4 8L10 24L16 14L22 24L28 8L21 12L16 6L11 12L4 8Z" fill="#C81E1E" />
          <polygon
            points="16,13 17.3,16 20.5,16.3 18,18.4 18.8,21.5 16,19.8 13.2,21.5 14,18.4 11.5,16.3 14.7,16"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    );
  }
  if (type === 'adventure') {
    return (
      <div className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow-sm flex flex-col items-center justify-center px-1">
        <span className="text-[7px] font-black tracking-tighter text-[#1E3A5F] leading-none">
          ADVENTURE
        </span>
        <span className="text-[6px] font-bold tracking-widest text-[#3B82F6] leading-tight mt-0.5">
          —SQUAD—
        </span>
      </div>
    );
  }
  if (type === 'skaters') {
    return (
      <div className="w-12 h-12 rounded-full bg-[#F2701E] shadow-sm flex items-center justify-center">
        <Compass className="w-6 h-6 text-white" />
      </div>
    );
  }
  return (
    <div className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center overflow-hidden">
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="16" fill="#FEF3C7" />
        <circle cx="22" cy="12" r="4" fill="#F59E0B" />
        <path d="M12 22L16 12L20 22H12Z" fill="#15803D" />
        <path d="M4 25C11 21 23 22 32 26V34H4V25Z" fill="#1E3A5F" />
        <path d="M6 28C14 25 22 26 30 29" stroke="#34D399" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

// Reusable Phone SVG Icon for Business Contact Tab
const PhoneSvgIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
  </svg>
);

// Safe Inline SVG Icons (avoids version-specific lucide-react name mismatches)
const ProfileSquareIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="12" cy="10" r="3" />
    <path d="M7 21v-1a5 5 0 0 1 10 0v1" />
  </svg>
);

const PollsBarIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const DoubleCheckIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 7 17l-5-5" />
    <path d="m22 10-7.5 7.5L13 16" />
  </svg>
);

// Component-Level Error Boundary for Safe Recovery
class KhojoErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Something went wrong while rendering Khojo.'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#EFEBF5] flex items-center justify-center p-6 font-sans">
          <div className="max-w-sm w-full bg-white rounded-3xl p-6 shadow-xl text-center space-y-3">
            <h2 className="text-lg font-extrabold text-[#141318]">
              Khojo Preview Recovery
            </h2>
            <p className="text-xs text-[#6E717A] leading-relaxed">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              style={{
                background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
              }}
              className="w-full py-2.5 rounded-xl text-white text-xs font-bold shadow"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function KhojoAppContent() {
  // Device Preview Frame Mode: 'ios' | 'android'
  const [deviceOS, setDeviceOS] = useState('android');

  // Navigation Screen State
  const [screen, setScreen] = useState('home');
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [selectedBuddyProfile, setSelectedBuddyProfile] = useState(null);

  // Business Profile & Create Review State ("Sky Paragliding")
  const [businessSubTab, setBusinessSubTab] = useState('activities'); // 'activities' | 'reviews' | 'gallery' | 'contact'
  const [businessActivityQuery, setBusinessActivityQuery] = useState('');
  const [isFollowingBusiness, setIsFollowingBusiness] = useState(true);
  const [selectedActivities, setSelectedActivities] = useState({});
  const [reviewRating, setReviewRating] = useState(4);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewActivity, setReviewActivity] = useState('');
  const [reviewBody, setReviewBody] = useState('');
  const [reviewPhotos, setReviewPhotos] = useState([
    {
      id: 'rp1',
      url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'rp2',
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'rp3',
      url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'rp4',
      url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=400&q=80'
    }
  ]);
  const [businessReviews, setBusinessReviews] = useState([
    {
      id: 'br1',
      author: 'Rajesh Kumar',
      handle: '@RajeshPhotography',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      activity: 'Paragliding - Adult',
      rating: 4,
      date: '14th Sept 2025',
      text: 'I had so much fun, never expected to enjoy paragliding this much. The instructors were super calm and the valley views were unreal!',
      photos: [
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=500&q=80'
      ],
      extraPhotosCount: 5,
      likes: 500
    },
    {
      id: 'br2',
      author: 'Dhruv Sharma',
      handle: '@SDhruv',
      avatar:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
      activity: 'Paragliding - Kids',
      rating: 4,
      date: '14th Sept 2025',
      text: 'Was glad to know how safe they made it for children',
      photos: [],
      extraPhotosCount: 0,
      likes: 500
    }
  ]);

  // Home Feed Interactive Polls & AI-Matched Buddies State
  const [quickPollChoice, setQuickPollChoice] = useState('Chennai');
  const [quickPollTotal, setQuickPollTotal] = useState(14);
  const [detailedPollChoice, setDetailedPollChoice] = useState('Ladakh');
  const [detailedPollVotes, setDetailedPollVotes] = useState({
    Ladakh: 8,
    'Spiti Valley': 4,
    Manali: 2
  });
  const [followedBuddies, setFollowedBuddies] = useState({});
  const [squadAddedBuddies, setSquadAddedBuddies] = useState({});

  const homeAiBuddies = [
    {
      id: 'ab1',
      matchPct: '97% Match',
      matchBg: '#EE8425',
      matchText: '#FFFFFF',
      name: 'Rajesh Kumar',
      handle: '@RajeshPhotography',
      ageGender: '28 Male (He/Him)',
      bio: 'Wanderlust runs deep 🌍✈️.\nCurrently navigating life one passport stamp at a time',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      cardBg: null
    },
    {
      id: 'ab2',
      matchPct: '89% Match',
      matchBg: '#B7E4C7',
      matchText: '#1B4332',
      name: 'Ravi Gupta',
      handle: '@RaviExplores',
      ageGender: '27 Male (He/Him)',
      bio: 'Slow mornings, local cafes & Himalayan passes ☕🏔️',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      cardBg:
        'https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'ab3',
      matchPct: '93% Match',
      matchBg: '#EE8425',
      matchText: '#FFFFFF',
      name: 'Ananya Sharma',
      handle: '@AnanyaTrails',
      ageGender: '26 Female (She/Her)',
      bio: 'Documenting offbeat Indian trails & eco-homestays 🌿📸',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      cardBg:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80'
    }
  ];

  // Feature 1: Smart Travel Matching & Explore Squads State
  const [matchMode, setMatchMode] = useState('one-trip'); // 'one-trip' | 'long-term'
  const [connectedMatches, setConnectedMatches] = useState({});
  const [joinedSquadTrips, setJoinedSquadTrips] = useState({});
  const [activeSquadProfileId, setActiveSquadProfileId] = useState('weekend-warriors'); // 'weekend-warriors' | 'himalayan-nomads'
  const [squadDetailTab, setSquadDetailTab] = useState('overview'); // 'overview' | 'leaderboard' | 'challenges' | 'trips' | 'analytics'
  const [joinedSquadMembership, setJoinedSquadMembership] = useState({
    'weekend-warriors': false,
    'himalayan-nomads': true
  });
  const [newSquadName, setNewSquadName] = useState('');
  const [newSquadDescription, setNewSquadDescription] = useState('');
  const [newSquadTags, setNewSquadTags] = useState([]);
  const [newSquadPrivacy, setNewSquadPrivacy] = useState('Open To All'); // 'Invite Only' | 'Open To All'
  const [newSquadBannerUploaded, setNewSquadBannerUploaded] = useState(false);
  const [newSquadAvatarUploaded, setNewSquadAvatarUploaded] = useState(false);
  const [squadMemberConnected, setSquadMemberConnected] = useState({});

  // Squad 6-Pill Sub-Pages Interactive State (Leaderboard, Challenges, Timeline, Polls)
  const [challengeFilterPill, setChallengeFilterPill] = useState('Khojo Challenges');
  const [timelineYear, setTimelineYear] = useState('2025');
  const [timelineHeroIdx, setTimelineHeroIdx] = useState(0);
  const [breakfastPollChoice, setBreakfastPollChoice] = useState('Royal Bakery');
  const [breakfastPollVotes, setBreakfastPollVotes] = useState({
    'Casa Cafe': 4,
    'Royal Bakery': 3,
    'The South Indian Station': 2
  });
  const [showSquadQuickCreate, setShowSquadQuickCreate] = useState(null); // null | 'challenge' | 'trip'
  const [quickCreateTitle, setQuickCreateTitle] = useState('');
  const [quickCreateSubtitle, setQuickCreateSubtitle] = useState('');
  const [customSquadChallenges, setCustomSquadChallenges] = useState([]);
  const [customTimelineItems, setCustomTimelineItems] = useState([]);
  const [customSquadPolls, setCustomSquadPolls] = useState([]);

  // Create Poll Full-Screen State
  const [pollQuestionInput, setPollQuestionInput] = useState('');
  const [pollOptionsInput, setPollOptionsInput] = useState(['North Indian Food', '']);
  const [newPollOptionDraft, setNewPollOptionDraft] = useState('');
  const [pollAllowMultiple, setPollAllowMultiple] = useState('No'); // 'Yes' | 'No'
  const [pollAnonymousVoting, setPollAnonymousVoting] = useState('Yes'); // 'Yes' | 'No'
  const [customPollVotes, setCustomPollVotes] = useState({});
  const [createSquadMembers, setCreateSquadMembers] = useState([
    {
      id: 'csm1',
      name: 'Rajesh Kumar',
      handle: '@rajadventures',
      isLeader: true,
      avatar:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'csm2',
      name: 'Rajesh Kumar',
      handle: '@rajadventures',
      isLeader: false,
      avatar:
        'https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'csm3',
      name: 'Rajesh Kumar',
      handle: '@rajadventures',
      isLeader: false,
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80'
    }
  ]);
  const [squadTripPosts, setSquadTripPosts] = useState([
    {
      id: 'sqtrip-1',
      squadId: 'weekend-warriors',
      squadName: 'Weekend Warriors',
      handle: '@RajeshPhotography',
      subtitle: 'Your Squad planning a trip',
      destination: 'Dehradun',
      duration: '3D/2N',
      image:
        'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'sqtrip-2',
      squadId: 'himalayan-nomads',
      squadName: 'Himalayan Nomads',
      handle: '@AaravExplores',
      subtitle: 'Your Squad planning a trip',
      destination: 'Spiti Valley',
      duration: '6D/5N',
      image:
        'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80'
    }
  ]);

  const [squadProfilesData, setSquadProfilesData] = useState({
    'weekend-warriors': {
      id: 'weekend-warriors',
      name: 'Weekend Warriors',
      tagline: 'Escape the daily grind with 2-3 day adventure breaks.',
      membersCount: 15,
      rating: '4.2',
      coverPhotoCount: '3/11',
      coverUrl:
        'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=80',
      emblemType: 'warriors',
      challenges: [
        { id: 'c1', label: 'Local Hero', variant: 'red' },
        { id: 'c2', label: 'Plastic\nWarrior', variant: 'blue' },
        { id: 'c3', label: 'Green Stayer', variant: 'gold' },
        { id: 'c4', label: 'Purpose\nExplorer', variant: 'green' }
      ],
      topMembers: [
        {
          rank: 1,
          name: 'Rajesh Kumar',
          handle: '@RajestPhotography',
          points: 2000,
          ribbonColor: '#D99B26',
          avatar:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
        },
        {
          rank: 2,
          name: 'Priya Singh',
          handle: '@priya.s',
          points: 1500,
          ribbonColor: '#9CA3AF',
          avatar:
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
        },
        {
          rank: 3,
          name: 'Deepak Joshi',
          handle: '@dj_josh',
          points: 500,
          ribbonColor: '#B45309',
          avatar:
            'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'
        }
      ],
      totalTripsLabel: '(11 Trips)',
      previousTrips: [
        {
          id: 'pt1',
          dateNum: '28',
          month: 'Jul',
          title: 'Rishikesh',
          members: '8 Members',
          duration: '3D/2N',
          image:
            'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80'
        },
        {
          id: 'pt2',
          dateNum: '23',
          month: 'Feb',
          title: 'New Delhi',
          members: '12 Members',
          duration: '2D/1N',
          image:
            'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=400&q=80'
        }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80'
      ],
      plannedTrip: {
        id: 'sqtrip-1',
        destination: 'Dehradun',
        duration: '3D/2N',
        handle: '@RajeshPhotography',
        image:
          'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80'
      },
      featuredPost: {
        author: 'Rajesh Kumar',
        handle: '@RajeshPhotography',
        avatar:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
        location: 'Chennai',
        time: 'Sept 14, 03:44PM',
        title: 'Bidholi Hills',
        caption:
          'This has become my new favorite place in the world. Amazing mountain views',
        image:
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80',
        likes: 500,
        comments: 50
      },
      badgeMilestone: {
        text: 'Rajesh earned a new badge',
        badgeName: 'Big Walker',
        variant: 'green',
        likes: 500,
        comments: 50
      }
    },
    'himalayan-nomads': {
      id: 'himalayan-nomads',
      name: 'Himalayan Nomads',
      tagline: 'High-altitude expeditions, stargazing & slow mountain trails.',
      membersCount: 24,
      rating: '4.8',
      coverPhotoCount: '5/14',
      coverUrl:
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
      emblemType: 'nomads',
      challenges: [
        { id: 'hn1', label: 'Summit\nSeeker', variant: 'blue' },
        { id: 'hn2', label: 'Zero Plastic\nTrek', variant: 'green' },
        { id: 'hn3', label: 'Homestay\nAlly', variant: 'gold' },
        { id: 'hn4', label: 'Trail\nGuardian', variant: 'red' }
      ],
      topMembers: [
        {
          rank: 1,
          name: 'Aarav Mehta',
          handle: '@AaravExplores',
          points: 2450,
          ribbonColor: '#D99B26',
          avatar:
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
        },
        {
          rank: 2,
          name: 'Ananya Sharma',
          handle: '@AnanyaTrails',
          points: 1820,
          ribbonColor: '#9CA3AF',
          avatar:
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
        },
        {
          rank: 3,
          name: 'Rajesh Kumar',
          handle: '@RajeshPhotography',
          points: 940,
          ribbonColor: '#B45309',
          avatar:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
        }
      ],
      totalTripsLabel: '(16 Trips)',
      previousTrips: [
        {
          id: 'hn-pt1',
          dateNum: '14',
          month: 'Oct',
          title: 'Spiti Valley',
          members: '10 Members',
          duration: '6D/5N',
          image:
            'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=400&q=80'
        },
        {
          id: 'hn-pt2',
          dateNum: '09',
          month: 'May',
          title: 'Manali Pass',
          members: '9 Members',
          duration: '4D/3N',
          image:
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80'
        }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80'
      ],
      plannedTrip: {
        id: 'sqtrip-2',
        destination: 'Spiti Valley',
        duration: '6D/5N',
        handle: '@AaravExplores',
        image:
          'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80'
      },
      featuredPost: {
        author: 'Aarav Mehta',
        handle: '@AaravExplores',
        avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        location: 'Kaza',
        time: 'Oct 04, 06:15AM',
        title: 'Key Monastery Dawn',
        caption:
          'Zero-plastic high altitude expedition across Spiti Valley with our Himalayan Nomads squad!',
        image:
          'https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?auto=format&fit=crop&w=900&q=80',
        likes: 640,
        comments: 72
      },
      badgeMilestone: {
        text: 'Aarav earned a new badge',
        badgeName: 'Summit Seeker',
        variant: 'blue',
        likes: 640,
        comments: 72
      }
    }
  });

  const squadAiBuddies = [
    {
      id: 'sab1',
      statusLabel: 'Completed',
      statusBg: '#C8E6C9',
      statusText: '#1B5E20',
      name: 'Arjun Kumar',
      handle: '@AJK',
      mutualText: 'Rajesh & 3 Mutual Friends',
      ageGender: '27 Male (He/Him)',
      bio: 'Completed 12 Himalayan squad expeditions with Weekend Warriors 🏔️',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      cardBg: null
    },
    {
      id: 'sab2',
      statusLabel: '95% Completed',
      statusBg: '#FBC490',
      statusText: '#7C2D12',
      name: 'Ravi Gupta',
      handle: '@RajeshPhotography',
      mutualText: null,
      ageGender: '28 Male (He/Him)',
      bio: 'Cafe hopping, sunrise treks & squad roadtrips across North India ☕',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      cardBg:
        'https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'sab3',
      statusLabel: 'Partner',
      statusBg: '#FBC490',
      statusText: '#7C2D12',
      name: 'Rajesh Kumar',
      handle: '@RajeshPhotography',
      mutualText: null,
      ageGender: '28 Male (He/Him)',
      bio: 'Wanderlust runs deep 🌍✈️. Currently navigating life one passport stamp at a time',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      cardBg:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80'
    }
  ];

  // Sign-In & Auth Form State
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otpMode, setOtpMode] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  // 9-Step Register Account & Profile Setup State
  const [regStep, setRegStep] = useState(1); // 1..9
  const [regCountryCode, setRegCountryCode] = useState('+91');
  const [regPhone, setRegPhone] = useState('');
  const [regOtpDigits, setRegOtpDigits] = useState(['0', '0', '0', '0']);
  const [regOtpSeconds, setRegOtpSeconds] = useState(167); // 02:47
  const [regFullName, setRegFullName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('khojo123');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regAgreedTerms, setRegAgreedTerms] = useState(false);
  const [showLocationPrompt, setShowLocationPrompt] = useState(true);
  const [regLocation, setRegLocation] = useState('Bangalore [Auto Detected]');
  const [regAge, setRegAge] = useState('');
  const [regGender, setRegGender] = useState('');
  const [regPronouns, setRegPronouns] = useState('');
  const [regTripPace, setRegTripPace] = useState('Slow Paced');
  const [regInterests, setRegInterests] = useState(['Culture', 'History']);
  const [friendDeckIndex, setFriendDeckIndex] = useState(0);
  const [addedFriendIds, setAddedFriendIds] = useState({});
  const [joinedRegSquads, setJoinedRegSquads] = useState({});

  const friendCandidates = [
    {
      id: 'fc1',
      name: 'Priya Singh',
      pronouns: '(she/her)',
      handle: '@priya.s',
      photo:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
      tags: ['Nature', 'Culture', 'Food'],
      badges: 48,
      trips: 19,
      squads: 15,
      followers: 150
    },
    {
      id: 'fc2',
      name: 'Aarav Mehta',
      pronouns: '(he/him)',
      handle: '@aarav.m',
      photo:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
      tags: ['Adventure', 'Photography', 'Nature'],
      badges: 34,
      trips: 14,
      squads: 9,
      followers: 210
    },
    {
      id: 'fc3',
      name: 'Kavita Pal',
      pronouns: '(she/her)',
      handle: '@kavita.p',
      photo:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      tags: ['History', 'Culture', 'Food'],
      badges: 52,
      trips: 22,
      squads: 12,
      followers: 340
    }
  ];

  const regSquadOptions = [
    {
      id: 'rs1',
      name: 'Food\nFanatics',
      image:
        'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'rs2',
      name: 'Sunday\nSkaters',
      image:
        'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'rs3',
      name: 'Sunday\nSkaters',
      image:
        'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'rs4',
      name: 'Sunday\nSkaters',
      image:
        'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=500&q=80'
    }
  ];

  // Toast Notification State
  const [toastMsg, setToastMsg] = useState('');
  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 8000);
  };

  const setFeedPosts = (updater) => {
    setFeedPostsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (Array.isArray(next) && next.length > prev.length && next[0]) {
        const c = next[0];
        khojoApi.createPost({ title: c.title, caption: c.caption, media_urls: [c.image || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80'], location_name: c.location, categories: ['Adventure'] }).then(() => showToast('Saved post to PostgreSQL!')).catch((e) => showToast('DB Error: ' + e.message));
      }
      return next;
    });
  };

  const setMyUpcomingTripsList = (updater) => {
    setMyUpcomingTripsListState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (Array.isArray(next) && next.length > prev.length && next[0]) {
        const c = next[0];
        khojoApi.createTrip({ title: c.title, destination: c.location, status: c.status || 'Draft', duration_label: c.duration || '3D/2N', preferred_activities: c.tags || ['Adventure', 'Nature'], cover_url: c.image }).then(() => showToast('Saved trip to PostgreSQL!')).catch((e) => showToast('DB Error: ' + e.message));
      }
      return next;
    });
  };

  const setWalletCoinsBalance = (updater) => {
    setWalletCoinsBalanceState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (typeof next === 'number' && next > prev) {
        const d = next - prev;
        khojoApi.topUpCoins(d, Math.round(d * 0.8)).catch(() => {});
      }
      return next;
    });
  };

  const setBucketList = (updater) => {
    setBucketListState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (Array.isArray(next) && next.length > prev.length) {
        const added = next[next.length - 1];
        if (added?.text) {
          fetch('http://10.0.2.2:5000/api/users/me/bucket-list', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: added.text })
          }).catch(() => {});
        }
      }
      return next;
    });
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [me, feedData, tripsData, challengesData] = await Promise.all([
          khojoApi.getMyProfile().catch(() => null),
          khojoApi.getFeed().catch(() => null),
          khojoApi.getTrips().catch(() => null),
          khojoApi.getChallenges().catch(() => null)
        ]);
        if (!active) return;

        if (me?.full_name) { showToast('Connected to PostgreSQL!');
          setProfileData((prev) => ({
            ...prev,
            name: me.full_name || prev.name,
            handle: me.username ? `@${me.username.replace(/^@/, '')}` : prev.handle,
            bio: me.bio || prev.bio,
            location: me.location_name || prev.location,
            pacing: me.pacing_preference || prev.pacing,
            interests: Array.isArray(me.interests) && me.interests.length ? me.interests : prev.interests,
            ecoScore: me.eco_conduct_score ?? prev.ecoScore,
            tier: me.tier_name || prev.tier,
            email: me.email || prev.email,
            phone: me.phone || prev.phone,
            tripsCount: me.stats?.trips ?? prev.tripsCount,
            squadsCount: me.stats?.squads ?? prev.squadsCount,
            followersCount: me.stats?.followers ?? prev.followersCount
          }));
          if (typeof me.khojo_coins_balance === 'number') setWalletCoinsBalanceState(me.khojo_coins_balance);
          if (Array.isArray(me.bucket_list) && me.bucket_list.length) {
            setBucketListState(me.bucket_list.map((b) => ({ id: b.id, text: b.title, done: Boolean(b.is_done) })));
          }
        }

        if (feedData?.posts?.length) {
          const dbPosts = feedData.posts.map((p) => ({
            id: p.id,
            author: p.author_name || 'Rajesh Kumar',
            handle: p.author_handle ? `@${p.author_handle.replace(/^@/, '')}` : '@RajeshPhotography',
            avatar: p.author_avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
            location: p.location_name || 'India',
            time: 'Live PostgreSQL',
            title: p.title,
            caption: p.caption || '',
            image: p.media_urls?.[0] || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
            likes: p.likes_count || 0,
            ecoTag: p.eco_tag || 'Verified Travel Story • +45 Eco Pts'
          }));
          setFeedPostsState((prev) => [...dbPosts, ...prev.filter((item) => !dbPosts.some((d) => d.id === item.id))]);
        }

        if (Array.isArray(tripsData) && tripsData.length) {
          const dbTrips = tripsData.map((t) => ({
            id: t.id,
            status: t.status || 'Draft',
            location: t.destination,
            title: t.title,
            tags: t.preferred_activities?.length ? t.preferred_activities : ['Adventure', 'Nature'],
            dateRange: t.start_date && t.end_date ? `${String(t.start_date).slice(0, 10)} - ${String(t.end_date).slice(0, 10)}` : '13 Jul 2025 - 17 Jul 2025',
            duration: t.duration_label || '3D/2N',
            time: '03:00PM',
            image: t.cover_url || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80'
          }));
          setMyUpcomingTripsListState((prev) => [...dbTrips, ...prev.filter((item) => !dbTrips.some((d) => d.id === item.id))]);
        }

        if (Array.isArray(challengesData) && challengesData.length) {
          const dbCh = challengesData.map((c) => ({
            id: c.id,
            title: c.title,
            cardTitle: c.title,
            squad: c.squad_name || 'Weekend Warriors',
            shield: c.shield_variant || 'green',
            global: Boolean(c.is_global),
            trending: Boolean(c.is_trending),
            points: c.reward_points || 200,
            goalText: c.description || 'Complete eco-verified trail milestones',
            placesVisited: 0,
            placesTotal: c.milestone_target || 5,
            completionPct: 20,
            dateRange: 'Active Now',
            participantsCount: c.participants_count || 1,
            progressPct: 20,
            progressText: `${c.completed_count || 1}/12 People Completed`,
            image: c.cover_url || 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80'
          }));
          setEcoChallengesList((prev) => [...dbCh, ...prev.filter((item) => !dbCh.some((d) => d.id === item.id))]);
        }
      } catch (e) {
        console.warn('Khojo API offline fallback:', e); showToast('API Error: ' + (e?.message || e));
      }
    })();
    return () => { active = false; };
  }, []);

  // Auto-advance Splash Screen after 2.6 seconds
  useEffect(() => {
    if (screen !== 'splash') return;
    const timer = setTimeout(() => {
      setScreen('onboarding');
    }, 2600);
    return () => clearTimeout(timer);
  }, [screen]);

  // Countdown timer on Register Step 2 (Enter OTP)
  useEffect(() => {
    if (screen !== 'register' || regStep !== 2 || regOtpSeconds <= 0) return;
    const interval = setInterval(() => {
      setRegOtpSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [screen, regStep, regOtpSeconds]);

  // Auto-advance Register Step 5 ("Setting up your profile") after 2.2 seconds
  useEffect(() => {
    if (screen !== 'register' || regStep !== 5) return;
    const timer = setTimeout(() => {
      setShowLocationPrompt(true);
      setRegStep(6);
    }, 2200);
    return () => clearTimeout(timer);
  }, [screen, regStep]);

  // Home & 5-Tab Bottom Navigation State
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'discover' | 'match' | 'eco' | 'trips'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSearchCategory, setSelectedSearchCategory] = useState(null); // null | 'TopResult' | 'Trips' | 'Locations' | 'People' | 'Hotels' | 'Squads' | 'Activities' | 'Challenges'
  const [connectedPeopleIds, setConnectedPeopleIds] = useState({});
  const [selectedHotelIds, setSelectedHotelIds] = useState({});
  const [selectedLocationIds, setSelectedLocationIds] = useState({});
  const [joinedChallengeCards, setJoinedChallengeCards] = useState({});
  const [activeStory, setActiveStory] = useState(null);
  const [selectedFeedPost, setSelectedFeedPost] = useState(null);
  const [upcomingIndex, setUpcomingIndex] = useState(0);
  const [likedPosts, setLikedPosts] = useState({ p0: false, p1: false, p2: true });
  const [savedPosts, setSavedPosts] = useState({ p0: false, p1: false, p2: false });
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostCaption, setNewPostCaption] = useState('');
  const [selectedPostCategories, setSelectedPostCategories] = useState([]);
  const [createPostPhotos, setCreatePostPhotos] = useState([
    {
      id: 'cp1',
      url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'cp2',
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'cp3',
      url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'cp4',
      url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=400&q=80'
    }
  ]);

  // Stories Data
  const stories = [
    {
      id: 's1',
      name: 'Amit Verma',
      avatar:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
      photo:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=700&q=80',
      location: 'Kasol, Himachal',
      caption: 'Sunrise chai at 8,500 ft before the Kheerganga ascent!'
    },
    {
      id: 's2',
      name: 'Kavita Pal',
      avatar:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      photo:
        'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=80',
      location: 'Varkala Cliff, Kerala',
      caption: 'Golden hour waves and clean beach drive with our Khojo squad.'
    },
    {
      id: 's3',
      name: 'Neha Singh',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      photo:
        'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=700&q=80',
      location: 'Jaipur, Rajasthan',
      caption: 'Morning heritage walk through the pink alleys.'
    },
    {
      id: 's4',
      name: 'Vikas Arora',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      photo:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=700&q=80',
      location: 'Pangong Tso, Ladakh',
      caption: 'Zero plastic pledge kept across our entire 6-day Leh loop!'
    }
  ];

  // Upcoming Trips Carousel Data
  const upcomingTrips = [
    {
      id: 'ut1',
      title: 'Manali Moments',
      subtitle: '2 Travelers - 3D/2N',
      image:
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'ut2',
      title: 'Spiti Valley Trail',
      subtitle: '4 Travelers - 6D/5N',
      image:
        'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'ut3',
      title: 'Munnar Mist Camp',
      subtitle: '3 Travelers - 4D/3N',
      image:
        'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80'
    }
  ];

  // Home Social Feed Posts State
  const [feedPosts, setFeedPostsState] = useState([
    {
      id: 'p0',
      author: 'Rajesh Kumar',
      handle: '@RajeshPhotography',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      location: 'Chennai, Tamil Nadu',
      time: 'Sept 14, 03:44PM',
      title: 'Chembarambakkam Lake',
      caption:
        'This has become my new favorite place in the world. Amazing mountain views',
      image:
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
      likes: 248,
      ecoTag: 'Zero Plastic Trail • +40 Eco Pts'
    },
    {
      id: 'p1',
      author: 'Nandini Rao',
      handle: '@NandiniTrails',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      location: 'Nandholi Hills, Maharashtra',
      time: 'Sept 14, 03:44PM',
      title: 'Nandholi Hills',
      caption:
        'Caught the post-monsoon mist rolling over the Sahyadri ridge with our weekend trekking squad.',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80',
      likes: 184,
      ecoTag: 'Local Homestay • +35 Eco Pts'
    }
  ]);

  // Smart Travel Matching Candidates
  const smartMatches = [
    {
      id: 'sm1',
      name: 'Aarav Mehta',
      tripTag: 'Spiti Valley • Oct 14–20',
      compatibility: 96,
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'sm2',
      name: 'Kavita Pal',
      tripTag: 'Meghalaya Root Bridges • Nov',
      compatibility: 92,
      avatar:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'sm3',
      name: 'Vikram Singh',
      tripTag: 'Zanskar Winter Trek • Jan',
      compatibility: 89,
      avatar:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'
    }
  ];

  // Feature 2: Collaborative Trip Boards & My Trips State
  const [userVotedDest, setUserVotedDest] = useState('Ladakh');
  const [tripVotes, setTripVotes] = useState({
    Ladakh: 4,
    Meghalaya: 2,
    Gokarna: 1
  });
  const [myTripsYear, setMyTripsYear] = useState('2025');
  const [myUpcomingIndex, setMyUpcomingIndex] = useState(0);
  const [showCreateTripModal, setShowCreateTripModal] = useState(false);
  const [showQuickTripExitModal, setShowQuickTripExitModal] = useState(false);
  const [quickTripMode, setQuickTripMode] = useState('quick'); // 'quick' | 'custom'
  const [customTripStep, setCustomTripStep] = useState(1); // 1..5
  const [ctStartFrom, setCtStartFrom] = useState('');
  const [ctTravelTo, setCtTravelTo] = useState('');
  const [ctStartDate, setCtStartDate] = useState('');
  const [ctEndDate, setCtEndDate] = useState('');
  const [ctGroupStatus, setCtGroupStatus] = useState('Public');
  const [ctGroupSize, setCtGroupSize] = useState(2);
  const [ctGroupAny, setCtGroupAny] = useState(false);
  const [ctTripName, setCtTripName] = useState('');
  const [ctInviteUsername, setCtInviteUsername] = useState('');
  const [ctMembersList, setCtMembersList] = useState([
    {
      id: 'ctm1',
      name: 'Rajesh Kumar',
      handle: '@rajadventures',
      isLeader: true,
      avatar:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'ctm2',
      name: 'Rajesh Kumar',
      handle: '@rajadventures',
      isLeader: false,
      avatar:
        'https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'ctm3',
      name: 'Rajesh Kumar',
      handle: '@rajadventures',
      isLeader: false,
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80'
    }
  ]);
  const [ctConnectedMembers, setCtConnectedMembers] = useState({});
  const [ctBudget, setCtBudget] = useState(50000);
  const [ctBudgetAlloc, setCtBudgetAlloc] = useState({
    Accommodation: 20000,
    Food: 20000,
    Travel: 10000,
    Shopping: 10000,
    Miscellaneous: 10000
  });
  const [ctSelectedThemes, setCtSelectedThemes] = useState([]);
  const [ctJourneyPacing, setCtJourneyPacing] = useState('Slow & Relaxed');
  const [ctBookingSubTab, setCtBookingSubTab] = useState('Accommodation'); // 'Accommodation' | 'Transport' | 'Activities'
  const [ctBookingSearch, setCtBookingSearch] = useState('');
  const [ctSelectedBookings, setCtSelectedBookings] = useState({
    'ind-ab123': true
  });
  const [ctFlightClass, setCtFlightClass] = useState('Business Class');
  const [ctTrainClass, setCtTrainClass] = useState('AC Tier 2');
  const [ctSlideProgress, setCtSlideProgress] = useState(0);

  // Screen 5O: Trip Summary & AI Route Map State ("Trip to Rishikesh")
  const [summaryViewMode, setSummaryViewMode] = useState('list'); // 'list' | 'map'
  const [summaryDayTab, setSummaryDayTab] = useState(0); // 0: 14 Sept, 1: 15 Sept, 2: 16 Sept
  const [summaryDays, setSummaryDays] = useState([
    { dayLabel: 'Sun', mapDayLabel: 'Day 1', dateLabel: '14 Sept' },
    { dayLabel: 'Mon', mapDayLabel: 'Day 2', dateLabel: '15 Sept' },
    { dayLabel: 'Tue', mapDayLabel: 'Day 3', dateLabel: '16 Sept' }
  ]);
  const [summaryTripTitle, setSummaryTripTitle] = useState('Trip to Rishikesh');

  // Screen 5P: Bookings Expenses Summary, Payment Sheet & Trip Created Success State
  const [useTripCredits, setUseTripCredits] = useState(true);
  const [showPaymentOptionsSheet, setShowPaymentOptionsSheet] = useState(false);
  const [createdTripSuccessName, setCreatedTripSuccessName] = useState(
    'Weekend at Rishikesh'
  );

  // Screen 5Q: View Trip ("Unraveling Rishikesh" Detail Screen) State
  const [viewTripSubTab, setViewTripSubTab] = useState('overview'); // 'overview' | 'checklist' | 'map' | 'stays' | 'reviews'
  const [viewTripHeroIdx, setViewTripHeroIdx] = useState(0);
  const [viewTripSpotCategory, setViewTripSpotCategory] = useState('Show All');
  const [viewTripSpotSort, setViewTripSpotSort] = useState('Newest First');
  const [viewTripStayAmenity, setViewTripStayAmenity] = useState(null);
  const [viewTripStaySort, setViewTripStaySort] = useState('Newest First');
  const [viewTripSelectedStays, setViewTripSelectedStays] = useState({});
  const [viewTripReviewSort, setViewTripReviewSort] = useState('Newest First');
  const [viewTripLikedReviews, setViewTripLikedReviews] = useState({});
  const [viewTripConnected, setViewTripConnected] = useState({});
  const [viewTripGroupmates, setViewTripGroupmates] = useState([
    {
      id: 'vtg1',
      name: 'Rajesh Kumar',
      handle: '@rajadventures',
      isLeader: true,
      avatar:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'vtg2',
      name: 'Rajesh Kumar',
      handle: '@rajadventures',
      isLeader: false,
      avatar:
        'https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=500&q=80'
    }
  ]);
  const [viewTripBudget, setViewTripBudget] = useState({
    Total: 50000,
    Accommodation: 20000,
    Food: 20000,
    Travel: 10000
  });
  const [summaryChecklist, setSummaryChecklist] = useState([
    { id: 'sc1', text: 'Try Mexican Sub', checked: true },
    { id: 'sc2', text: 'Try Blueberry Waffles', checked: false },
    { id: 'sc3', text: 'Try Hazelnut Coffee', checked: false }
  ]);
  const [newSummaryCheckText, setNewSummaryCheckText] = useState('');
  const [aiPathOptimized, setAiPathOptimized] = useState(false);
  const [summaryWaypoints, setSummaryWaypoints] = useState([
    {
      id: 'wp-a',
      code: 'A',
      name: 'Airport',
      image:
        'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=300&q=80',
      x: 50,
      y: 26
    },
    {
      id: 'wp-b',
      code: 'B',
      name: 'Rishikesh Guest House',
      image:
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=300&q=80',
      x: 66,
      y: 49
    },
    {
      id: 'wp-c',
      code: 'C',
      name: 'Casa Café',
      image:
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=300&q=80',
      x: 31,
      y: 78
    }
  ]);

  const [qtStartFrom, setQtStartFrom] = useState('');
  const [qtTravelTo, setQtTravelTo] = useState('');
  const [qtStartDate, setQtStartDate] = useState('');
  const [qtEndDate, setQtEndDate] = useState('');
  const [qtGroupStatus, setQtGroupStatus] = useState('Public'); // 'Private' | 'Public'
  const [qtGroupSize, setQtGroupSize] = useState(2);
  const [qtGroupAny, setQtGroupAny] = useState(false);
  const [qtBudget, setQtBudget] = useState(50000);
  const [myUpcomingTripsList, setMyUpcomingTripsListState] = useState([
    {
      id: 'mytrip-up-1',
      status: 'Draft',
      location: 'Manali, Himachal Pradesh',
      title: 'Manali Moments',
      tags: ['Adventure', 'Nature'],
      dateRange: '13 Jul 2025 - 17 Jul 2025',
      duration: '3D/2N',
      time: '03:00PM',
      image:
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'mytrip-up-2',
      status: 'Confirmed',
      location: 'Kaza, Spiti Valley',
      title: 'Spiti Valley Trail',
      tags: ['Adventure', 'Photography'],
      dateRange: '14 Oct 2025 - 20 Oct 2025',
      duration: '6D/5N',
      time: '04:15PM',
      image:
        'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'mytrip-up-3',
      status: 'Draft',
      location: 'Munnar, Kerala',
      title: 'Munnar Mist Camp',
      tags: ['Nature', 'Culture'],
      dateRange: '05 Nov 2025 - 08 Nov 2025',
      duration: '4D/3N',
      time: '11:30AM',
      image:
        'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80'
    }
  ]);

  const myPreviousTripsList = [
    {
      id: 'mytrip-prev-1',
      year: '2025',
      location: 'Chennai, Tamil Nadu',
      title: 'Chennai Campers',
      tags: ['Food', 'Nature'],
      dateRange: '13 Jul 2025 - 17 Jul 2025',
      duration: '3D/2N',
      time: '03:00PM',
      image:
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'mytrip-prev-2',
      year: '2025',
      location: 'Pushkar, Rajasthan',
      title: 'Desert Divers',
      tags: ['Culture', 'Nature'],
      dateRange: '13 Jul 2025 - 17 Jul 2025',
      duration: '3D/2N',
      time: '03:00PM',
      image:
        'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'mytrip-prev-3',
      year: '2024',
      location: 'Rishikesh, Uttarakhand',
      title: 'Ganga Rapids Camp',
      tags: ['Adventure', 'Nature'],
      dateRange: '18 Nov 2024 - 21 Nov 2024',
      duration: '3D/2N',
      time: '05:20PM',
      image:
        'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80'
    }
  ];

  // Feature 4: Verified Local Experiences State
  const [bookedExperiences, setBookedExperiences] = useState({});
  const localExperiences = [
    {
      id: 'exp1',
      title: 'Tirthan Trout & Village Homestay',
      host: 'Hosted by Thakur Family • Kullu',
      price: '₹2,400 / night',
      rating: '4.9 (84 verified)',
      image:
        'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'exp2',
      title: 'Old Jaipur Culinary & Spice Walk',
      host: 'Hosted by Chef Meera • Jaipur',
      price: '₹1,150 / person',
      rating: '4.8 (112 verified)',
      image:
        'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80'
    }
  ];

  // Feature 5 & 6: Travel Wallet, Eco-Challenges & Tiers State
  const [walletBalance, setWalletBalance] = useState(1450);
  const [joinedChallenges, setJoinedChallenges] = useState({ ch1: true, ch2: false });
  const [mainChallengeFilter, setMainChallengeFilter] = useState('Khojo Challenges');
  const [selectedChallengeDetail, setSelectedChallengeDetail] = useState(null);
  const [showChallengeMoreDetails, setShowChallengeMoreDetails] = useState(false);

  // Create Challenge Screen State
  const [newChallengeShield, setNewChallengeShield] = useState('green');
  const [newChallengeName, setNewChallengeName] = useState('');
  const [newChallengeDesc, setNewChallengeDesc] = useState('');
  const [newChallengeMilestone, setNewChallengeMilestone] = useState('');
  const [newChallengePoints, setNewChallengePoints] = useState('');
  const [newChallengeStartDate, setNewChallengeStartDate] = useState('');
  const [newChallengeEndDate, setNewChallengeEndDate] = useState('');
  const [newChallengeTags, setNewChallengeTags] = useState([]);
  const [ecoChallengesList, setEcoChallengesList] = useState([
    {
      id: 'eco-love-explorer',
      title: 'Local Love Explorer',
      cardTitle: 'Local Love\nExplorer',
      squad: 'Weekend Warriors',
      shield: 'red',
      global: true,
      trending: true,
      points: 200,
      goalText: 'Support 5 local businesses while traveling',
      placesVisited: 3,
      placesTotal: 5,
      completionPct: 60,
      dateRange: '15 Jan - 21 Jan',
      participantsCount: 15,
      progressPct: 58,
      progressText: '7/12 People Completed',
      image:
        'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'eco-plastic-free',
      title: 'Plastic-Free Weekend',
      cardTitle: 'Plastic-Free\nWeekend',
      squad: 'Weekend Warriors',
      shield: 'gold',
      global: true,
      trending: true,
      points: 250,
      goalText: 'Complete 3 zero-plastic trail check-ins with your squad',
      placesVisited: 2,
      placesTotal: 3,
      completionPct: 67,
      dateRange: '22 Jan - 28 Jan',
      participantsCount: 19,
      progressPct: 58,
      progressText: '7/12 People Completed',
      image:
        'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'eco-stay-selector',
      title: 'Eco-Stay Selector',
      cardTitle: 'Eco-Stay\nSelector',
      squad: 'Weekend Warriors',
      shield: 'green',
      global: false,
      trending: false,
      points: 300,
      goalText: 'Stay at 2 verified eco-certified homestays on your trip',
      placesVisited: 1,
      placesTotal: 2,
      completionPct: 50,
      dateRange: '01 Feb - 10 Feb',
      participantsCount: 12,
      progressPct: 58,
      progressText: '7/12 People Completed',
      image:
        'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'eco-travel-purpose',
      title: 'Travel With Purpose',
      cardTitle: 'Travel With\nPurpose',
      squad: 'Weekend Warriors',
      shield: 'pink',
      global: false,
      trending: true,
      points: 350,
      goalText: 'Volunteer or contribute to 2 community cleanups while exploring',
      placesVisited: 1,
      placesTotal: 2,
      completionPct: 50,
      dateRange: '12 Feb - 20 Feb',
      participantsCount: 14,
      progressPct: 58,
      progressText: '7/12 People Completed',
      image:
        'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80'
    }
  ]);

  // Screen 6: Profile Screen State (Rajesh Kumar)
  const [profileViewMode, setProfileViewMode] = useState('own'); // 'own' | 'visitor'
  const [isFollowingProfile, setIsFollowingProfile] = useState(true);
  const [profileSubTab, setProfileSubTab] = useState('overview'); // 'overview' | 'grid' | 'featured' | 'bucket'
  const [selectedCityFilter, setSelectedCityFilter] = useState('All');
  const [showBadgesModal, setShowBadgesModal] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  // Screen 6B-6E: Edit Profile, Settings, Account Settings, Change Password, Delete Account & Khojo Coins
  const [editFieldKey, setEditFieldKey] = useState(null); // 'fullName' | 'username' | 'bio' | 'interests' | 'email' | 'location'
  const [editFieldDraft, setEditFieldDraft] = useState('');
  const [newInterestDraft, setNewInterestDraft] = useState('');
  const [appThemeMode, setAppThemeMode] = useState('Light'); // 'Light' | 'Dark'
  const [settingsCredits, setSettingsCredits] = useState(1500);
  const [walletCoinsBalance, setWalletCoinsBalanceState] = useState(12500);
  const [selectedCoinPack, setSelectedCoinPack] = useState(5000);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [currentPasswordInput, setCurrentPasswordInput] = useState('********');
  const [newPasswordInput, setNewPasswordInput] = useState('********');
  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const [deleteAccountPwd, setDeleteAccountPwd] = useState('********');
  const [showDeletePwd, setShowDeletePwd] = useState(false);

  const [profileData, setProfileData] = useState({
    name: 'Rajesh Kumar',
    editFullName: 'Not Added',
    handle: '@RajeshPhotography',
    editUsername: 'Guest_3082',
    gender: 'Male',
    pronouns: 'He/Him',
    ageGender: '28 Male (He/Him)',
    bio: 'Wanderlust runs deep 🌍✈️.\nCurrently navigating life one passport stamp at a time',
    editBio:
      'Always open to new experiences, great stories, and maybe a little spontaneous detouring!',
    pacing: 'Balanced',
    interests: ['Adventure', 'Culture'],
    email: 'Rajesh@Email.Com',
    emailVerified: false,
    phone: '+91 9876543210',
    location: 'Bangalore',
    badgesCount: 48,
    tripsCount: 19,
    squadsCount: 15,
    followersCount: 150,
    challengesCompleted: 41,
    ecoScore: 94,
    tier: 'Green Traveller',
    coverUrl:
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
  });

  const cityHighlights = [
    {
      city: 'New Delhi',
      thumb:
        'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=200&q=80'
    },
    {
      city: 'Mumbai',
      thumb:
        'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=200&q=80'
    },
    {
      city: 'Chennai',
      thumb:
        'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=200&q=80'
    },
    {
      city: 'Amritsar',
      thumb:
        'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=200&q=80'
    }
  ];

  const profileGridPhotos = [
    {
      id: 'gp1',
      city: 'New Delhi',
      caption: 'Chandni Chowk morning bustle',
      url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'gp2',
      city: 'Chennai',
      caption: 'Coastal palms by Marina',
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'gp3',
      city: 'Amritsar',
      caption: 'Golden sunset silhouette on the river',
      url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'gp4',
      city: 'Mumbai',
      caption: 'Pastel hillside homes in Mumbai',
      url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'gp5',
      city: 'Chennai',
      caption: 'Fresh tender coconut break',
      url: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'gp6',
      city: 'Mumbai',
      caption: 'Night lights across the bridge',
      url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'gp7',
      city: 'New Delhi',
      caption: 'Dusk cart silhouette',
      url: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'gp8',
      city: 'Mumbai',
      caption: 'Symmetry looking up',
      url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'gp9',
      city: 'Chennai',
      caption: 'Golden Bay of Bengal horizon',
      url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=500&q=80'
    }
  ];

  // Interactive Bucket List State
  const [bucketList, setBucketListState] = useState([
    { id: 'bl1', text: 'Visit Ladakh', done: true },
    { id: 'bl2', text: 'Try Skydiving', done: false },
    { id: 'bl3', text: 'Go Trekking', done: false }
  ]);
  const [isAddingBucket, setIsAddingBucket] = useState(false);
  const [newBucketText, setNewBucketText] = useState('');

  // Screen 8 & 9: Chats, Requests, Contact Selection, Message Selection & Thread State
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [chatsViewMode, setChatsViewMode] = useState('messages'); // 'messages' | 'requests'
  const [selectedContactIds, setSelectedContactIds] = useState([]);
  const [activeChatId, setActiveChatId] = useState('c1');
  const [chatThreads, setChatThreads] = useState([
    {
      id: 'c1',
      name: 'Rajesh Kumar',
      handle: '@RajeshPhotography',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      ring: false,
      lastMsg: 'Hello there',
      msgType: 'text',
      tick: null,
      time: '03:00PM',
      timeOrange: true,
      pinned: true,
      muted: false,
      unread: '1'
    },
    {
      id: 'c2',
      name: 'Sanjay Patel',
      handle: '@SanjayTrails',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      ring: true,
      lastMsg: 'I think this is a better place',
      msgType: 'photo',
      tick: 'orangeDouble',
      time: '05:00AM',
      timeOrange: false,
      pinned: true,
      muted: false,
      unread: null
    },
    {
      id: 'c3',
      name: 'Amit Verma',
      handle: '@AmitP',
      avatar:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
      ring: true,
      lastMsg: 'Have a look at this',
      msgType: 'text',
      tick: 'graySingle',
      time: 'Yesterday',
      timeOrange: true,
      pinned: false,
      muted: false,
      unread: '51'
    },
    {
      id: 'c4',
      name: 'Neha Singh',
      handle: '@NehaWanders',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      ring: true,
      lastMsg: "Here are Saturday's pictures",
      msgType: 'photoBold',
      tick: null,
      time: '01/01/25',
      timeOrange: false,
      pinned: false,
      muted: false,
      unread: '99+'
    },
    {
      id: 'c5',
      name: 'Kavita Joshi',
      handle: '@KavitaJ',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
      ring: false,
      lastMsg: 'Hello',
      msgType: 'text',
      tick: 'grayDouble',
      time: '01/01/25',
      timeOrange: false,
      pinned: false,
      muted: false,
      unread: null
    },
    {
      id: 'c6',
      name: 'Weekend Warriors',
      handle: '@WeekendWarriorsSquad',
      isSquadLogo: true,
      avatar: '',
      ring: false,
      lastMsg: 'Priya: I this we should go here',
      msgType: 'plane',
      tick: null,
      time: '01/01/25',
      timeOrange: false,
      pinned: false,
      muted: false,
      unread: null
    }
  ]);

  const [chatRequests, setChatRequests] = useState([
    {
      id: 'req1',
      name: 'Rajesh Kumar',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      lastMsg: 'Hello there',
      unreadText: true,
      time: '03:00PM'
    },
    {
      id: 'req2',
      name: 'Rajesh Kumar',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      lastMsg: 'Hello there',
      unreadText: false,
      time: '01/01/25'
    }
  ]);

  const [threadMessages, setThreadMessages] = useState([
    {
      id: 'm1',
      sender: 'me',
      type: 'text',
      text: "trying to shoo them before this one alpaca finally convinced them to move, and they literally just walked off as slow as possible, like they were punishing us for something. I swear, it was the weirdest traffic jam ever.",
      readMore: true,
      time: '03:00PM'
    },
    {
      id: 'm2',
      sender: 'them',
      senderLabel: 'Rajesh',
      senderColor: '#16A34A',
      type: 'text',
      quote:
        "You: Oh, you won't believe the bus trip I had in Peru totally insane. We were halfway through...",
      text: 'Woahhh',
      time: '03:00PM'
    },
    {
      id: 'm3',
      type: 'date',
      label: 'Today'
    },
    {
      id: 'm4',
      sender: 'me',
      type: 'text',
      text: "Let's get lunch. How about some pizza?",
      time: '03:00PM'
    },
    {
      id: 'm5',
      sender: 'them',
      senderLabel: 'Riya',
      senderColor: '#2563EB',
      type: 'text',
      text: "Let's do it! But I'm in a meeting.",
      time: '03:00PM'
    },
    {
      id: 'm6',
      sender: 'them',
      type: 'image',
      imageUrl:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
      duration: '0:32',
      time: '03:00PM'
    },
    {
      id: 'm7',
      sender: 'me',
      type: 'trip',
      location: 'Manali, Himachal Pradesh',
      title: 'Manali Moments',
      tags: ['Adventure', 'Nature'],
      duration: '3D/2N',
      imageUrl:
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80',
      time: '03:00PM'
    },
    {
      id: 'm8',
      sender: 'me',
      type: 'text',
      text: 'When will you be free?',
      time: '03:00PM'
    },
    {
      id: 'm9',
      sender: 'me',
      type: 'text',
      text: "I'm Starving",
      time: '03:00PM'
    }
  ]);

  const [selectedMessageIds, setSelectedMessageIds] = useState([]);
  const [showDeleteMsgModal, setShowDeleteMsgModal] = useState(false);
  const [replyingToMessage, setReplyingToMessage] = useState(null);
  const [newMessageText, setNewMessageText] = useState('');
  const [showThreadMenu, setShowThreadMenu] = useState(false);
  const [expandedLongMsg, setExpandedLongMsg] = useState(false);

  const onboardingSlides = [
    {
      title: 'Share your trips',
      cta: 'Next'
    },
    {
      title: 'Plan your\nPerfect Vacation',
      cta: 'Next'
    },
    {
      title: 'Compete in Fun\nEco-Challenges',
      cta: 'Get Started'
    }
  ];

  const isDarkHeaderScreen =
    screen === 'splash' ||
    screen === 'welcome' ||
    screen === 'register' ||
    screen === 'signin' ||
    screen === 'home' ||
    screen === 'quickTrip' ||
    screen === 'customTrip' ||
    screen === 'tripSummary' ||
    screen === 'tripBookingsCheckout' ||
    screen === 'tripSuccess' ||
    screen === 'viewTrip' ||
    screen === 'createPost' ||
    screen === 'businessProfile' ||
    screen === 'createReview' ||
    screen === 'createSquad' ||
    screen === 'createPoll' ||
    screen === 'createChallenge' ||
    screen === 'challengeDetail' ||
    screen === 'squadProfile' ||
    screen === 'profile' ||
    screen === 'editProfile' ||
    screen === 'profileSettings' ||
    screen === 'accountSettings' ||
    screen === 'khojoCoins' ||
    screen === 'notifications' ||
    screen === 'chats' ||
    screen === 'chatThread' ||
    screen === 'chatInfo';

  return (
    <div className="fixed inset-0 bg-[#F6F6F8] overflow-hidden flex flex-col font-sans select-none">
      {/* Top Interactive Prototype Control Bar (iOS/Android Switcher + Single-Line Scrollable Flow Pills) */}
      <div className="hidden">
        {/* OS Frame Switcher */}
        <div className="flex items-center gap-1 bg-[#F6F6F8] p-1 rounded-xl shrink-0">
          <button
            onClick={() => setDeviceOS('ios')}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
              deviceOS === 'ios'
                ? 'bg-[#3B126E] text-white shadow-sm'
                : 'text-[#555761] hover:text-[#141318]'
            }`}
          >
            <Smartphone className="w-3 h-3" />
            <span>iOS</span>
          </button>
          <button
            onClick={() => setDeviceOS('android')}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
              deviceOS === 'android'
                ? 'bg-[#3B126E] text-white shadow-sm'
                : 'text-[#555761] hover:text-[#141318]'
            }`}
          >
            <Smartphone className="w-3 h-3" />
            <span>Android</span>
          </button>
        </div>

        {/* Quick-Jump Flow Pills (Primary Actions First so Always Visible in Preview) */}
        <div className="flex items-center gap-1 overflow-x-auto py-0.5 scrollbar-none">
          {[
            { id: 'home', label: '5. Home' },
            { id: 'createPost', label: '5b. Create Post' },
            { id: 'profile', label: '6. Profile' },
            { id: 'notifications', label: '7. Notifications' },
            { id: 'chats', label: '8. Chats' },
            { id: 'splash', label: '1. Splash' },
            { id: 'onboarding', label: '2. Onboarding' },
            { id: 'welcome', label: '3. Welcome' },
            { id: 'register', label: '3b. Register' },
            { id: 'signin', label: '4. Sign In' },
            { id: 'businessProfile', label: '5c. Local Business' },
            { id: 'search', label: '5d. Search' },
            { id: 'squads', label: '5e. Squads' },
            { id: 'createSquad', label: '5f. Create Squad' },
            { id: 'weekendWarriors', label: '5g. Weekend Warriors' },
            { id: 'himalayanNomads', label: '5h. Himalayan Nomads' },
            { id: 'challengesTab', label: '5i. Challenges' },
            { id: 'createChallenge', label: '5j. Create Challenge' },
            { id: 'loveExplorer', label: '5k. Love Explorer' },
            { id: 'myTripsTab', label: '5l. My Trips' },
            { id: 'quickTrip', label: '5m. Quick Trip' },
            { id: 'customTrip', label: '5n. Custom Trip' },
            { id: 'tripSummary', label: '5o. Trip Summary' },
            { id: 'tripBookingsCheckout', label: '5p. Bookings & Pay' },
            { id: 'viewTrip', label: '5q. View Trip' },
            { id: 'editProfile', label: '6b. Edit & Settings' },
            { id: 'chatThread', label: '9. Chat Thread' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'onboarding') setOnboardingStep(0);
                if (item.id === 'register') {
                  setRegStep(1);
                  setShowLocationPrompt(true);
                }
                if (item.id === 'search') {
                  setSelectedSearchCategory(null);
                  setActiveTab('discover');
                  setScreen('home');
                  return;
                }
                if (item.id === 'squads') {
                  setActiveTab('match');
                  setScreen('home');
                  return;
                }
                if (item.id === 'weekendWarriors') {
                  setActiveSquadProfileId('weekend-warriors');
                  setSquadDetailTab('overview');
                  setScreen('squadProfile');
                  return;
                }
                if (item.id === 'himalayanNomads') {
                  setActiveSquadProfileId('himalayan-nomads');
                  setSquadDetailTab('overview');
                  setScreen('squadProfile');
                  return;
                }
                if (item.id === 'challengesTab') {
                  setActiveTab('eco');
                  setScreen('home');
                  return;
                }
                if (item.id === 'loveExplorer') {
                  setSelectedChallengeDetail(ecoChallengesList[0]);
                  setShowChallengeMoreDetails(false);
                  setScreen('challengeDetail');
                  return;
                }
                if (item.id === 'myTripsTab') {
                  setActiveTab('trips');
                  setScreen('home');
                  return;
                }
                if (item.id === 'quickTrip') {
                  setQuickTripMode('quick');
                  setShowQuickTripExitModal(false);
                  setScreen('quickTrip');
                  return;
                }
                if (item.id === 'customTrip') {
                  setCustomTripStep(1);
                  setShowQuickTripExitModal(false);
                  setScreen('customTrip');
                  return;
                }
                if (item.id === 'tripSummary') {
                  setSummaryViewMode('list');
                  setSummaryDayTab(0);
                  setScreen('tripSummary');
                  return;
                }
                if (item.id === 'tripBookingsCheckout') {
                  setShowPaymentOptionsSheet(false);
                  setScreen('tripBookingsCheckout');
                  return;
                }
                if (item.id === 'viewTrip') {
                  setViewTripSubTab('overview');
                  setViewTripHeroIdx(0);
                  setScreen('viewTrip');
                  return;
                }
                if (item.id === 'home') {
                  setActiveTab('home');
                }
                if (item.id === 'chats') {
                  setChatsViewMode('messages');
                  setSelectedContactIds([]);
                }
                if (item.id === 'chatThread') {
                  setSelectedMessageIds([]);
                  setShowDeleteMsgModal(false);
                }
                setScreen(item.id);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                (item.id === 'search' && screen === 'home' && activeTab === 'discover') ||
                (item.id === 'squads' && screen === 'home' && activeTab === 'match') ||
                (item.id === 'challengesTab' && screen === 'home' && activeTab === 'eco') ||
                (item.id === 'loveExplorer' && screen === 'challengeDetail') ||
                (item.id === 'myTripsTab' && screen === 'home' && activeTab === 'trips') ||
                (item.id === 'weekendWarriors' &&
                  screen === 'squadProfile' &&
                  activeSquadProfileId === 'weekend-warriors') ||
                (item.id === 'himalayanNomads' &&
                  screen === 'squadProfile' &&
                  activeSquadProfileId === 'himalayan-nomads') ||
                (item.id === 'home' &&
                  screen === 'home' &&
                  activeTab !== 'discover' &&
                  activeTab !== 'match' &&
                  activeTab !== 'eco' &&
                  activeTab !== 'trips') ||
                (item.id !== 'search' &&
                  item.id !== 'squads' &&
                  item.id !== 'challengesTab' &&
                  item.id !== 'loveExplorer' &&
                  item.id !== 'myTripsTab' &&
                  item.id !== 'weekendWarriors' &&
                  item.id !== 'himalayanNomads' &&
                  item.id !== 'home' &&
                  screen === item.id)
                  ? 'bg-[#F58220] text-white shadow-sm'
                  : 'bg-[#F6F6F8] text-[#555761] hover:bg-orange-50 hover:text-[#EA5B0C]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Realistic Mobile Device Frame (Viewport-Aware Height so Top & Bottom Controls Always Fit) */}
      <div className="w-full h-full flex flex-col">
        <div
          className={`relative w-full h-full bg-[#F6F6F8] flex flex-col ${
            deviceOS === 'ios' ? 'rounded-none' : 'rounded-none'
          }`}
        >
          {/* Hardware Side Buttons */}
          <div className="absolute -left-[3px] top-28 w-[3px] h-8 bg-[#2A2833] rounded-l" />
          <div className="absolute -left-[3px] top-40 w-[3px] h-14 bg-[#2A2833] rounded-l" />
          <div className="absolute -left-[3px] top-56 w-[3px] h-14 bg-[#2A2833] rounded-l" />
          <div className="absolute -right-[3px] top-44 w-[3px] h-20 bg-[#2A2833] rounded-r" />

          {/* Inner Screen Viewport */}
          <div
            className={`relative w-full h-full bg-[#F6F6F8] overflow-hidden flex flex-col ${
              deviceOS === 'ios' ? 'rounded-none' : 'rounded-none'
            }`}
          >
            {/* OS Top Status Bar & Camera Cutout */}
            <div
              className={`relative z-40 h-7 shrink-0 opacity-0 pointer-events-none overflow-hidden flex items-center justify-between px-6 ${
                isDarkHeaderScreen ? 'text-white' : 'text-[#18171C]'
              }`}
            >
              <span>9:41</span>

              {/* Dynamic Island (iOS) or Punch-Hole Camera (Android) */}
              {deviceOS === 'ios' ? (
                <div className="w-24 h-6 bg-black rounded-full flex items-center justify-end pr-2 shadow-inner">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#161B33] border border-[#283159]" />
                </div>
              ) : (
                <div className="w-3.5 h-3.5 bg-black rounded-full border border-neutral-700" />
              )}

              {/* Signal, Wi-Fi & Battery Indicators */}
              <div className="flex items-center gap-1.5">
                <div className="flex items-end gap-[1.5px] h-2.5">
                  <span className="w-[2px] h-1 bg-current rounded-full" />
                  <span className="w-[2px] h-1.5 bg-current rounded-full" />
                  <span className="w-[2px] h-2 bg-current rounded-full" />
                  <span className="w-[2px] h-2.5 bg-current rounded-full" />
                </div>
                <div className="w-5 h-2.5 rounded-[3px] border border-current p-[1px] flex items-center">
                  <div className="w-full h-full bg-current rounded-[1px]" />
                </div>
              </div>
            </div>

            {/* Floating Toast Feedback Pill */}
            {toastMsg && (
              <div className="absolute top-12 left-1/2 -translate-x-1/2 z-50 px-3.5 py-1.5 rounded-full bg-[#141318]/90 text-white text-[11px] font-semibold shadow-lg whitespace-nowrap">
                {toastMsg}
              </div>
            )}

            {/* ============================================================
                SCREEN 1: SPLASH SCREEN
            ============================================================ */}
            {screen === 'splash' && (
              <div
                onClick={() => setScreen('onboarding')}
                className="relative flex-1 flex flex-col items-center justify-center px-6 text-center text-white cursor-pointer -mt-10 overflow-hidden"
              >
                <img
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"
                  alt="Khojo Mountain Lake"
                  className="absolute inset-0 w-full h-full object-cover scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/55 via-slate-900/45 to-black/80" />

                <div className="relative z-10 flex flex-col items-center -mt-12">
                  <KhojoLogoMark className="w-16 h-16 mb-2.5" />
                  <span className="text-[22px] font-extrabold tracking-tight text-white">
                    Khojo
                  </span>
                  <h1 className="mt-8 text-[24px] font-bold leading-[1.24] tracking-tight text-white max-w-[290px]">
                    Where every trip becomes a social story
                  </h1>
                </div>

                <span className="absolute bottom-8 z-10 text-[11px] text-white/70">
                  Tap anywhere to continue
                </span>
              </div>
            )}

            {/* ============================================================
                SCREEN 2: 3-STEP ONBOARDING CAROUSEL
            ============================================================ */}
            {screen === 'onboarding' && (
              <div className="flex-1 flex flex-col justify-between bg-[#F6F6F8] px-6 pt-3 pb-7">
                {/* Decorative Top-Left Orange Arc on Slide 2 */}
                {onboardingStep === 1 && (
                  <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full border-[6px] border-[#F27D24] pointer-events-none" />
                )}
                {/* Decorative Bottom-Left Orange Arc on Slide 3 */}
                {onboardingStep === 2 && (
                  <div className="absolute bottom-28 -left-9 w-20 h-20 rounded-full border-[6px] border-[#F27D24] pointer-events-none" />
                )}

                <div className="flex-1 flex items-center justify-center">
                  <OnboardingIllustration step={onboardingStep} />
                </div>

                <div className="flex flex-col items-center text-center">
                  {/* Pagination Dots */}
                  <div className="flex items-center gap-2 mb-5">
                    {[0, 1, 2].map((dotIdx) => (
                      <button
                        key={dotIdx}
                        onClick={() => setOnboardingStep(dotIdx)}
                        aria-label={`Slide ${dotIdx + 1}`}
                        className={`h-2.5 rounded-full transition-all ${
                          onboardingStep === dotIdx
                            ? 'w-2.5 bg-[#F27D24]'
                            : 'w-2.5 bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Slide Title */}
                  <h2 className="text-[24px] font-extrabold text-[#141318] leading-tight whitespace-pre-line mb-6">
                    {onboardingSlides[onboardingStep].title}
                  </h2>

                  {/* Primary Saffron Gradient CTA */}
                  <button
                    onClick={() => {
                      if (onboardingStep < 2) {
                        setOnboardingStep(onboardingStep + 1);
                      } else {
                        setScreen('welcome');
                      }
                    }}
                    style={{
                      background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                    }}
                    className="w-full py-3.5 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                  >
                    {onboardingSlides[onboardingStep].cta}
                  </button>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 3: AUTH WELCOME BOTTOM SHEET
            ============================================================ */}
            {screen === 'welcome' && (
              <div className="relative flex-1 flex flex-col justify-between -mt-10 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"
                  alt="Scenic Fjord"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/45 via-transparent to-black/75" />

                {/* Top Brand Mark */}
                <div className="relative z-10 flex flex-col items-center pt-16">
                  <KhojoLogoMark className="w-16 h-16 mb-2" />
                  <span className="text-[22px] font-extrabold text-white tracking-tight">
                    Khojo
                  </span>
                </div>

                {/* Bottom Tagline + White Auth Sheet */}
                <div className="relative z-10 flex flex-col">
                  <h1 className="px-6 mb-5 text-center text-[23px] font-bold text-white leading-snug drop-shadow">
                    Where every trip becomes a social story
                  </h1>

                  <div className="bg-white rounded-t-[28px] px-6 pt-6 pb-6 shadow-2xl">
                    <button
                      onClick={() => {
                        setIsRegisterMode(false);
                        setOtpMode(false);
                        setScreen('signin');
                      }}
                      style={{
                        background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                      }}
                      className="w-full py-3.5 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                    >
                      Sign In
                    </button>

                    <p className="text-center text-[12.5px] font-medium text-[#141318] mt-3.5 pb-4 border-b border-gray-200">
                      Don&apos;t have an account?{' '}
                      <button
                        onClick={() => {
                          setRegStep(1);
                          setScreen('register');
                        }}
                        className="font-bold text-[#EA5B0C] hover:underline"
                      >
                        Register
                      </button>
                    </p>

                    <p className="text-center text-[12px] text-[#6E717A] mt-3.5 mb-3">
                      Sign In using
                    </p>

                    <div className="flex items-center justify-center gap-5 mb-4">
                      <button
                        onClick={() => setScreen('home')}
                        aria-label="Sign in with Facebook"
                        className="w-11 h-11 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center hover:bg-gray-50"
                      >
                        <FacebookLogo />
                      </button>
                      <button
                        onClick={() => setScreen('home')}
                        aria-label="Sign in with Google"
                        className="w-11 h-11 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center hover:bg-gray-50"
                      >
                        <GoogleLogo />
                      </button>
                    </div>

                    <p className="text-center text-[9.5px] text-gray-400">
                      By Creating an Account you agree to the{' '}
                      <span className="underline">Terms &amp; Conditions</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 3B: 9-STEP REGISTER ACCOUNT & PROFILE SETUP FLOW
            ============================================================ */}
            {screen === 'register' && (
              <div className="relative flex-1 flex flex-col -mt-10 overflow-hidden">
                {/* STEPS 1 & 2: Mountain/Water Fjord Backdrop + Floating White Card */}
                {(regStep === 1 || regStep === 2) && (
                  <div className="relative flex-1 flex flex-col items-center justify-center px-4 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"
                      alt="Scenic Fjord"
                      className="absolute inset-0 w-full h-full object-cover scale-105"
                    />
                    <div className="absolute inset-0 bg-black/45" />

                    {/* STEP 1: Lets Get Started (+91 Mobile Number) */}
                    {regStep === 1 && (
                      <div className="relative z-10 w-full bg-white rounded-none px-5 pt-7 pb-6 shadow-2xl">
                        <h2 className="text-[19px] font-extrabold text-[#141318] mb-5">
                          Lets Get Started
                        </h2>

                        <div className="flex items-center border border-gray-200 rounded-xl px-3 h-12 focus-within:border-[#F58220]">
                          <select
                            value={regCountryCode}
                            onChange={(e) => setRegCountryCode(e.target.value)}
                            aria-label="Country code"
                            className="bg-transparent text-[13.5px] font-medium text-[#141318] pr-2 focus:outline-none cursor-pointer"
                          >
                            <option value="+91">+91</option>
                            <option value="+1">+1</option>
                            <option value="+44">+44</option>
                            <option value="+971">+971</option>
                          </select>
                          <div className="h-6 w-[1px] bg-gray-200 mx-2.5" />
                          <input
                            type="tel"
                            maxLength={10}
                            value={regPhone}
                            onChange={(e) =>
                              setRegPhone(e.target.value.replace(/[^0-9]/g, ''))
                            }
                            placeholder="Enter mobile number"
                            className="flex-1 bg-transparent text-[13.5px] text-[#141318] placeholder-gray-400 focus:outline-none"
                          />
                        </div>

                        <div className="mt-24 flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setScreen('welcome')}
                            aria-label="Back to Welcome"
                            className="w-11 h-11 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-[#141318] shrink-0"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setRegOtpSeconds(167);
                              setRegStep(2);
                            }}
                            style={{
                              background:
                                'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                            }}
                            className="flex-1 h-11 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                          >
                            Verify
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: Enter OTP (4 Boxes + 02:47 Countdown Timer) */}
                    {regStep === 2 && (
                      <div className="relative z-10 w-full bg-white rounded-none px-5 pt-7 pb-6 shadow-2xl">
                        <h2 className="text-[19px] font-extrabold text-[#141318]">
                          Enter OTP
                        </h2>
                        <p className="text-[12px] text-[#6E717A] mt-1">
                          OTP sent to{' '}
                          <span className="font-semibold text-[#141318]">
                            {regCountryCode}{' '}
                            {regPhone.length >= 4
                              ? `${regPhone.slice(0, 2)}******${regPhone.slice(-2)}`
                              : '98******10'}
                          </span>
                        </p>

                        {/* 4 OTP Digit Inputs + Countdown Timer Box */}
                        <div className="flex items-center justify-between gap-2 mt-6 mb-16">
                          <div className="flex items-center gap-2">
                            {regOtpDigits.map((digit, idx) => (
                              <input
                                key={idx}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onFocus={(e) => e.target.select()}
                                onChange={(e) => {
                                  const val = e.target.value.replace(/[^0-9]/g, '');
                                  const next = [...regOtpDigits];
                                  next[idx] = val || '0';
                                  setRegOtpDigits(next);
                                }}
                                className="w-11 h-11 rounded-xl border border-gray-200 text-center text-[15px] font-semibold text-[#141318] focus:outline-none focus:border-[#F58220]"
                              />
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setRegOtpSeconds(167);
                              showToast('OTP resent to your mobile!');
                            }}
                            className="h-11 px-3 rounded-xl border border-gray-200 flex items-center gap-2 text-[12px] font-medium text-[#6E717A] hover:border-[#F58220] shrink-0"
                          >
                            <span>
                              {String(Math.floor(regOtpSeconds / 60)).padStart(2, '0')}:
                              {String(regOtpSeconds % 60).padStart(2, '0')}
                            </span>
                            <RotateCw className="w-3.5 h-3.5 text-[#141318]" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setRegStep(1)}
                            aria-label="Back to Mobile Number"
                            className="w-11 h-11 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-[#141318] shrink-0"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setRegStep(3)}
                            style={{
                              background:
                                'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                            }}
                            className="flex-1 h-11 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                          >
                            Verify
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* STEPS 3 & 4: Warm Sunset Blurred Backdrop + Floating White Card */}
                {(regStep === 3 || regStep === 4) && (
                  <div className="relative flex-1 flex flex-col items-center justify-center px-4 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=900&q=80"
                      alt="Sunset Horizon"
                      className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105"
                    />
                    <div className="absolute inset-0 bg-black/35" />

                    {/* STEP 3: Full Name, Username & Email Address */}
                    {regStep === 3 && (
                      <div className="relative z-10 w-full bg-white rounded-none px-5 pt-6 pb-6 shadow-2xl space-y-3.5">
                        <div>
                          <label className="block text-[14px] font-bold text-[#141318] mb-1.5">
                            Full Name
                          </label>
                          <input
                            type="text"
                            value={regFullName}
                            onChange={(e) => setRegFullName(e.target.value)}
                            placeholder="Mr Example"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-[13px] text-[#141318] placeholder-gray-400 focus:outline-none focus:border-[#F58220]"
                          />
                        </div>

                        <div>
                          <label className="block text-[14px] font-bold text-[#141318] mb-1.5">
                            Username
                          </label>
                          <input
                            type="text"
                            value={regUsername}
                            onChange={(e) => setRegUsername(e.target.value)}
                            placeholder="Example123"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-[13px] text-[#141318] placeholder-gray-400 focus:outline-none focus:border-[#F58220]"
                          />
                        </div>

                        <div>
                          <label className="block text-[14px] font-bold text-[#141318] mb-1.5">
                            Email Address
                          </label>
                          <input
                            type="email"
                            value={regEmail}
                            onChange={(e) => setRegEmail(e.target.value)}
                            placeholder="example@email.com"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-[13px] text-[#141318] placeholder-gray-400 focus:outline-none focus:border-[#F58220]"
                          />
                        </div>

                        <div className="pt-2 flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setRegStep(2)}
                            aria-label="Back to OTP"
                            className="w-11 h-11 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-[#141318] shrink-0"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setRegStep(4)}
                            style={{
                              background:
                                'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                            }}
                            className="flex-1 h-11 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                          >
                            Continue
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 4: Enter Password + Live Validation Checklist + Terms */}
                    {regStep === 4 && (
                      <div className="relative z-10 w-full bg-white rounded-none px-5 pt-7 pb-6 shadow-2xl">
                        <h2 className="text-[19px] font-extrabold text-[#141318] mb-4">
                          Enter Password
                        </h2>

                        <div className="relative">
                          <input
                            type={showRegPassword ? 'text' : 'password'}
                            value={regPassword}
                            onChange={(e) => setRegPassword(e.target.value)}
                            placeholder="••••••"
                            className="w-full px-4 py-3 pr-11 rounded-xl border border-gray-200 text-[13.5px] text-[#141318] placeholder-gray-400 focus:outline-none focus:border-[#F58220]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowRegPassword(!showRegPassword)}
                            aria-label="Toggle password visibility"
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                          >
                            {showRegPassword ? (
                              <Eye className="w-4 h-4" />
                            ) : (
                              <EyeOff className="w-4 h-4" />
                            )}
                          </button>
                        </div>

                        {/* Password Strength Rules */}
                        {(() => {
                          const has8Chars = regPassword.length >= 8;
                          const hasSymbol = /[^A-Za-z0-9]/.test(regPassword);
                          const hasNumber = /[0-9]/.test(regPassword);
                          return (
                            <div className="mt-3 space-y-1.5 text-[11.5px]">
                              <div className="flex items-center gap-2">
                                {has8Chars ? (
                                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                                  </span>
                                ) : (
                                  <span className="w-3.5 h-3.5 rounded-full border border-gray-300" />
                                )}
                                <span
                                  className={
                                    has8Chars
                                      ? 'text-emerald-600 font-medium'
                                      : 'text-[#6E717A]'
                                  }
                                >
                                  8 Characters
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                {hasSymbol ? (
                                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                                  </span>
                                ) : (
                                  <span className="w-3.5 h-3.5 rounded-full border border-gray-300" />
                                )}
                                <span
                                  className={
                                    hasSymbol
                                      ? 'text-emerald-600 font-medium'
                                      : 'text-[#6E717A]'
                                  }
                                >
                                  Use one symbol
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                {hasNumber ? (
                                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                                  </span>
                                ) : (
                                  <span className="w-3.5 h-3.5 rounded-full border border-gray-300" />
                                )}
                                <span
                                  className={
                                    hasNumber
                                      ? 'text-emerald-600 font-medium'
                                      : 'text-[#6E717A]'
                                  }
                                >
                                  Use one number
                                </span>
                              </div>
                            </div>
                          );
                        })()}

                        {/* Terms & Conditions Checkbox */}
                        <button
                          type="button"
                          onClick={() => setRegAgreedTerms(!regAgreedTerms)}
                          className="mt-6 mb-5 flex items-center gap-2.5 text-left"
                        >
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                              regAgreedTerms
                                ? 'bg-[#EA5B0C] text-white'
                                : 'border border-gray-300 bg-white'
                            }`}
                          >
                            {regAgreedTerms && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                          <span className="text-[11.5px] text-[#6E717A]">
                            I agree to the{' '}
                            <span className="underline text-[#555761]">
                              Terms &amp; Conditions
                            </span>
                          </span>
                        </button>

                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setRegStep(3)}
                            aria-label="Back to Account Info"
                            className="w-11 h-11 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-[#141318] shrink-0"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setRegStep(5)}
                            style={{
                              background:
                                'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                            }}
                            className="flex-1 h-11 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                          >
                            Create Account
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 5: "Welcome to Khojo / Setting up your profile" Splash Loader */}
                {regStep === 5 && (
                  <div
                    onClick={() => {
                      setShowLocationPrompt(true);
                      setRegStep(6);
                    }}
                    className="relative flex-1 flex flex-col items-center justify-center px-6 text-center text-white cursor-pointer overflow-hidden"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"
                      alt="Mountain Highway"
                      className="absolute inset-0 w-full h-full object-cover scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-black/55 to-black/85" />

                    <div className="relative z-10 flex flex-col items-center">
                      <span className="text-[16px] font-semibold text-white mb-2">
                        Welcome to
                      </span>
                      <KhojoWordmarkLogo className="h-14" />

                      <p className="mt-24 text-[14px] font-medium text-white/95">
                        Setting up your profile
                      </p>
                      <div className="mt-4 w-7 h-7 rounded-full border-2 border-white/25 border-t-white animate-spin" />
                    </div>
                  </div>
                )}

                {/* STEP 6: Location Permission Modal + Location & About You */}
                {regStep === 6 && (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden">
                    {/* Royal Purple Wordmark Header */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                      }}
                      className="relative pt-14 pb-8 px-4 flex flex-col items-center justify-center overflow-hidden shrink-0"
                    >
                      <svg
                        className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
                        viewBox="0 0 380 180"
                        fill="none"
                      >
                        <circle cx="32" cy="130" r="46" stroke="#FFFFFF" strokeWidth="2" />
                        <line
                          x1="64"
                          y1="162"
                          x2="92"
                          y2="190"
                          stroke="#FFFFFF"
                          strokeWidth="4"
                        />
                        <circle cx="330" cy="24" r="56" stroke="#FFFFFF" strokeWidth="2" />
                      </svg>
                      <KhojoWordmarkLogo className="h-14 relative z-10" />
                    </div>

                    {/* Location & Demographics Form */}
                    <div className="flex-1 flex flex-col justify-between px-5 pt-6 pb-6">
                      <div className="space-y-6">
                        <div>
                          <label className="block text-[15px] font-extrabold text-[#141318] mb-2.5">
                            Location
                          </label>
                          <div className="relative flex items-center border border-gray-200 rounded-xl px-3.5 h-12 bg-white">
                            <Crosshair className="w-4 h-4 text-[#6E717A] mr-2.5 shrink-0" />
                            <select
                              value={regLocation}
                              onChange={(e) => setRegLocation(e.target.value)}
                              className="w-full bg-transparent text-[13px] text-[#555761] focus:outline-none cursor-pointer"
                            >
                              <option value="Bangalore [Auto Detected]">
                                Bangalore [Auto Detected]
                              </option>
                              <option value="Jaipur, Rajasthan">Jaipur, Rajasthan</option>
                              <option value="Mumbai, Maharashtra">Mumbai, Maharashtra</option>
                              <option value="New Delhi, NCR">New Delhi, NCR</option>
                              <option value="Pune, Maharashtra">Pune, Maharashtra</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[15px] font-extrabold text-[#141318] mb-2.5">
                            About you
                          </label>
                          <div className="space-y-2.5">
                            <select
                              value={regAge}
                              onChange={(e) => setRegAge(e.target.value)}
                              className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-white text-[13px] text-[#6E717A] focus:outline-none focus:border-[#F58220]"
                            >
                              <option value="">Age</option>
                              <option value="18 - 22">18 - 22</option>
                              <option value="23 - 27">23 - 27</option>
                              <option value="28 - 32">28 - 32</option>
                              <option value="33 - 40">33 - 40</option>
                            </select>

                            <select
                              value={regGender}
                              onChange={(e) => setRegGender(e.target.value)}
                              className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-white text-[13px] text-[#6E717A] focus:outline-none focus:border-[#F58220]"
                            >
                              <option value="">Gender</option>
                              <option value="Male">Male</option>
                              <option value="Female">Female</option>
                              <option value="Non-Binary">Non-Binary</option>
                              <option value="Prefer not to say">Prefer not to say</option>
                            </select>

                            <select
                              value={regPronouns}
                              onChange={(e) => setRegPronouns(e.target.value)}
                              className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-white text-[13px] text-[#6E717A] focus:outline-none focus:border-[#F58220]"
                            >
                              <option value="">Pronouns</option>
                              <option value="He/Him">He/Him</option>
                              <option value="She/Her">She/Her</option>
                              <option value="They/Them">They/Them</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-center text-[10.5px] text-gray-400 mb-3">
                          This information is not shared on your profile
                        </p>
                        <button
                          type="button"
                          onClick={() => setRegStep(7)}
                          style={{
                            background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                          }}
                          className="w-full py-3 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                        >
                          Next
                        </button>
                      </div>
                    </div>

                    {/* Allow Location Access? Modal Overlay */}
                    {showLocationPrompt && (
                      <div className="absolute inset-0 z-40 bg-black/50 backdrop-blur-[1px] flex items-center justify-center px-4">
                        <div className="w-full bg-white rounded-2xl px-5 py-6 shadow-2xl text-center">
                          <div className="flex justify-center mb-2.5">
                            <Crosshair className="w-7 h-7 text-[#F27D24]" />
                          </div>
                          <h3 className="text-[16px] font-extrabold text-[#141318] mb-2">
                            Allow Location Access?
                          </h3>
                          <p className="text-[11px] text-[#555761] leading-relaxed mb-5">
                            Turning on location services allows us to show you relevant
                            suggestions. This information is not shown in your profile, nor
                            will it be shared with anyone.
                          </p>
                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              type="button"
                              onClick={() => setShowLocationPrompt(false)}
                              className="py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[13px] font-semibold text-[#6E717A]"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRegLocation('Bangalore [Auto Detected]');
                                setShowLocationPrompt(false);
                                showToast('Location detected: Bangalore');
                              }}
                              style={{
                                background:
                                  'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                              }}
                              className="py-2.5 rounded-xl text-white text-[13px] font-bold shadow-sm"
                            >
                              Allow
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 7: What is Your Perfect Trip Like? + Select your Interests */}
                {regStep === 7 && (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden">
                    {/* Royal Purple Wordmark Header */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                      }}
                      className="relative pt-14 pb-7 px-4 flex flex-col items-center justify-center overflow-hidden shrink-0"
                    >
                      <svg
                        className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
                        viewBox="0 0 380 170"
                        fill="none"
                      >
                        <circle cx="28" cy="126" r="46" stroke="#FFFFFF" strokeWidth="2" />
                        <line
                          x1="60"
                          y1="158"
                          x2="88"
                          y2="186"
                          stroke="#FFFFFF"
                          strokeWidth="4"
                        />
                      </svg>
                      <KhojoWordmarkLogo className="h-14 relative z-10" />
                    </div>

                    {/* Pace & Interests Content */}
                    <div className="flex-1 flex flex-col justify-between px-4 pt-5 pb-6 overflow-y-auto scrollbar-none">
                      <div>
                        <h2 className="text-[16.5px] font-extrabold text-[#141318] text-center">
                          What is Your Perfect Trip Like?
                        </h2>
                        <p className="text-[11px] text-[#555761] text-center max-w-[265px] mx-auto mt-1.5 leading-snug">
                          {regTripPace === 'Slow Paced'
                            ? 'Filled with leisurely strolls and relaxed breaks. Perfect for people looking to escape a busy life'
                            : regTripPace === 'Balanced'
                            ? 'A thoughtful mix of iconic sights, local cafes, and unhurried downtime.'
                            : 'Sunrise treks, back-to-back adventures, and maximum exploration every day.'}
                        </p>

                        {/* 3 Colored Trip Pace Cards */}
                        <div className="grid grid-cols-3 gap-2.5 mt-4 mb-5">
                          {[
                            {
                              id: 'Slow Paced',
                              label: 'Slow\nPaced',
                              letter: 'S',
                              bg: '#67D968'
                            },
                            {
                              id: 'Balanced',
                              label: 'Balan\nced',
                              letter: 'B',
                              bg: '#B97A3D'
                            },
                            {
                              id: 'Action Packed',
                              label: 'Action\nPacked',
                              letter: 'A',
                              bg: '#D678C3'
                            }
                          ].map((pace) => {
                            const selected = regTripPace === pace.id;
                            return (
                              <button
                                key={pace.id}
                                type="button"
                                onClick={() => setRegTripPace(pace.id)}
                                style={{ backgroundColor: pace.bg }}
                                className={`relative h-24 rounded-2xl flex items-center justify-center text-white overflow-hidden transition-all ${
                                  selected
                                    ? 'ring-[3px] ring-[#7C3AED] scale-[1.02] shadow-md'
                                    : 'opacity-90 hover:opacity-100'
                                }`}
                              >
                                <span className="absolute text-[88px] font-black text-black/10 select-none leading-none">
                                  {pace.letter}
                                </span>
                                <span className="relative z-10 text-[15px] font-extrabold leading-tight whitespace-pre-line text-center drop-shadow-sm">
                                  {pace.label}
                                </span>
                                {selected && (
                                  <span className="absolute bottom-1.5 right-1.5 w-4 h-4 rounded-full bg-[#7C3AED] text-white flex items-center justify-center">
                                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Select your Interests */}
                        <h3 className="text-[16.5px] font-extrabold text-[#141318] text-center">
                          Select your Interests
                        </h3>
                        <p className="text-[11px] text-[#6E717A] text-center mt-0.5 mb-3">
                          Select at Least 3 Categories
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-2">
                          {[
                            'Culture',
                            'Adventure',
                            'Food',
                            'Nature',
                            'Photography',
                            'Shopping',
                            'History',
                            'Wildlife',
                            'Trekking',
                            'Beaches',
                            'Camping',
                            'Festivals',
                            'Wellness'
                          ].map((tag) => {
                            const active = regInterests.includes(tag);
                            return (
                              <button
                                key={tag}
                                type="button"
                                onClick={() =>
                                  setRegInterests((prev) =>
                                    prev.includes(tag)
                                      ? prev.filter((t) => t !== tag)
                                      : [...prev, tag]
                                  )
                                }
                                className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium transition-colors ${
                                  active
                                    ? 'bg-[#FBC490] text-[#141318] font-semibold'
                                    : 'bg-white border border-gray-200 text-[#555761] hover:border-[#F58220]'
                                }`}
                              >
                                {tag}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setFriendDeckIndex(0);
                          setRegStep(8);
                        }}
                        style={{
                          background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                        }}
                        className="w-full py-3 mt-4 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                      >
                        Save Preferences
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 8: Add Friends (Royal Purple Swipe Card Deck) */}
                {regStep === 8 &&
                  (() => {
                    const currentCandidate =
                      friendCandidates[friendDeckIndex % friendCandidates.length];
                    const isAdded = !!addedFriendIds[currentCandidate.id];
                    return (
                      <div
                        style={{
                          background: 'linear-gradient(155deg, #4B1D8C 0%, #260B4D 100%)'
                        }}
                        className="relative flex-1 flex flex-col justify-between pt-12 pb-6 px-5 text-white overflow-hidden"
                      >
                        {/* Translucent Magnifying Glass Watermarks */}
                        <svg
                          className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
                          viewBox="0 0 380 760"
                          fill="none"
                        >
                          <circle cx="42" cy="240" r="56" stroke="#FFFFFF" strokeWidth="2.5" />
                          <circle cx="340" cy="430" r="64" stroke="#FFFFFF" strokeWidth="2.5" />
                        </svg>

                        {/* Top Logo + Divider + Skip */}
                        <div className="relative z-10">
                          <div className="flex justify-center pb-3 border-b border-white/15">
                            <KhojoWordmarkLogo className="h-11" />
                          </div>
                          <div className="flex justify-end mt-2.5">
                            <button
                              type="button"
                              onClick={() => setRegStep(9)}
                              className="flex items-center gap-1 text-[12px] font-semibold text-white/90 hover:text-white"
                            >
                              <span>Skip</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <h2 className="text-center text-[17px] font-bold tracking-tight mt-1">
                            Add Friends
                          </h2>
                        </div>

                        {/* Stacked White Traveler Card */}
                        <div className="relative z-10 my-auto pt-2">
                          {/* Back Card Peek */}
                          <div className="mx-5 h-3 bg-white/45 rounded-t-2xl -mb-1.5" />

                          <div className="bg-white rounded-[24px] p-3 text-[#141318] shadow-2xl">
                            <div className="relative h-56 rounded-2xl overflow-hidden">
                              <img
                                src={currentCandidate.photo}
                                alt={currentCandidate.name}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                                <div className="text-[11px] text-white/85">
                                  {currentCandidate.handle}
                                </div>
                                <div className="flex items-baseline gap-1.5">
                                  <span className="text-[19px] font-extrabold leading-tight">
                                    {currentCandidate.name}
                                  </span>
                                  <span className="text-[11px] text-white/85">
                                    {currentCandidate.pronouns}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Interest Pills */}
                            <div className="flex items-center gap-1.5 mt-3">
                              {currentCandidate.tags.map((t) => (
                                <span
                                  key={t}
                                  className="px-3 py-1 rounded-full border border-gray-200 text-[11px] font-medium text-[#3B3C42]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>

                            {/* 4-Column Stats */}
                            <div className="grid grid-cols-4 text-center pt-3 pb-1">
                              <div>
                                <div className="text-[14px] font-extrabold text-[#141318]">
                                  {currentCandidate.badges}
                                </div>
                                <div className="text-[10px] text-[#6E717A]">Badges</div>
                              </div>
                              <div>
                                <div className="text-[14px] font-extrabold text-[#141318]">
                                  {currentCandidate.trips}
                                </div>
                                <div className="text-[10px] text-[#6E717A]">Trips</div>
                              </div>
                              <div>
                                <div className="text-[14px] font-extrabold text-[#141318]">
                                  {currentCandidate.squads}
                                </div>
                                <div className="text-[10px] text-[#6E717A]">Squads</div>
                              </div>
                              <div>
                                <div className="text-[14px] font-extrabold text-[#141318]">
                                  {currentCandidate.followers}
                                </div>
                                <div className="text-[10px] text-[#6E717A]">Followers</div>
                              </div>
                            </div>
                          </div>

                          {/* Swipe Controls: <- Skip Profile | Add Friend -> */}
                          <div className="flex items-center justify-between px-1 mt-4 text-[13px] font-bold">
                            <button
                              type="button"
                              onClick={() => setFriendDeckIndex((i) => i + 1)}
                              className="flex items-center gap-1.5 text-white/95 hover:text-white"
                            >
                              <span>←</span>
                              <span>Skip Profile</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setAddedFriendIds((prev) => ({
                                  ...prev,
                                  [currentCandidate.id]: true
                                }));
                                showToast(`Added ${currentCandidate.name}!`);
                                setFriendDeckIndex((i) => i + 1);
                              }}
                              className="flex items-center gap-1.5 text-white hover:text-[#FBBF24]"
                            >
                              <span>{isAdded ? 'Added ✓' : 'Add Friend'}</span>
                              <span>→</span>
                            </button>
                          </div>
                        </div>

                        {/* Bottom Next Button */}
                        <button
                          type="button"
                          onClick={() => setRegStep(9)}
                          style={{
                            background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                          }}
                          className="relative z-10 w-full py-3 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                        >
                          Next
                        </button>
                      </div>
                    );
                  })()}

                {/* STEP 9: Join Squad (2x2 Grid + Pagination Dots + Next) */}
                {regStep === 9 && (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden">
                    {/* Royal Purple Header */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                      }}
                      className="relative pt-12 pb-5 px-4 flex flex-col items-center justify-center overflow-hidden shrink-0"
                    >
                      <svg
                        className="absolute left-0 top-8 w-28 h-28 opacity-15 pointer-events-none"
                        viewBox="0 0 100 100"
                        fill="none"
                      >
                        <circle cx="24" cy="52" r="36" stroke="#FFFFFF" strokeWidth="2" />
                        <circle cx="24" cy="52" r="24" stroke="#FFFFFF" strokeWidth="1.2" />
                      </svg>
                      <KhojoWordmarkLogo className="h-12 relative z-10" />
                    </div>

                    {/* White Body with 2x2 Squad Cards */}
                    <div className="flex-1 flex flex-col justify-between px-4 pt-4 pb-6 overflow-y-auto scrollbar-none">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h2 className="text-[16px] font-extrabold text-[#141318]">
                            Join Squad
                          </h2>
                          <button
                            type="button"
                            onClick={() => {
                              if (regFullName.trim()) {
                                setProfileData((prev) => ({
                                  ...prev,
                                  name: regFullName.trim(),
                                  handle: regUsername.trim()
                                    ? `@${regUsername.trim().replace(/^@/, '')}`
                                    : prev.handle
                                }));
                              }
                              setScreen('home');
                              showToast('Welcome to Khojo!');
                            }}
                            className="flex items-center gap-1 text-[12px] font-medium text-[#6E717A] hover:text-[#141318]"
                          >
                            <span>Skip</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          {regSquadOptions.map((sq) => {
                            const joined = !!joinedRegSquads[sq.id];
                            return (
                              <div
                                key={sq.id}
                                className="relative h-44 rounded-2xl overflow-hidden shadow-sm"
                              >
                                <img
                                  src={sq.image}
                                  alt={sq.name}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                                <div className="absolute inset-x-2.5 bottom-2.5 text-white">
                                  <div className="flex items-center gap-1.5 mb-1.5">
                                    <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center shrink-0">
                                      <div className="w-5 h-5 rounded-full bg-[#F27D24] flex items-center justify-center">
                                        <Compass className="w-3 h-3 text-white" />
                                      </div>
                                    </div>
                                    <span className="text-[12.5px] font-extrabold leading-tight whitespace-pre-line">
                                      {sq.name}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-1 text-[8.5px] text-white/90 mb-2">
                                    <span className="px-2 py-0.5 rounded-full border border-white/50">
                                      Adventure
                                    </span>
                                    <span className="px-2 py-0.5 rounded-full border border-white/50">
                                      + 3 More
                                    </span>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      setJoinedRegSquads((prev) => ({
                                        ...prev,
                                        [sq.id]: !prev[sq.id]
                                      }))
                                    }
                                    className={`w-full py-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${
                                      joined
                                        ? 'bg-[#F58220] border-[#F58220] text-white'
                                        : 'border-white/75 bg-black/25 text-white hover:bg-white/15'
                                    }`}
                                  >
                                    {joined ? 'Joined ✓' : 'Join'}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Pagination Dots */}
                        <div className="flex items-center justify-center gap-1.5 mt-4">
                          <span className="w-2 h-2 rounded-full bg-[#F27D24]" />
                          <span className="w-2 h-2 rounded-full bg-gray-300" />
                          <span className="w-2 h-2 rounded-full bg-gray-300" />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (regFullName.trim()) {
                            setProfileData((prev) => ({
                              ...prev,
                              name: regFullName.trim(),
                              handle: regUsername.trim()
                                ? `@${regUsername.trim().replace(/^@/, '')}`
                                : prev.handle
                            }));
                          }
                          setScreen('home');
                          showToast('Account created! Welcome to Khojo');
                        }}
                        style={{
                          background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                        }}
                        className="w-full py-3 mt-4 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================
                SCREEN 4: SIGN IN / OTP / REGISTER CARD
            ============================================================ */}
            {screen === 'signin' && (
              <div className="relative flex-1 flex flex-col items-center justify-center px-4 -mt-10 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=900&q=80"
                  alt="Sunset Horizon"
                  className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105"
                />
                <div className="absolute inset-0 bg-black/35" />

                {/* Floating White Sign-In Card */}
                <div className="relative z-10 w-full bg-white rounded-none px-5 py-7 shadow-2xl">
                  <h2 className="text-[20px] font-extrabold text-[#141318] mb-5">
                    {isRegisterMode ? 'Create Account' : 'Sign in'}
                  </h2>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setScreen('home');
                    }}
                    className="space-y-3.5"
                  >
                    <div>
                      <input
                        type="text"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder="Username/Email/Phone no"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[13px] text-[#141318] placeholder-gray-400 focus:outline-none focus:border-[#F58220]"
                      />
                    </div>

                    {!otpMode ? (
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Password"
                          className="w-full px-4 py-3 pr-11 rounded-xl border border-gray-200 text-[13px] text-[#141318] placeholder-gray-400 focus:outline-none focus:border-[#F58220]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label="Toggle password visibility"
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? (
                            <Eye className="w-4 h-4" />
                          ) : (
                            <EyeOff className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    ) : (
                      <div>
                        <input
                          type="text"
                          maxLength={6}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          placeholder="Enter 6-digit OTP (e.g. 482910)"
                          className="w-full px-4 py-3 rounded-xl border border-[#F58220] bg-orange-50/40 text-[13px] font-semibold tracking-widest text-[#141318] placeholder-gray-400 focus:outline-none"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => showToast('Password reset link sent!')}
                        className="text-[11.5px] text-gray-500 underline hover:text-[#141318]"
                      >
                        Forgot Password?
                      </button>
                      {otpMode && (
                        <button
                          type="button"
                          onClick={() => setOtpMode(false)}
                          className="text-[11.5px] font-semibold text-[#EA5B0C]"
                        >
                          Use Password
                        </button>
                      )}
                    </div>

                    <button
                      type="submit"
                      style={{
                        background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                      }}
                      className="w-full py-3 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                    >
                      {isRegisterMode ? 'Continue' : 'Sign In'}
                    </button>
                  </form>

                  <div className="my-3 text-center text-[11px] font-semibold text-gray-400">
                    OR
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (!otpMode) {
                        setOtpMode(true);
                        showToast('OTP sent to your phone/email');
                      } else {
                        setScreen('home');
                      }
                    }}
                    className="w-full py-3 rounded-xl bg-[#A3A3A3] hover:bg-[#8E8E8E] text-white text-[13.5px] font-bold transition-colors"
                  >
                    {otpMode ? 'Verify OTP & Enter Khojo' : 'Sign In with OTP'}
                  </button>

                  <div className="mt-5 flex items-center justify-center gap-3">
                    <span className="text-[12px] text-gray-500">Sign In using</span>
                    <button
                      onClick={() => setScreen('home')}
                      aria-label="Google Sign In"
                      className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                    >
                      <GoogleLogo />
                    </button>
                    <button
                      onClick={() => setScreen('home')}
                      aria-label="Facebook Sign In"
                      className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                    >
                      <FacebookLogo />
                    </button>
                  </div>

                  <p className="mt-4 text-center text-[11.5px] text-gray-500">
                    {isRegisterMode ? 'Already on Khojo? ' : 'New to Khojo? '}
                    <button
                      type="button"
                      onClick={() => {
                        setRegStep(1);
                        setScreen('register');
                      }}
                      className="font-bold text-[#EA5B0C] underline"
                    >
                      {isRegisterMode ? 'Sign In' : 'Create Account'}
                    </button>
                  </p>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 5: LIGHT MODE HOME & 6 CORE KHOJO MODULES
            ============================================================ */}
            {screen === 'home' && (
              <div className="relative flex-1 flex flex-col bg-[#F6F6F8] overflow-hidden -mt-10">
                {/* Sticky Top Utility Bar: Profile (Left) + Notifications & Chat (Right) Always Visible */}
                {!(activeTab === 'discover' && selectedSearchCategory !== null) && (
                  <div
                    style={{
                      background: 'linear-gradient(135deg, #4B1D8C 0%, #37136B 100%)'
                    }}
                    className="relative z-30 pt-11 pb-2.5 px-4 text-white flex items-center justify-between shrink-0"
                  >
                    <button
                      onClick={() => {
                        setSelectedBuddyProfile(null);
                        setProfileViewMode('own');
                        setScreen('profile');
                      }}
                      aria-label="Open User Profile"
                      className="relative group"
                    >
                      <img
                        src={profileData.avatarUrl}
                        alt="User Profile"
                        className="w-10 h-10 rounded-full object-cover border-2 border-white/85 shadow-md group-hover:scale-105 transition-transform"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#3B126E]" />
                    </button>

                    <div className="flex items-center gap-2.5">
                      {/* Notification Bell */}
                      <button
                        onClick={() => setScreen('notifications')}
                        aria-label="Notifications"
                        className="relative w-9 h-9 rounded-full bg-white text-[#1D162B] flex items-center justify-center shadow-md active:scale-95 transition-transform"
                      >
                        <Bell className="w-[18px] h-[18px] stroke-[2.1]" />
                        <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#F58220]" />
                      </button>

                      {/* Chat Bubble */}
                      <button
                        onClick={() => {
                          setChatsViewMode('messages');
                          setSelectedContactIds([]);
                          setScreen('chats');
                        }}
                        aria-label="Chats"
                        className="relative w-9 h-9 rounded-full bg-white text-[#1D162B] flex items-center justify-center shadow-md active:scale-95 transition-transform"
                      >
                        <MessageCircle className="w-[18px] h-[18px] stroke-[2.1]" />
                        <span className="absolute -top-1 -right-1 px-1 min-w-[16px] h-4 rounded-full bg-[#F58220] text-white text-[9px] font-bold flex items-center justify-center">
                          3
                        </span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Scrollable Content Viewport */}
                <div className="flex-1 overflow-y-auto pb-24 scrollbar-none">
                  {/* Royal Purple Gradient Sub-Header */}
                  <div
                    style={{
                      background: 'linear-gradient(135deg, #3C1473 0%, #2A0D54 100%)'
                    }}
                    className={`relative px-4 text-white overflow-hidden ${
                      activeTab === 'discover' && selectedSearchCategory !== null
                        ? 'pt-11 pb-5'
                        : 'pt-1.5 pb-5'
                    }`}
                  >
                    {/* Subtle Circular & Airplane Watermark Rings */}
                    <svg
                      className="absolute -left-6 top-0 w-36 h-36 opacity-15 pointer-events-none"
                      viewBox="0 0 120 120"
                      fill="none"
                    >
                      <circle cx="60" cy="60" r="42" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="60" cy="60" r="56" stroke="#FFFFFF" strokeWidth="1.2" />
                    </svg>
                    {(activeTab === 'match' || activeTab === 'trips') && (
                      <svg
                        className="absolute right-0 bottom-0 w-36 h-36 opacity-15 pointer-events-none"
                        viewBox="0 0 120 120"
                        fill="none"
                      >
                        <path
                          d="M68 62L92 38L104 42L84 68L108 92L100 100L76 78L52 98L48 86L68 62Z"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                      </svg>
                    )}

                    {/* Search Header Title & Pill Search Input when Search Tab is active */}
                    {activeTab === 'discover' && (
                      <div className="relative z-10 pb-2">
                        {selectedSearchCategory !== null ? (
                          /* SEARCH RESULTS / CATEGORY DRILL-DOWN HEADER (< Search + Query Pill + Horizontal Chip Bar) */
                          <div>
                            <div className="flex items-center gap-2 mb-3.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedSearchCategory(null);
                                  setSearchQuery('');
                                }}
                                aria-label="Back to Search Overview"
                                className="p-1 -ml-1 text-white hover:opacity-80"
                              >
                                <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                              </button>
                              <h1 className="text-[21px] font-bold tracking-tight text-white">
                                Search
                              </h1>
                            </div>

                            {/* White Query Input Bar */}
                            <div className="bg-white rounded-full px-4 py-2.5 flex items-center justify-between gap-2 shadow-sm mb-3.5">
                              <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={
                                  selectedSearchCategory === 'People'
                                    ? 'Rajesh'
                                    : 'Hyderabad'
                                }
                                className="w-full bg-transparent text-[13.5px] font-medium text-[#141318] placeholder-[#141318] focus:outline-none"
                              />
                              {searchQuery && (
                                <button
                                  type="button"
                                  onClick={() => setSearchQuery('')}
                                  className="text-gray-400 hover:text-gray-600"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              )}
                            </div>

                            {/* Horizontal Scrollable Category Filter Pills */}
                            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                              {[
                                'Trips',
                                'Locations',
                                'People',
                                'Hotels',
                                'Squads',
                                'Activities',
                                'Challenges'
                              ].map((pill) => {
                                const isActivePill = selectedSearchCategory === pill;
                                return (
                                  <button
                                    key={pill}
                                    type="button"
                                    onClick={() => {
                                      setSelectedSearchCategory(
                                        isActivePill ? 'TopResult' : pill
                                      );
                                      if (pill === 'People' && !searchQuery) {
                                        setSearchQuery('Rajesh');
                                      } else if (
                                        pill !== 'People' &&
                                        searchQuery === 'Rajesh'
                                      ) {
                                        setSearchQuery('Hyderabad');
                                      }
                                    }}
                                    className={`px-4 py-1.5 rounded-full text-[11.5px] font-medium whitespace-nowrap transition-all shrink-0 ${
                                      isActivePill
                                        ? 'bg-[#F27D24] text-white font-semibold shadow-sm'
                                        : 'bg-white text-[#6E717A] hover:text-[#141318]'
                                    }`}
                                  >
                                    {pill}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ) : (
                          /* SEARCH LANDING HEADER */
                          <div className="pb-1">
                            <h1 className="text-[22px] font-bold tracking-tight text-white mb-3">
                              Search
                            </h1>
                            <div className="bg-white rounded-full px-3.5 py-2.5 flex items-center gap-2.5 shadow-sm">
                              <Search className="w-4 h-4 text-[#F27D24] stroke-[2.4] shrink-0" />
                              <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => {
                                  setSearchQuery(e.target.value);
                                  if (e.target.value.trim().length > 0) {
                                    setSelectedSearchCategory('TopResult');
                                  }
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    if (!searchQuery.trim()) setSearchQuery('Hyderabad');
                                    setSelectedSearchCategory('TopResult');
                                  }
                                }}
                                placeholder="Search Trips, Locations, People, and more..."
                                className="w-full bg-transparent text-[12.5px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (!searchQuery.trim()) setSearchQuery('Hyderabad');
                                  setSelectedSearchCategory('TopResult');
                                }}
                                className="text-[10.5px] font-bold text-[#F27D24] shrink-0"
                              >
                                Go
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Explore Squads Header Title when Squads Tab is active */}
                    {activeTab === 'match' && (
                      <div className="relative z-10 pt-1 pb-1">
                        <h1 className="text-[22px] font-bold tracking-tight text-white">
                          Explore Squads
                        </h1>
                      </div>
                    )}

                    {/* My Trips Header Title when Trips Tab (Plane) is active */}
                    {activeTab === 'trips' && (
                      <div className="relative z-10 pt-1 pb-1">
                        <h1 className="text-[22px] font-bold tracking-tight text-white">
                          My Trips
                        </h1>
                      </div>
                    )}

                    {/* Challenges Header Title + Streak 16 when Challenges Tab (Flag) is active */}
                    {activeTab === 'eco' && (
                      <div className="relative z-10 pt-1 pb-1 flex items-center justify-between">
                        <h1 className="text-[22px] font-bold tracking-tight text-white">
                          Challenges
                        </h1>

                        <div className="flex items-center gap-1.5">
                          <svg width="22" height="26" viewBox="0 0 24 28" fill="none">
                            <path
                              d="M12.5 1C13.8 6.2 19 8.8 20.5 15.2C21.8 20.8 17.6 26.5 11.8 26.5C6.2 26.5 2 21.6 3.2 15.8C3.9 12.2 6.4 9.8 7.5 8C7.2 10.6 8.5 12.2 10 12.2C8.8 8.4 10.4 4.2 12.5 1Z"
                              fill="#F27D24"
                            />
                            <path
                              d="M12 14.5C13.5 17 15.2 18.6 15.2 21.2C15.2 23.4 13.6 25 11.6 25C9.6 25 8 23.4 8 21.2C8 18.8 10.2 16.8 12 14.5Z"
                              fill="#FBBF24"
                            />
                          </svg>
                          <div className="leading-none">
                            <div className="text-[11px] font-medium text-white/95">
                              Streak
                            </div>
                            <div className="text-[13px] font-extrabold text-white mt-0.5">
                              16
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Horizontal Stories Row (only shown on Home tab for clean header focus) */}
                    {activeTab === 'home' && (
                      <div className="relative z-10 flex items-center gap-3.5 overflow-x-auto pb-1 scrollbar-none">
                        {/* Add Story Button */}
                        <button
                          onClick={() => setScreen('createPost')}
                          className="flex flex-col items-center gap-1.5 shrink-0"
                        >
                          <div className="w-14 h-14 rounded-full bg-[#F58220] flex items-center justify-center shadow-md active:scale-95 transition-transform">
                            <Plus className="w-7 h-7 text-white stroke-[2.8]" />
                          </div>
                          <span className="text-[10.5px] font-medium text-white/95">
                            Add Story
                          </span>
                        </button>

                        {/* Traveler Stories */}
                        {stories.map((st) => (
                          <button
                            key={st.id}
                            onClick={() => setActiveStory(st)}
                            className="flex flex-col items-center gap-1.5 shrink-0"
                          >
                            <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#F58220] to-[#FBBF24]">
                              <img
                                src={st.avatar}
                                alt={st.name}
                                className="w-[52px] h-[52px] rounded-full object-cover border-2 border-[#3B126E]"
                              />
                            </div>
                            <span className="text-[10.5px] font-medium text-white/95 max-w-[60px] truncate">
                              {st.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* TAB 1: HOME FEED (Upcoming Trips + Fashion Promo Banner + Social Posts) */}
                  {activeTab === 'home' && (
                    <div className="pt-4 space-y-4">
                      {/* Upcoming Trips Carousel */}
                      <section className="px-4">
                        <div className="flex items-center justify-between mb-2.5">
                          <h2 className="text-[15px] font-extrabold text-[#141318]">
                            Upcoming Trips
                          </h2>
                          <button
                            onClick={() => setActiveTab('trips')}
                            className="text-[11px] font-bold text-[#EA5B0C]"
                          >
                            Trip Board →
                          </button>
                        </div>

                        <div
                          onClick={() =>
                            setUpcomingIndex((upcomingIndex + 1) % upcomingTrips.length)
                          }
                          className="relative h-[172px] rounded-2xl overflow-hidden shadow-sm cursor-pointer group"
                        >
                          <img
                            src={upcomingTrips[upcomingIndex].image}
                            alt={upcomingTrips[upcomingIndex].title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                          <div className="absolute bottom-3.5 left-4 right-4 text-white">
                            <h3 className="text-[18px] font-extrabold leading-tight">
                              {upcomingTrips[upcomingIndex].title}
                            </h3>
                            <p className="text-[11.5px] text-white/90 mt-0.5">
                              {upcomingTrips[upcomingIndex].subtitle}
                            </p>
                          </div>
                        </div>

                        {/* Carousel Pagination Dots */}
                        <div className="flex items-center justify-center gap-1.5 mt-2.5">
                          {upcomingTrips.map((t, i) => (
                            <button
                              key={t.id}
                              onClick={() => setUpcomingIndex(i)}
                              aria-label={t.title}
                              className={`h-2 rounded-full transition-all ${
                                upcomingIndex === i
                                  ? 'w-2 bg-[#F58220]'
                                  : 'w-2 bg-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </section>

                      {/* Fashion Sale / Clothing for Every KHOJI Banner */}
                      <section className="px-4">
                        <div
                          onClick={() => setActiveTab('discover')}
                          className="relative h-[182px] rounded-2xl overflow-hidden shadow-sm bg-[#E8DEC8] cursor-pointer flex items-center justify-between"
                        >
                          <img
                            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80"
                            alt="Khojo Apparel"
                            className="absolute inset-0 w-full h-full object-cover opacity-35"
                          />
                          {/* Left Purple Blob */}
                          <div className="relative z-10 w-[52%] h-full bg-[#6B629B]/95 rounded-r-[72px] p-3.5 flex flex-col justify-between text-white">
                            <div>
                              <span className="text-[9px] font-bold tracking-widest uppercase opacity-90">
                                FASHION
                              </span>
                              <div className="text-[22px] font-black leading-none tracking-tight">
                                SALE
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-1 my-1">
                              <span className="px-1.5 py-0.5 rounded bg-black/35 text-[8px] font-semibold text-center">
                                Mountain Tees
                              </span>
                              <span className="px-1.5 py-0.5 rounded bg-black/35 text-[8px] font-semibold text-center">
                                Trail Hoodies
                              </span>
                            </div>
                            <span className="text-[10px] font-extrabold tracking-wide">
                              UPTO 20% OFF
                            </span>
                          </div>

                          {/* Right Saffron Blob */}
                          <div className="relative z-10 w-[44%] h-[88%] bg-[#F28C28]/95 rounded-l-[64px] p-3 flex flex-col justify-center text-white text-right">
                            <span className="text-[13px] font-extrabold leading-tight">
                              Clothing
                            </span>
                            <span className="text-[9.5px] opacity-95">for Every</span>
                            <span className="text-[18px] font-black tracking-tight mt-0.5">
                              KHOJI
                            </span>
                            <span className="text-[8px] leading-tight opacity-90 mt-1">
                              Eco-woven trek gear built for Indian trails
                            </span>
                          </div>
                        </div>
                      </section>

                      {/* Social Travel Feed Posts */}
                      <section className="px-4 space-y-3.5">
                        {feedPosts.map((post) => {
                          const isLiked = !!likedPosts[post.id];
                          const isSaved = !!savedPosts[post.id];
                          return (
                            <article
                              key={post.id}
                              onClick={() => setSelectedFeedPost(post)}
                              className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100 cursor-pointer hover:border-purple-200 transition-colors"
                            >
                              {/* Post Header */}
                              <div className="flex items-center justify-between mb-2.5">
                                <div
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setScreen('profile');
                                  }}
                                  className="flex items-center gap-2.5 cursor-pointer"
                                >
                                  <img
                                    src={post.avatar}
                                    alt={post.author}
                                    className="w-9 h-9 rounded-full object-cover ring-2 ring-[#F59E0B]/70"
                                  />
                                  <div>
                                    <h4 className="text-[13px] font-bold text-[#141318] leading-tight">
                                      {post.author}
                                    </h4>
                                    <p className="text-[10.5px] text-gray-400">
                                      {post.handle}
                                    </p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="flex items-center justify-end gap-1 text-[10.5px] font-semibold text-[#141318]">
                                    <span>{post.location.split(',')[0]}</span>
                                    <MapPin className="w-3 h-3 text-[#F58220]" />
                                  </div>
                                  <span className="text-[9.5px] text-gray-400">
                                    {post.time}
                                  </span>
                                </div>
                              </div>

                              <h3 className="text-[15px] font-extrabold text-[#141318] mb-1">
                                {post.title}
                              </h3>
                              <p className="text-[12px] text-[#555761] leading-relaxed mb-2.5">
                                {post.caption}
                              </p>

                              {/* Post Photo */}
                              <div className="relative rounded-xl overflow-hidden mb-2.5">
                                <img
                                  src={post.image}
                                  alt={post.title}
                                  className="w-full h-48 object-cover"
                                />
                                <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-emerald-300 text-[9.5px] font-semibold flex items-center gap-1">
                                  <Leaf className="w-3 h-3" />
                                  {post.ecoTag}
                                </span>
                              </div>

                              {/* Post Action Row */}
                              <div
                                onClick={(e) => e.stopPropagation()}
                                className="flex items-center justify-between pt-1 text-gray-500"
                              >
                                <div className="flex items-center gap-4">
                                  <button
                                    onClick={() =>
                                      setLikedPosts((prev) => ({
                                        ...prev,
                                        [post.id]: !prev[post.id]
                                      }))
                                    }
                                    className={`flex items-center gap-1 text-xs font-semibold ${
                                      isLiked ? 'text-rose-500' : 'hover:text-rose-500'
                                    }`}
                                  >
                                    <Heart
                                      className={`w-4 h-4 ${isLiked ? 'fill-rose-500' : ''}`}
                                    />
                                    <span>{post.likes + (isLiked ? 1 : 0)}</span>
                                  </button>

                                  <button
                                    onClick={() => setScreen('chatThread')}
                                    className="flex items-center gap-1 text-xs font-semibold hover:text-[#3B126E]"
                                  >
                                    <MessageSquare className="w-4 h-4" />
                                    <span>18</span>
                                  </button>

                                  <button
                                    onClick={() => showToast('Post link shared!')}
                                    className="hover:text-[#F58220]"
                                  >
                                    <Share2 className="w-4 h-4" />
                                  </button>
                                </div>

                                <button
                                  onClick={() =>
                                    setSavedPosts((prev) => ({
                                      ...prev,
                                      [post.id]: !prev[post.id]
                                    }))
                                  }
                                  className={
                                    isSaved ? 'text-[#F58220]' : 'hover:text-[#F58220]'
                                  }
                                >
                                  <Bookmark
                                    className={`w-4 h-4 ${isSaved ? 'fill-[#F58220]' : ''}`}
                                  />
                                </button>
                              </div>
                            </article>
                          );
                        })}

                        {/* POLL CARD #1: QUICK DESTINATION POLL ("Where to go for next trip?") */}
                        <article className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100">
                          <div className="flex items-center justify-between mb-2.5">
                            <div
                              onClick={() => {
                                setSelectedBuddyProfile(null);
                                setProfileViewMode('own');
                                setScreen('profile');
                              }}
                              className="flex items-center gap-2.5 cursor-pointer"
                            >
                              <img
                                src={profileData.avatarUrl}
                                alt={profileData.name}
                                className="w-9 h-9 rounded-full object-cover"
                              />
                              <div>
                                <h4 className="text-[13px] font-semibold text-[#141318] leading-tight">
                                  {profileData.name}
                                </h4>
                                <p className="text-[10.5px] text-[#6E717A]">
                                  {profileData.handle}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => showToast('Poll options')}
                              aria-label="More options"
                              className="p-1 text-gray-500 hover:text-[#141318]"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>

                          <h3 className="text-[15px] font-semibold text-[#141318] mb-2.5">
                            Where to go for next trip?
                          </h3>

                          <div className="space-y-2">
                            {['Delhi', 'Ladakh', 'Chennai'].map((option) => {
                              const isPicked = quickPollChoice === option;
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  onClick={() => {
                                    if (!isPicked) {
                                      setQuickPollChoice(option);
                                      setQuickPollTotal(15);
                                      showToast(`Voted for ${option}!`);
                                    }
                                  }}
                                  className={`block text-left px-3.5 py-2.5 rounded-lg border text-[12.5px] font-medium transition-all ${
                                    isPicked
                                      ? 'w-[92%] border-gray-300 bg-[#F9F9FB] text-[#141318] font-semibold'
                                      : 'w-full border-gray-200 bg-white text-[#2D2E33] hover:border-[#F58220]'
                                  }`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>

                          <p className="text-[10.5px] text-[#6E717A] mt-2.5">
                            {quickPollTotal}/16 people voted
                          </p>
                        </article>

                        {/* AI-MATCHED TRAVEL BUDDIES HORIZONTAL CAROUSEL */}
                        <div className="pt-1">
                          <div className="flex items-center justify-between mb-2.5">
                            <h2 className="text-[15px] font-extrabold text-[#141318]">
                              AI-Matched Travel Buddies
                            </h2>
                            <button
                              onClick={() => setActiveTab('match')}
                              className="text-[11px] font-bold text-[#EA5B0C]"
                            >
                              See All →
                            </button>
                          </div>

                          <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
                            {homeAiBuddies.map((buddy) => {
                              const isFollowing = !!followedBuddies[buddy.id];
                              const isInSquad = !!squadAddedBuddies[buddy.id];
                              return (
                                <div
                                  key={buddy.id}
                                  onClick={() => {
                                    setSelectedBuddyProfile(buddy);
                                    setProfileViewMode('visitor');
                                    setScreen('profile');
                                  }}
                                  className="relative w-[166px] h-[228px] rounded-2xl overflow-hidden shrink-0 shadow-sm cursor-pointer group bg-[#D1D5DB]"
                                >
                                  {buddy.cardBg ? (
                                    <img
                                      src={buddy.cardBg}
                                      alt={buddy.name}
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                  ) : (
                                    <div className="w-full h-full bg-gradient-to-b from-[#E5E7EB] via-[#9CA3AF] to-[#27272A] flex items-center justify-center">
                                      <svg
                                        viewBox="0 0 160 200"
                                        className="w-36 h-44 text-[#6B7280] opacity-75 mt-4"
                                        fill="currentColor"
                                      >
                                        <circle cx="80" cy="64" r="32" />
                                        <path d="M24 185C24 142 48 118 80 118C112 118 136 142 136 185H24Z" />
                                      </svg>
                                    </div>
                                  )}

                                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                                  <span
                                    style={{
                                      backgroundColor: buddy.matchBg,
                                      color: buddy.matchText
                                    }}
                                    className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md text-[10px] font-bold shadow-sm"
                                  >
                                    {buddy.matchPct}
                                  </span>

                                  <div
                                    onClick={(e) => e.stopPropagation()}
                                    className="absolute inset-x-2.5 bottom-2.5 text-white"
                                  >
                                    <h3
                                      onClick={() => {
                                        setSelectedBuddyProfile(buddy);
                                        setProfileViewMode('visitor');
                                        setScreen('profile');
                                      }}
                                      className="text-[13.5px] font-bold leading-tight truncate cursor-pointer hover:underline"
                                    >
                                      {buddy.name}
                                    </h3>
                                    <p className="text-[9.5px] text-white/80 truncate mb-2">
                                      {buddy.handle}
                                    </p>

                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setFollowedBuddies((prev) => ({
                                            ...prev,
                                            [buddy.id]: !prev[buddy.id]
                                          }));
                                          showToast(
                                            isFollowing
                                              ? `Unfollowed ${buddy.name}`
                                              : `Following ${buddy.name}`
                                          );
                                        }}
                                        className={`flex-1 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${
                                          isFollowing
                                            ? 'bg-[#F58220] border-[#F58220] text-white'
                                            : 'border-white/80 bg-black/25 text-white hover:bg-white/15'
                                        }`}
                                      >
                                        {isFollowing ? 'Following' : 'Follow'}
                                      </button>

                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSquadAddedBuddies((prev) => ({
                                            ...prev,
                                            [buddy.id]: !prev[buddy.id]
                                          }));
                                          showToast(
                                            isInSquad
                                              ? 'Removed squad invite'
                                              : `Invited ${buddy.name} to your squad!`
                                          );
                                        }}
                                        aria-label="Invite to Squad"
                                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                                          isInSquad
                                            ? 'bg-emerald-500 border-emerald-500 text-white'
                                            : 'border-white/80 bg-black/25 text-white hover:bg-white/15'
                                        }`}
                                      >
                                        <Users className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* LOCAL BUSINESS OFFER CARD: SKY PARAGLIDING ("Summer Sky Offer!") */}
                        <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                          <div
                            onClick={() => {
                              setBusinessSubTab('activities');
                              setScreen('businessProfile');
                            }}
                            className="px-3.5 pt-3.5 pb-2.5 flex items-center justify-between cursor-pointer group"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-11 h-11 rounded-full border-2 border-[#F58220] bg-white flex items-center justify-center shrink-0 p-1">
                                <svg viewBox="0 0 48 48" className="w-full h-full">
                                  <path
                                    d="M6 22C12 10 34 10 42 22C34 17 16 17 6 22Z"
                                    fill="#DC2626"
                                  />
                                  <path
                                    d="M12 22C18 14 30 14 36 22C29 19 19 19 12 22Z"
                                    fill="#141318"
                                  />
                                  <text
                                    x="24"
                                    y="33"
                                    textAnchor="middle"
                                    fontSize="10"
                                    fontWeight="900"
                                    fill="#DC2626"
                                  >
                                    XSKY
                                  </text>
                                  <text
                                    x="24"
                                    y="40"
                                    textAnchor="middle"
                                    fontSize="4.2"
                                    fontWeight="700"
                                    fill="#141318"
                                    letterSpacing="1"
                                  >
                                    PARAGLIDING
                                  </text>
                                </svg>
                              </div>
                              <div className="min-w-0">
                                <h4 className="text-[13.5px] font-bold text-[#141318] group-hover:text-[#EA5B0C] transition-colors truncate">
                                  Sky Paragliding
                                </h4>
                                <p className="text-[11px] text-[#6E717A] truncate">
                                  @SkyParagliding
                                </p>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <div className="flex items-center justify-end gap-1 text-[11px] font-medium text-[#141318]">
                                <span>Chandigarh</span>
                                <MapPin className="w-3 h-3 text-[#555761]" />
                              </div>
                              <span className="text-[9.5px] text-[#8E9099] block mt-0.5">
                                Sept 14, 03:44PM
                              </span>
                            </div>
                          </div>

                          <div
                            onClick={() => {
                              setBusinessSubTab('activities');
                              setScreen('businessProfile');
                            }}
                            className="px-3.5 pb-2.5 cursor-pointer"
                          >
                            <h3 className="text-[15.5px] font-extrabold text-[#141318]">
                              Summer Sky Offer!
                            </h3>
                            <p className="text-[12px] text-[#3B3C42] leading-snug mt-0.5">
                              Touch the skies at half the price! Join us now for the best
                              paragliding experience in Chandigarh
                            </p>
                          </div>

                          <div
                            onClick={() => {
                              setBusinessSubTab('activities');
                              setScreen('businessProfile');
                            }}
                            className="relative h-44 w-full cursor-pointer overflow-hidden"
                          >
                            <img
                              src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=900&q=80"
                              alt="Sky Paragliding Chandigarh"
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#C8E6C9]/95 text-[#1B5E20] text-[10px] font-semibold shadow-sm">
                              Limited Time Offer
                            </span>
                          </div>

                          <div className="px-3.5 pt-3 pb-2.5 border-b border-gray-100">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="text-[13.5px] font-bold text-[#141318]">
                                  Paragliding - Adult
                                </h4>
                                <p className="text-[11px] text-[#6E717A]">
                                  Sky Paragliding
                                </p>
                              </div>

                              <div className="text-right">
                                <div className="flex items-center justify-end gap-0.5">
                                  {[1, 2, 3, 4].map((s) => (
                                    <Star
                                      key={s}
                                      className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]"
                                    />
                                  ))}
                                  <Star className="w-3.5 h-3.5 fill-gray-300 text-gray-300" />
                                </div>
                                <div className="mt-1 leading-none">
                                  <span className="text-[14px] font-extrabold text-[#141318]">
                                    ₹1200/
                                  </span>
                                  <span className="block text-[9.5px] text-[#6E717A]">
                                    person
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between mt-2.5">
                              <span className="text-[11.5px] font-medium text-[#2D2E33]">
                                Duration: 2Hr
                              </span>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setBusinessSubTab('reviews');
                                    setScreen('businessProfile');
                                  }}
                                  className="px-4 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-[#141318]"
                                >
                                  Reviews
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedActivities((prev) => ({
                                      ...prev,
                                      'act-adult': !prev['act-adult']
                                    }));
                                    showToast(
                                      selectedActivities['act-adult']
                                        ? 'Removed from squad trip plan'
                                        : 'Added Paragliding - Adult to squad trip!'
                                    );
                                  }}
                                  className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                    selectedActivities['act-adult']
                                      ? 'bg-[#F58220] text-white'
                                      : 'bg-[#D1D5DB] text-[#141318] hover:bg-[#F58220] hover:text-white'
                                  }`}
                                >
                                  {selectedActivities['act-adult']
                                    ? 'Selected ✓'
                                    : 'Select'}
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="px-3.5 py-2.5 flex items-center justify-between text-[#141318]">
                            <div className="flex items-center gap-4">
                              <button
                                type="button"
                                onClick={() =>
                                  setLikedPosts((prev) => ({
                                    ...prev,
                                    bizOffer: !prev.bizOffer
                                  }))
                                }
                                className="flex items-center gap-1.5 text-[12.5px] font-semibold"
                              >
                                <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                                <span>{500 + (likedPosts.bizOffer ? 1 : 0)}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setBusinessSubTab('reviews');
                                  setScreen('businessProfile');
                                }}
                                className="flex items-center gap-1.5 text-[12.5px] font-semibold"
                              >
                                <MessageCircle className="w-4 h-4 stroke-[2]" />
                                <span>50</span>
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => showToast('Offer shared with your squad!')}
                              aria-label="Share offer"
                              className="text-[#141318] hover:text-[#F58220]"
                            >
                              <Share2 className="w-4 h-4" />
                            </button>
                          </div>
                        </article>

                        {/* POLL CARD #2: DETAILED TRIP POLL WITH RADIO OPTIONS & VOTES */}
                        <article className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100">
                          <div className="flex items-center justify-between mb-2.5">
                            <div
                              onClick={() => {
                                setSelectedBuddyProfile(null);
                                setProfileViewMode('own');
                                setScreen('profile');
                              }}
                              className="flex items-center gap-2.5 cursor-pointer"
                            >
                              <img
                                src={profileData.avatarUrl}
                                alt={profileData.name}
                                className="w-10 h-10 rounded-full object-cover ring-2 ring-[#F59E0B]"
                              />
                              <div>
                                <h4 className="text-[13.5px] font-semibold text-[#141318] leading-tight">
                                  {profileData.name}
                                </h4>
                                <p className="text-[11px] text-[#6E717A]">
                                  {profileData.handle}
                                </p>
                              </div>
                            </div>

                            <div className="text-right">
                              <div className="flex items-center justify-end gap-1 text-[11px] font-medium text-[#141318]">
                                <span>Chennai</span>
                                <MapPin className="w-3 h-3 text-[#555761]" />
                              </div>
                              <span className="text-[9.5px] text-[#8E9099] block mt-0.5">
                                Sept 14, 03:44PM
                              </span>
                            </div>
                          </div>

                          <h3 className="text-[15.5px] font-bold text-[#141318] mb-1">
                            Where to go for next trip?
                          </h3>
                          <p className="text-[12px] text-[#3B3C42] leading-snug mb-3">
                            We are planning a trip next week, but we haven&apos;t decided on a
                            location, Where would you like to go?
                          </p>

                          <div className="space-y-2.5">
                            {Object.entries(detailedPollVotes).map(([place, votes]) => {
                              const isSelected = detailedPollChoice === place;
                              return (
                                <button
                                  key={place}
                                  type="button"
                                  onClick={() => {
                                    if (detailedPollChoice === place) return;
                                    setDetailedPollVotes((prev) => ({
                                      ...prev,
                                      [detailedPollChoice]: Math.max(
                                        0,
                                        prev[detailedPollChoice] - 1
                                      ),
                                      [place]: prev[place] + 1
                                    }));
                                    setDetailedPollChoice(place);
                                  }}
                                  className="w-full flex items-center justify-between py-1 text-left group"
                                >
                                  <div className="flex items-center gap-2.5">
                                    <span
                                      className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                                        isSelected
                                          ? 'border-[#F58220] bg-[#F58220]'
                                          : 'border-gray-300 bg-white group-hover:border-[#F58220]'
                                      }`}
                                    >
                                      {isSelected && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                      )}
                                    </span>
                                    <span className="text-[12.5px] font-medium text-[#2D2E33]">
                                      {place}
                                    </span>
                                  </div>

                                  <span
                                    className={`text-[11.5px] font-semibold ${
                                      isSelected ? 'text-[#EA5B0C]' : 'text-[#8E9099]'
                                    }`}
                                  >
                                    {votes} Votes
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          <p className="text-[10.5px] text-[#6E717A] mt-3">
                            {Object.values(detailedPollVotes).reduce((a, b) => a + b, 0)}/16
                            people voted
                          </p>
                        </article>
                      </section>
                    </div>
                  )}

                  {/* TAB 2: SEARCH & EXPLORE (Quick Picks + Browse Categories + People You May Know + Explore Grid) */}
                  {activeTab === 'discover' &&
                    (() => {
                      const q = searchQuery.trim().toLowerCase();

                      const quickPicksList = [
                        {
                          id: 'qp1',
                          title: 'Udaipur, Heritage Tour',
                          travellers: '12 Travellers',
                          badge: 'Group Travel',
                          image:
                            'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80'
                        },
                        {
                          id: 'qp2',
                          title: 'Goa Beach Nightlife',
                          travellers: '06 Travellers',
                          badge: 'Coastal',
                          image:
                            'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80'
                        },
                        {
                          id: 'qp3',
                          title: 'Spiti Valley Expedition',
                          travellers: '08 Travellers',
                          badge: 'Eco Trek',
                          image:
                            'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80'
                        }
                      ];

                      const peopleSuggestions = [
                        {
                          id: 'pymk1',
                          name: 'Rajesh Kumar',
                          handle: '@rajadventures',
                          ageGender: '28 Male (He/Him)',
                          bio: 'Chasing sunrises & heritage forts across Rajasthan and Himachal.',
                          avatar:
                            'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80'
                        },
                        {
                          id: 'pymk2',
                          name: 'Rajesh Kumar',
                          handle: '@rajadventures',
                          ageGender: '29 Male (He/Him)',
                          bio: 'Mountain roadtrips, local street food & slow travel.',
                          avatar:
                            'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80'
                        },
                        {
                          id: 'pymk3',
                          name: 'Rajesh Kumar',
                          handle: '@rajadventures',
                          ageGender: '26 Male (He/Him)',
                          bio: 'Backpacking India one train journey at a time.',
                          avatar:
                            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80'
                        },
                        {
                          id: 'pymk4',
                          name: 'Rajesh Kumar',
                          handle: '@rajadventures',
                          ageGender: '27 Male (He/Him)',
                          bio: 'Night street photography & solo Himalayan treks.',
                          avatar:
                            'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80'
                        }
                      ];

                      const hotelListings = [
                        {
                          id: 'ht1',
                          name: 'Hyderabad Heights',
                          address: 'Gandhi Nagar, Hyderabad',
                          rating: 4,
                          oldPrice: '₹9500',
                          price: '₹8500/',
                          unit: 'night',
                          image:
                            'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
                          amenities: ['Free Wifi', 'Restaurant', 'Room Service', 'Spa']
                        },
                        {
                          id: 'ht2',
                          name: 'Taj Krishna',
                          address: 'Gandhi Nagar, Hyderabad',
                          rating: 3,
                          oldPrice: '₹9500',
                          price: '₹8500/',
                          unit: 'night',
                          image:
                            'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
                          amenities: ['Free Wifi', 'Restaurant', 'Room Service', 'Spa']
                        }
                      ];

                      const locationListings = [
                        {
                          id: 'loc1',
                          name: 'Dudhsagar Waterfall',
                          address: 'Gandhi Nagar, Rishikesh',
                          rating: 4,
                          price: '₹500/',
                          unit: 'person',
                          duration: 'Duration: Full Day',
                          image:
                            'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80'
                        },
                        {
                          id: 'loc2',
                          name: 'Dudhsagar Waterfall',
                          address: 'Gandhi Nagar, Rishikesh',
                          rating: 4,
                          price: '₹500/',
                          unit: 'person',
                          duration: 'Duration: Full Day',
                          image:
                            'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80'
                        }
                      ];

                      const challengeCards = [
                        {
                          id: 'ch-big-walker',
                          title: 'Big Walker',
                          squad: 'Weekend Warriors',
                          squadType: 'warriors',
                          shield: 'red',
                          image:
                            'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80',
                          progressPct: 62,
                          progressText: '7/12 People Completed',
                          isNew: false
                        },
                        {
                          id: 'ch-bird-watcher',
                          title: 'Bird Watcher',
                          squad: 'Weekend Warriors',
                          squadType: 'warriors',
                          shield: 'gold',
                          image:
                            'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=600&q=80',
                          progressPct: 62,
                          progressText: '7/12 People Completed',
                          isNew: false
                        },
                        {
                          id: 'ch-jaywalker',
                          title: 'Jaywalker',
                          squad: 'Weekend Warriors',
                          squadType: 'warriors',
                          shield: 'blue',
                          image:
                            'https://images.unsplash.com/photo-1517732306149-e8f829eb588a?auto=format&fit=crop&w=600&q=80',
                          progressPct: 62,
                          progressText: '7/12 People Completed',
                          isNew: false
                        },
                        {
                          id: 'ch-eco-tourist',
                          title: 'Eco Tourist',
                          squad: 'Sunday Skaters',
                          squadType: 'skaters',
                          shield: 'green',
                          image:
                            'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=600&q=80',
                          progressPct: 0,
                          progressText: '',
                          isNew: true
                        }
                      ];

                      return (
                        <div className="bg-white rounded-t-[26px] -mt-2 pt-4 pb-6 space-y-5 min-h-full">
                          {/* ======================================================
                              CATEGORY / SEARCH RESULTS DRILL-DOWN VIEWS
                          ====================================================== */}
                          {selectedSearchCategory !== null ? (
                            <div className="px-4 space-y-4">
                              {/* VIEW A: TOP RESULT + HOTELS (Default search results or Hotels pill) */}
                              {(selectedSearchCategory === 'TopResult' ||
                                selectedSearchCategory === 'Hotels') && (
                                <>
                                  {selectedSearchCategory === 'TopResult' && (
                                    <div>
                                      <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                        Top Result
                                      </h2>
                                      <div
                                        onClick={() =>
                                          setSelectedSearchCategory('Locations')
                                        }
                                        className="relative h-[156px] rounded-2xl overflow-hidden shadow-sm cursor-pointer group"
                                      >
                                        <img
                                          src="https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=900&q=80"
                                          alt="Hyderabad Charminar"
                                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-blue-950/25 to-blue-900/20" />

                                        <div className="absolute top-2.5 left-3 flex items-center gap-1 text-white text-[10px] font-semibold">
                                          <MapPin className="w-3 h-3 fill-white text-[#141318]" />
                                          <span>Location</span>
                                        </div>

                                        <div className="absolute bottom-3 left-3.5 text-white">
                                          <h3 className="text-[17px] font-bold leading-tight">
                                            {searchQuery.trim() || 'Hyderabad'}
                                          </h3>
                                          <p className="text-[11px] text-white/85">
                                            Telangana
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  )}

                                  {/* Hotels Section */}
                                  <div>
                                    <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                      Hotels
                                    </h2>
                                    <div className="space-y-3.5">
                                      {hotelListings.map((hotel) => {
                                        const isPicked = !!selectedHotelIds[hotel.id];
                                        return (
                                          <div
                                            key={hotel.id}
                                            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                                          >
                                            <div className="h-[168px] w-full overflow-hidden">
                                              <img
                                                src={hotel.image}
                                                alt={hotel.name}
                                                className="w-full h-full object-cover"
                                              />
                                            </div>

                                            <div className="p-3.5">
                                              <div className="flex items-start justify-between gap-2">
                                                <div>
                                                  <h3 className="text-[14px] font-bold text-[#141318]">
                                                    {hotel.name}
                                                  </h3>
                                                  <p className="text-[11px] text-[#6E717A] mt-0.5">
                                                    {hotel.address}
                                                  </p>
                                                </div>

                                                <div className="text-right">
                                                  <div className="flex items-center justify-end gap-0.5">
                                                    {[1, 2, 3, 4, 5].map((s) => (
                                                      <Star
                                                        key={s}
                                                        className={`w-3.5 h-3.5 ${
                                                          s <= hotel.rating
                                                            ? 'fill-[#FBBF24] text-[#FBBF24]'
                                                            : 'fill-gray-300 text-gray-300'
                                                        }`}
                                                      />
                                                    ))}
                                                  </div>
                                                  <div className="text-[9.5px] text-gray-400 line-through mt-1">
                                                    {hotel.oldPrice}
                                                  </div>
                                                  <div className="leading-none">
                                                    <span className="text-[13.5px] font-extrabold text-[#141318]">
                                                      {hotel.price}
                                                    </span>
                                                    <span className="text-[9.5px] text-[#6E717A]">
                                                      {hotel.unit}
                                                    </span>
                                                  </div>
                                                </div>
                                              </div>

                                              <div className="flex items-end justify-between gap-2 mt-2.5">
                                                <div className="flex flex-wrap gap-1.5 max-w-[54%]">
                                                  {hotel.amenities.map((am) => (
                                                    <span
                                                      key={am}
                                                      className="px-2 py-0.5 rounded border border-gray-200 text-[9.5px] font-medium text-[#3B3C42]"
                                                    >
                                                      {am}
                                                    </span>
                                                  ))}
                                                </div>

                                                <div className="flex items-center gap-1.5 shrink-0">
                                                  <button
                                                    type="button"
                                                    onClick={() => {
                                                      setBusinessSubTab('reviews');
                                                      setScreen('businessProfile');
                                                    }}
                                                    className="px-3.5 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-[#141318]"
                                                  >
                                                    Reviews
                                                  </button>
                                                  <button
                                                    type="button"
                                                    onClick={() => {
                                                      setSelectedHotelIds((prev) => ({
                                                        ...prev,
                                                        [hotel.id]: !prev[hotel.id]
                                                      }));
                                                      showToast(
                                                        isPicked
                                                          ? `Removed ${hotel.name}`
                                                          : `Selected ${hotel.name} for squad stay!`
                                                      );
                                                    }}
                                                    className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                                      isPicked
                                                        ? 'bg-[#F27D24] text-white'
                                                        : 'bg-[#D1D5DB] text-[#141318] hover:bg-[#F27D24] hover:text-white'
                                                    }`}
                                                  >
                                                    {isPicked ? 'Selected ✓' : 'Select'}
                                                  </button>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </>
                              )}

                              {/* VIEW B: LOCATIONS CATEGORY (Dudhsagar Waterfall Cards) */}
                              {selectedSearchCategory === 'Locations' && (
                                <div>
                                  <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                    Locations
                                  </h2>
                                  <div className="space-y-3.5">
                                    {locationListings.map((loc) => {
                                      const isPicked = !!selectedLocationIds[loc.id];
                                      return (
                                        <div
                                          key={loc.id}
                                          className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                                        >
                                          <div className="h-[172px] w-full overflow-hidden">
                                            <img
                                              src={loc.image}
                                              alt={loc.name}
                                              className="w-full h-full object-cover"
                                            />
                                          </div>

                                          <div className="p-3.5">
                                            <div className="flex items-start justify-between gap-2">
                                              <div>
                                                <h3 className="text-[14px] font-bold text-[#141318]">
                                                  {loc.name}
                                                </h3>
                                                <p className="text-[11px] text-[#6E717A] mt-0.5">
                                                  {loc.address}
                                                </p>
                                              </div>

                                              <div className="text-right">
                                                <div className="flex items-center justify-end gap-0.5">
                                                  {[1, 2, 3, 4, 5].map((s) => (
                                                    <Star
                                                      key={s}
                                                      className={`w-3.5 h-3.5 ${
                                                        s <= loc.rating
                                                          ? 'fill-[#FBBF24] text-[#FBBF24]'
                                                          : 'fill-gray-300 text-gray-300'
                                                      }`}
                                                    />
                                                  ))}
                                                </div>
                                                <div className="mt-1.5 leading-none">
                                                  <span className="text-[13.5px] font-extrabold text-[#141318]">
                                                    {loc.price}
                                                  </span>
                                                  <span className="text-[9.5px] text-[#6E717A]">
                                                    {loc.unit}
                                                  </span>
                                                </div>
                                              </div>
                                            </div>

                                            <div className="flex items-center justify-between mt-3">
                                              <span className="text-[11.5px] font-medium text-[#2D2E33]">
                                                {loc.duration}
                                              </span>

                                              <div className="flex items-center gap-2">
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    setBusinessSubTab('reviews');
                                                    setScreen('businessProfile');
                                                  }}
                                                  className="px-4 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-[#141318]"
                                                >
                                                  Reviews
                                                </button>
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    setSelectedLocationIds((prev) => ({
                                                      ...prev,
                                                      [loc.id]: !prev[loc.id]
                                                    }));
                                                    showToast(
                                                      isPicked
                                                        ? `Removed ${loc.name}`
                                                        : `Added ${loc.name} to trip!`
                                                    );
                                                  }}
                                                  className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                                    isPicked
                                                      ? 'bg-[#F27D24] text-white'
                                                      : 'bg-[#D1D5DB] text-[#141318] hover:bg-[#F27D24] hover:text-white'
                                                  }`}
                                                >
                                                  {isPicked ? 'Selected ✓' : 'Select'}
                                                </button>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                              {/* VIEW C: PEOPLE CATEGORY (2x2 Portrait Grid with Connect Pills) */}
                              {selectedSearchCategory === 'People' && (
                                <div>
                                  <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                    People
                                  </h2>
                                  <div className="grid grid-cols-2 gap-3">
                                    {peopleSuggestions.map((person) => {
                                      const isConnected = !!connectedPeopleIds[person.id];
                                      return (
                                        <div
                                          key={person.id}
                                          onClick={() => {
                                            setSelectedBuddyProfile(person);
                                            setProfileViewMode('visitor');
                                            setScreen('profile');
                                          }}
                                          className="relative h-[222px] rounded-2xl overflow-hidden shadow-sm cursor-pointer group bg-gray-900"
                                        >
                                          <img
                                            src={person.avatar}
                                            alt={person.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                          />
                                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                                          <div
                                            onClick={(e) => e.stopPropagation()}
                                            className="absolute inset-x-2.5 bottom-2.5 text-white"
                                          >
                                            <h3
                                              onClick={() => {
                                                setSelectedBuddyProfile(person);
                                                setProfileViewMode('visitor');
                                                setScreen('profile');
                                              }}
                                              className="text-[13.5px] font-bold leading-tight truncate cursor-pointer hover:underline"
                                            >
                                              {person.name}
                                            </h3>
                                            <p className="text-[10px] text-white/80 truncate mb-2.5">
                                              {person.handle}
                                            </p>

                                            <button
                                              type="button"
                                              onClick={() => {
                                                setConnectedPeopleIds((prev) => ({
                                                  ...prev,
                                                  [person.id]: !prev[person.id]
                                                }));
                                                showToast(
                                                  isConnected
                                                    ? 'Connection removed'
                                                    : `Connected with ${person.name}!`
                                                );
                                              }}
                                              className={`w-full py-1.5 rounded-full text-[11px] font-semibold transition-colors shadow-xs ${
                                                isConnected
                                                  ? 'bg-[#F27D24] text-white'
                                                  : 'bg-white text-[#141318] hover:bg-orange-50'
                                              }`}
                                            >
                                              {isConnected ? 'Connected' : 'Connect'}
                                            </button>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                              {/* VIEW D: CHALLENGES CATEGORY (2x2 Shield Badge Cards with Green Progress Bars) */}
                              {selectedSearchCategory === 'Challenges' && (
                                <div>
                                  <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                    Challenges
                                  </h2>
                                  <div className="grid grid-cols-2 gap-3">
                                    {challengeCards.map((ch) => {
                                      const joined = !!joinedChallengeCards[ch.id];
                                      return (
                                        <div
                                          key={ch.id}
                                          onClick={() => {
                                            setJoinedChallengeCards((prev) => ({
                                              ...prev,
                                              [ch.id]: !prev[ch.id]
                                            }));
                                            showToast(
                                              joined
                                                ? `Left ${ch.title}`
                                                : `Joined ${ch.title} Challenge!`
                                            );
                                          }}
                                          className="bg-white rounded-2xl p-2.5 shadow-sm border border-gray-100 flex flex-col items-center text-center cursor-pointer hover:border-[#F27D24] transition-colors"
                                        >
                                          {/* Top Image + Overlapping Pentagonal Shield */}
                                          <div className="relative w-full h-24 rounded-xl overflow-visible mb-6">
                                            <img
                                              src={ch.image}
                                              alt={ch.title}
                                              className="w-full h-full object-cover rounded-xl"
                                            />
                                            {ch.isNew && (
                                              <span className="absolute -top-1.5 -left-1.5 px-2.5 py-0.5 rounded-md bg-[#C8E6C9] text-[#1B5E20] text-[9.5px] font-bold shadow-xs">
                                                New
                                              </span>
                                            )}
                                            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
                                              <ChallengeSingleShield variant={ch.shield} />
                                            </div>
                                          </div>

                                          <h3 className="text-[14px] font-bold text-[#141318] leading-tight">
                                            {ch.title}
                                          </h3>

                                          <div className="flex items-center justify-center gap-1 mt-1 mb-3">
                                            {ch.squadType === 'warriors' && (
                                              <span className="w-3.5 h-3.5 rounded-full border border-gray-200 flex items-center justify-center text-[7px] font-black text-[#C81E1E]">
                                                W
                                              </span>
                                            )}
                                            <span className="text-[10.5px] text-[#6E717A] font-medium">
                                              {ch.squad}
                                            </span>
                                          </div>

                                          {ch.isNew ? (
                                            <button
                                              type="button"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                setActiveTab('eco');
                                              }}
                                              className="w-full py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-[#3B3C42]"
                                            >
                                              {joined ? 'Joined ✓' : 'View More'}
                                            </button>
                                          ) : (
                                            <div className="w-full px-1">
                                              <div className="w-full h-1.5 rounded-full bg-gray-200 overflow-hidden">
                                                <div
                                                  style={{
                                                    width: `${
                                                      joined
                                                        ? Math.min(100, ch.progressPct + 8)
                                                        : ch.progressPct
                                                    }%`
                                                  }}
                                                  className="h-full rounded-full bg-[#22C55E] transition-all"
                                                />
                                              </div>
                                              <span className="block text-[9.5px] text-[#8E9099] mt-1">
                                                {joined
                                                  ? '8/12 People Completed'
                                                  : ch.progressText}
                                              </span>
                                            </div>
                                          )}
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                              {/* VIEW E: TRIPS CATEGORY */}
                              {selectedSearchCategory === 'Trips' && (
                                <div>
                                  <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                    Trips
                                  </h2>
                                  <div className="space-y-3">
                                    {quickPicksList.map((trip) => (
                                      <div
                                        key={trip.id}
                                        onClick={() => setActiveTab('trips')}
                                        className="relative h-40 rounded-2xl overflow-hidden shadow-sm cursor-pointer"
                                      >
                                        <img
                                          src={trip.image}
                                          alt={trip.title}
                                          className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/50 text-white text-[10px] font-semibold">
                                          {trip.badge}
                                        </span>
                                        <div className="absolute bottom-3 left-3.5 text-white">
                                          <h3 className="text-[16px] font-bold">
                                            {trip.title}
                                          </h3>
                                          <p className="text-[11px] text-white/85">
                                            {trip.travellers}
                                          </p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* VIEW F: SQUADS CATEGORY */}
                              {selectedSearchCategory === 'Squads' && (
                                <div>
                                  <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                    Squads
                                  </h2>
                                  <div className="grid grid-cols-2 gap-3">
                                    {[
                                      {
                                        id: 'sq1',
                                        name: 'Panaroid\nPolaroid',
                                        badgeText: 'New Trip Soon!',
                                        image:
                                          'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=500&q=80'
                                      },
                                      {
                                        id: 'sq2',
                                        name: 'Sunday\nSkaters',
                                        badgeText: null,
                                        image:
                                          'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=500&q=80'
                                      },
                                      {
                                        id: 'sq3',
                                        name: 'Weekend\nWarriors',
                                        badgeText: null,
                                        image:
                                          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80'
                                      },
                                      {
                                        id: 'sq4',
                                        name: 'Food\nFanatics',
                                        badgeText: '2 Trips Active',
                                        image:
                                          'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=500&q=80'
                                      }
                                    ].map((sq) => {
                                      const joined = !!joinedRegSquads[sq.id];
                                      return (
                                        <div
                                          key={sq.id}
                                          className="relative h-48 rounded-2xl overflow-hidden shadow-sm"
                                        >
                                          <img
                                            src={sq.image}
                                            alt={sq.name}
                                            className="w-full h-full object-cover"
                                          />
                                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                                          {sq.badgeText && (
                                            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#F27D24] text-white text-[9px] font-bold">
                                              {sq.badgeText}
                                            </span>
                                          )}
                                          <div className="absolute inset-x-2.5 bottom-2.5 text-white">
                                            <div className="flex items-center gap-1.5 mb-2">
                                              <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center shrink-0">
                                                <div className="w-5 h-5 rounded-full bg-[#F27D24] flex items-center justify-center">
                                                  <Compass className="w-3 h-3 text-white" />
                                                </div>
                                              </div>
                                              <span className="text-[12.5px] font-extrabold leading-tight whitespace-pre-line">
                                                {sq.name}
                                              </span>
                                            </div>
                                            <button
                                              type="button"
                                              onClick={() =>
                                                setJoinedRegSquads((prev) => ({
                                                  ...prev,
                                                  [sq.id]: !prev[sq.id]
                                                }))
                                              }
                                              className={`w-full py-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${
                                                joined
                                                  ? 'bg-[#F27D24] border-[#F27D24] text-white'
                                                  : 'border-white/75 bg-black/25 text-white hover:bg-white/15'
                                              }`}
                                            >
                                              {joined ? 'Joined ✓' : 'Join'}
                                            </button>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                              {/* VIEW G: ACTIVITIES CATEGORY */}
                              {selectedSearchCategory === 'Activities' && (
                                <div>
                                  <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                    Activities
                                  </h2>
                                  <div className="space-y-3.5">
                                    {[
                                      {
                                        id: 'act-adult',
                                        title: 'Paragliding - Adult',
                                        host: 'Sky Paragliding',
                                        price: '₹1200/',
                                        duration: 'Duration: 2Hr',
                                        limitedOffer: true,
                                        image:
                                          'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=900&q=80'
                                      },
                                      {
                                        id: 'act-kids',
                                        title: 'Paragliding - Kids [8-15 years]',
                                        host: 'Sky Paragliding',
                                        price: '₹600/',
                                        duration: 'Duration: 2Hr',
                                        limitedOffer: false,
                                        image:
                                          'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=900&q=80'
                                      }
                                    ].map((act) => {
                                      const isPicked = !!selectedActivities[act.id];
                                      return (
                                        <div
                                          key={act.id}
                                          onClick={() => {
                                            setBusinessSubTab('activities');
                                            setScreen('businessProfile');
                                          }}
                                          className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer"
                                        >
                                          <div className="relative h-40">
                                            <img
                                              src={act.image}
                                              alt={act.title}
                                              className="w-full h-full object-cover"
                                            />
                                            {act.limitedOffer && (
                                              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#C8E6C9]/95 text-[#1B5E20] text-[10px] font-semibold">
                                                Limited Time Offer
                                              </span>
                                            )}
                                          </div>
                                          <div
                                            onClick={(e) => e.stopPropagation()}
                                            className="p-3.5"
                                          >
                                            <div className="flex items-start justify-between gap-2">
                                              <div>
                                                <h3 className="text-[13.5px] font-bold text-[#141318]">
                                                  {act.title}
                                                </h3>
                                                <p className="text-[11px] text-[#6E717A]">
                                                  {act.host}
                                                </p>
                                              </div>
                                              <div className="text-right">
                                                <div className="flex items-center justify-end gap-0.5">
                                                  {[1, 2, 3, 4].map((s) => (
                                                    <Star
                                                      key={s}
                                                      className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]"
                                                    />
                                                  ))}
                                                  <Star className="w-3.5 h-3.5 fill-gray-300 text-gray-300" />
                                                </div>
                                                <div className="mt-1 leading-none">
                                                  <span className="text-[14px] font-extrabold text-[#141318]">
                                                    {act.price}
                                                  </span>
                                                  <span className="block text-[9.5px] text-[#6E717A]">
                                                    person
                                                  </span>
                                                </div>
                                              </div>
                                            </div>

                                            <div className="flex items-center justify-between mt-3">
                                              <span className="text-[11.5px] font-medium text-[#2D2E33]">
                                                {act.duration}
                                              </span>
                                              <div className="flex items-center gap-2">
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    setBusinessSubTab('reviews');
                                                    setScreen('businessProfile');
                                                  }}
                                                  className="px-4 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-[#141318]"
                                                >
                                                  Reviews
                                                </button>
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    setSelectedActivities((prev) => ({
                                                      ...prev,
                                                      [act.id]: !prev[act.id]
                                                    }));
                                                    showToast(
                                                      isPicked
                                                        ? 'Removed from trip plan'
                                                        : `Selected ${act.title}!`
                                                    );
                                                  }}
                                                  className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                                    isPicked
                                                      ? 'bg-[#F58220] text-white'
                                                      : 'bg-[#D1D5DB] text-[#141318] hover:bg-[#F58220] hover:text-white'
                                                  }`}
                                                >
                                                  {isPicked ? 'Selected ✓' : 'Select'}
                                                </button>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            /* ======================================================
                                MAIN SEARCH LANDING OVERVIEW
                            ====================================================== */
                            <>
                              {/* SECTION 1: QUICK PICKS */}
                              <section>
                                <h2 className="px-4 text-[15px] font-bold text-[#141318] mb-2.5">
                                  Quick Picks
                                </h2>

                                <div className="flex items-center gap-3 overflow-x-auto px-4 pb-1 scrollbar-none">
                                  {quickPicksList.map((pick) => (
                                    <div
                                      key={pick.id}
                                      onClick={() => setActiveTab('trips')}
                                      className="relative w-[238px] h-[156px] rounded-2xl overflow-hidden shrink-0 shadow-sm cursor-pointer group"
                                    >
                                      <img
                                        src={pick.image}
                                        alt={pick.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

                                      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-xs text-white text-[10px] font-medium">
                                        {pick.badge}
                                      </span>

                                      <div className="absolute bottom-3 left-3.5 right-3 text-white">
                                        <h3 className="text-[16px] font-bold leading-tight truncate">
                                          {pick.title}
                                        </h3>
                                        <p className="text-[10.5px] text-white/85 mt-0.5">
                                          {pick.travellers}
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </section>

                              {/* SECTION 2: BROWSE CATEGORIES (2x3 Colorful Gradient Cards) */}
                              <section className="px-4">
                                <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                  Browse Categories
                                </h2>

                                <div className="grid grid-cols-2 gap-2.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSearchQuery('Hyderabad');
                                      setSelectedSearchCategory('Trips');
                                    }}
                                    style={{
                                      background:
                                        'linear-gradient(135deg, #FDBA74 0%, #F97316 100%)'
                                    }}
                                    className="relative h-[74px] rounded-xl p-3.5 flex items-end text-left text-white overflow-hidden shadow-xs active:scale-[0.98] transition-transform"
                                  >
                                    <span className="relative z-10 text-[15px] font-semibold">
                                      Trips
                                    </span>
                                    <svg
                                      viewBox="0 0 90 74"
                                      className="absolute right-0 bottom-0 w-24 h-full opacity-45 pointer-events-none"
                                      fill="none"
                                    >
                                      <circle
                                        cx="66"
                                        cy="44"
                                        r="24"
                                        stroke="#FFFFFF"
                                        strokeWidth="4"
                                        strokeDasharray="34 10"
                                      />
                                      <path
                                        d="M36 36L52 31L46 21L51 19L60 29L71 25C73 24.5 75 26 74 28L62 34L66 47L61 49L54 37L40 42L36 36Z"
                                        fill="#FFFFFF"
                                      />
                                    </svg>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSearchQuery('Hyderabad');
                                      setSelectedSearchCategory('Locations');
                                    }}
                                    style={{
                                      background:
                                        'linear-gradient(135deg, #7DD3FC 0%, #38BDF8 100%)'
                                    }}
                                    className="relative h-[74px] rounded-xl p-3.5 flex items-end text-left text-white overflow-hidden shadow-xs active:scale-[0.98] transition-transform"
                                  >
                                    <span className="relative z-10 text-[15px] font-semibold">
                                      Locations
                                    </span>
                                    <svg
                                      viewBox="0 0 80 74"
                                      className="absolute right-0 bottom-0 w-20 h-full opacity-50 pointer-events-none"
                                      fill="#FFFFFF"
                                    >
                                      <rect x="34" y="6" width="3" height="8" rx="1.5" />
                                      <path d="M22 30C22 18 49 18 49 30H22Z" />
                                      <rect x="18" y="33" width="35" height="4" rx="1" />
                                      <rect x="21" y="39" width="29" height="8" />
                                      <path d="M12 56L35.5 48L59 56H12Z" />
                                      <rect x="14" y="58" width="43" height="16" />
                                    </svg>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSearchQuery('Rajesh');
                                      setSelectedSearchCategory('People');
                                    }}
                                    style={{
                                      background:
                                        'linear-gradient(135deg, #93C5FD 0%, #60A5FA 100%)'
                                    }}
                                    className="relative h-[74px] rounded-xl p-3.5 flex items-end text-left text-white overflow-hidden shadow-xs active:scale-[0.98] transition-transform"
                                  >
                                    <span className="relative z-10 text-[15px] font-semibold">
                                      People
                                    </span>
                                    <svg
                                      viewBox="0 0 80 74"
                                      className="absolute right-1 bottom-0 w-20 h-full opacity-50 pointer-events-none"
                                      fill="#FFFFFF"
                                    >
                                      <circle cx="46" cy="28" r="12" />
                                      <path d="M22 74C22 54 33 46 46 46C59 46 70 54 70 74H22Z" />
                                    </svg>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSearchQuery('Hyderabad');
                                      setSelectedSearchCategory('Squads');
                                    }}
                                    style={{
                                      background:
                                        'linear-gradient(135deg, #C4B5FD 0%, #8B5CF6 100%)'
                                    }}
                                    className="relative h-[74px] rounded-xl p-3.5 flex items-end text-left text-white overflow-hidden shadow-xs active:scale-[0.98] transition-transform"
                                  >
                                    <span className="relative z-10 text-[15px] font-semibold">
                                      Squads
                                    </span>
                                    <svg
                                      viewBox="0 0 90 74"
                                      className="absolute right-0 bottom-0 w-24 h-full opacity-50 pointer-events-none"
                                      fill="#FFFFFF"
                                    >
                                      <circle cx="42" cy="40" r="9" />
                                      <path d="M24 74C24 60 32 54 42 54C52 54 60 60 60 74H24Z" />
                                      <circle cx="64" cy="36" r="10" />
                                      <path d="M52 74C52 58 58 51 66 51C74 51 82 58 82 74H52Z" />
                                    </svg>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSearchQuery('Hyderabad');
                                      setSelectedSearchCategory('Activities');
                                    }}
                                    style={{
                                      background:
                                        'linear-gradient(135deg, #86EFAC 0%, #4ADE80 100%)'
                                    }}
                                    className="relative h-[74px] rounded-xl p-3.5 flex items-end text-left text-white overflow-hidden shadow-xs active:scale-[0.98] transition-transform"
                                  >
                                    <span className="relative z-10 text-[15px] font-semibold">
                                      Activities
                                    </span>
                                    <svg
                                      viewBox="0 0 90 74"
                                      className="absolute right-0 bottom-0 w-24 h-full opacity-55 pointer-events-none"
                                      fill="none"
                                      stroke="#FFFFFF"
                                      strokeWidth="2.4"
                                    >
                                      <circle cx="52" cy="14" r="3" fill="#FFFFFF" />
                                      <path
                                        d="M16 74L52 20L88 74H16Z"
                                        fill="#FFFFFF"
                                        fillOpacity="0.35"
                                      />
                                      <path d="M52 20V74" />
                                      <path d="M36 74C42 56 47 46 52 42C57 46 62 56 68 74" />
                                    </svg>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSearchQuery('Hyderabad');
                                      setSelectedSearchCategory('Challenges');
                                    }}
                                    style={{
                                      background:
                                        'linear-gradient(135deg, #FDE68A 0%, #F59E0B 100%)'
                                    }}
                                    className="relative h-[74px] rounded-xl p-3.5 flex items-end text-left text-white overflow-hidden shadow-xs active:scale-[0.98] transition-transform"
                                  >
                                    <span className="relative z-10 text-[15px] font-semibold">
                                      Challenges
                                    </span>
                                    <svg
                                      viewBox="0 0 80 74"
                                      className="absolute right-0 bottom-0 w-20 h-full opacity-55 pointer-events-none"
                                      fill="#FFFFFF"
                                    >
                                      <path d="M32 24C36 16 48 16 54 22C62 18 72 24 72 34C76 42 70 52 62 54L58 74H40L36 52C26 48 24 34 32 24Z" />
                                    </svg>
                                  </button>
                                </div>
                              </section>

                              {/* SECTION 3: PEOPLE YOU MAY KNOW */}
                              <section>
                                <h2 className="px-4 text-[15px] font-bold text-[#141318] mb-2.5">
                                  People you may know
                                </h2>

                                <div className="flex items-center gap-2.5 overflow-x-auto px-4 pb-1 scrollbar-none">
                                  {peopleSuggestions.map((person) => {
                                    const isConnected = !!connectedPeopleIds[person.id];
                                    return (
                                      <div
                                        key={person.id}
                                        onClick={() => {
                                          setSelectedBuddyProfile(person);
                                          setProfileViewMode('visitor');
                                          setScreen('profile');
                                        }}
                                        className="relative w-[114px] h-[168px] rounded-2xl overflow-hidden shrink-0 shadow-xs cursor-pointer group bg-gray-200"
                                      >
                                        <img
                                          src={person.avatar}
                                          alt={person.name}
                                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                                        <div
                                          onClick={(e) => e.stopPropagation()}
                                          className="absolute inset-x-2 bottom-2 text-white"
                                        >
                                          <div
                                            onClick={() => {
                                              setSelectedBuddyProfile(person);
                                              setProfileViewMode('visitor');
                                              setScreen('profile');
                                            }}
                                            className="text-[11px] font-bold leading-tight truncate cursor-pointer hover:underline"
                                          >
                                            {person.name}
                                          </div>
                                          <div className="text-[8.5px] text-white/80 truncate mb-2">
                                            {person.handle}
                                          </div>

                                          <button
                                            type="button"
                                            onClick={() => {
                                              setConnectedPeopleIds((prev) => ({
                                                ...prev,
                                                [person.id]: !prev[person.id]
                                              }));
                                              showToast(
                                                isConnected
                                                  ? 'Connection request cancelled'
                                                  : `Connected with ${person.name}!`
                                              );
                                            }}
                                            className={`w-full py-1 rounded-full text-[10px] font-semibold transition-colors shadow-xs ${
                                              isConnected
                                                ? 'bg-[#F58220] text-white'
                                                : 'bg-white text-[#141318] hover:bg-orange-50'
                                            }`}
                                          >
                                            {isConnected ? 'Connected' : 'Connect'}
                                          </button>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </section>

                              {/* SECTION 4: EXPLORE ASYMMETRIC BENTO GRID */}
                              <section className="px-4">
                                <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                  Explore
                                </h2>

                                <div className="grid grid-cols-3 gap-2 mb-2">
                                  <div
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: 'Old Delhi Walk',
                                        caption: 'Captured by Rajesh Kumar (@RajeshPhotography)',
                                        url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80'
                                      })
                                    }
                                    className="col-span-2 row-span-2 relative h-[214px] rounded-2xl overflow-hidden cursor-pointer group"
                                  >
                                    <img
                                      src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=700&q=80"
                                      alt="Explore Featured"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                    <div className="absolute bottom-2.5 left-2.5 flex items-center gap-2 text-white">
                                      <img
                                        src={profileData.avatarUrl}
                                        alt={profileData.name}
                                        className="w-7 h-7 rounded-full object-cover border border-white/80"
                                      />
                                      <div>
                                        <div className="text-[11px] font-bold leading-tight">
                                          Rajesh Kumar
                                        </div>
                                        <div className="text-[9px] text-white/80">
                                          @RajeshPhotography
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  <div
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: 'Varanasi Dusk',
                                        caption: 'Golden sunset silhouette on the Ganga',
                                        url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80'
                                      })
                                    }
                                    className="h-[103px] rounded-2xl overflow-hidden cursor-pointer group"
                                  >
                                    <img
                                      src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80"
                                      alt="Explore Tile 2"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                  </div>

                                  <div
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: 'Chennai Night Bridge',
                                        caption: 'Illuminated arch bridge at night',
                                        url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80'
                                      })
                                    }
                                    className="h-[103px] rounded-2xl overflow-hidden cursor-pointer group"
                                  >
                                    <img
                                      src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=400&q=80"
                                      alt="Explore Tile 3"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                  </div>
                                </div>

                                <div className="grid grid-cols-3 gap-2 mb-2">
                                  {[
                                    {
                                      city: 'Night Bridge',
                                      url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=400&q=80'
                                    },
                                    {
                                      city: 'Marina Sunrise',
                                      url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=400&q=80'
                                    },
                                    {
                                      city: 'Jaipur Dusk',
                                      url: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=400&q=80'
                                    }
                                  ].map((tile, i) => (
                                    <div
                                      key={i}
                                      onClick={() =>
                                        setLightboxPhoto({
                                          city: tile.city,
                                          caption: `Explore highlight • ${tile.city}`,
                                          url: tile.url
                                        })
                                      }
                                      className="h-[103px] rounded-2xl overflow-hidden cursor-pointer group"
                                    >
                                      <img
                                        src={tile.url}
                                        alt={tile.city}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                      />
                                    </div>
                                  ))}
                                </div>

                                <div className="grid grid-cols-3 gap-2 mb-2">
                                  <div
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: 'Architecture',
                                        caption: 'Urban geometry in New Delhi',
                                        url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
                                      })
                                    }
                                    className="h-[112px] rounded-2xl overflow-hidden cursor-pointer group"
                                  >
                                    <img
                                      src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80"
                                      alt="Architecture"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                  </div>

                                  <div
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: 'Chembarambakkam Lake',
                                        caption: 'Mountain reflection across calm waters',
                                        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80'
                                      })
                                    }
                                    className="col-span-2 h-[112px] rounded-2xl overflow-hidden cursor-pointer group"
                                  >
                                    <img
                                      src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=80"
                                      alt="Mountain Lake"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                  </div>
                                </div>

                                <div className="grid grid-cols-3 gap-2">
                                  <div
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: 'Goa Street Art',
                                        caption: 'Vibrant mural walls in Panjim',
                                        url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80'
                                      })
                                    }
                                    className="h-[112px] rounded-2xl overflow-hidden cursor-pointer group"
                                  >
                                    <img
                                      src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=400&q=80"
                                      alt="Street Mural"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                  </div>

                                  <div
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: 'Himalayan Lake',
                                        caption: 'Captured by Rajesh Kumar (@RajeshPhotography)',
                                        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80'
                                      })
                                    }
                                    className="col-span-2 relative h-[112px] rounded-2xl overflow-hidden cursor-pointer group"
                                  >
                                    <img
                                      src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80"
                                      alt="Himalayan Reflection"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                    <div className="absolute bottom-2 left-2.5 flex items-center gap-2 text-white">
                                      <img
                                        src={profileData.avatarUrl}
                                        alt={profileData.name}
                                        className="w-6 h-6 rounded-full object-cover border border-white/80"
                                      />
                                      <div>
                                        <div className="text-[10.5px] font-bold leading-tight">
                                          Rajesh Kumar
                                        </div>
                                        <div className="text-[8.5px] text-white/80">
                                          @RajeshPhotography
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </section>
                            </>
                          )}
                        </div>
                      );
                    })()}

                  {/* TAB 3: EXPLORE SQUADS (Create Squad + Featured Squads Switcher + Bidholi Hills + Weekend Warriors & Himalayan Nomads Trips + Poll + Badge + AI Buddies + Sky Paragliding) */}
                  {activeTab === 'match' && (
                    <div className="space-y-3 pb-4">
                      {/* 1. Full-width Saffron "Create Squad" CTA Strip + Featured Squad Quick-Open Cards */}
                      <div className="bg-white px-4 py-3 border-b border-gray-100 space-y-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setNewSquadName('');
                            setNewSquadDescription('');
                            setNewSquadTags([]);
                            setNewSquadPrivacy('Open To All');
                            setNewSquadBannerUploaded(false);
                            setNewSquadAvatarUploaded(false);
                            setScreen('createSquad');
                          }}
                          style={{
                            background:
                              'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                          }}
                          className="w-full py-2.5 rounded-xl text-white text-[13.5px] font-bold shadow-sm active:scale-[0.99] transition-transform"
                        >
                          Create Squad
                        </button>

                        {/* Featured Squad Pages Quick-Launch Row: Weekend Warriors & Himalayan Nomads */}
                        <div className="grid grid-cols-2 gap-2 pt-0.5">
                          {[
                            {
                              id: 'weekend-warriors',
                              name: 'Weekend Warriors',
                              meta: '15 Members • 4.2 ★',
                              badgeBg: '#FEF2F2',
                              iconColor: '#C81E1E'
                            },
                            {
                              id: 'himalayan-nomads',
                              name: 'Himalayan Nomads',
                              meta: '24 Members • 4.8 ★',
                              badgeBg: '#F3E8FF',
                              iconColor: '#4B1D8C'
                            }
                          ].map((sqCard) => (
                            <button
                              key={sqCard.id}
                              type="button"
                              onClick={() => {
                                setActiveSquadProfileId(sqCard.id);
                                setSquadDetailTab('overview');
                                setScreen('squadProfile');
                              }}
                              className="flex items-center gap-2 p-2 rounded-xl border border-gray-200 bg-[#FAFAFC] hover:border-[#F58220] text-left transition-colors"
                            >
                              <div
                                style={{ backgroundColor: sqCard.badgeBg }}
                                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                              >
                                {sqCard.id === 'weekend-warriors' ? (
                                  <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                                    <path
                                      d="M4 8L10 24L16 14L22 24L28 8L21 12L16 6L11 12L4 8Z"
                                      fill="#C81E1E"
                                    />
                                  </svg>
                                ) : (
                                  <Mountain className="w-4 h-4 text-[#4B1D8C]" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="text-[11px] font-bold text-[#141318] truncate">
                                  {sqCard.name}
                                </div>
                                <div className="text-[9px] text-[#6E717A] truncate">
                                  {sqCard.meta}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 2. Squad Community Feed Post Card ("Bidholi Hills") */}
                      <article
                        onClick={() =>
                          setSelectedFeedPost({
                            id: 'sq-bidholi',
                            author: 'Rajesh Kumar',
                            handle: '@RajeshPhotography',
                            avatar:
                              'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
                            location: 'Chennai',
                            time: 'Sept 14, 03:44PM',
                            title: 'Bidholi Hills',
                            caption:
                              'This has become my new favorite place in the world. Amazing mountain views',
                            image:
                              'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80',
                            likes: 500
                          })
                        }
                        className="bg-white shadow-xs border-t border-b border-gray-100 cursor-pointer"
                      >
                        <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between">
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedBuddyProfile(null);
                              setProfileViewMode('own');
                              setScreen('profile');
                            }}
                            className="flex items-center gap-2.5"
                          >
                            <img
                              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
                              alt="Rajesh Kumar"
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div>
                              <h4 className="text-[13.5px] font-semibold text-[#141318] leading-tight">
                                Rajesh Kumar
                              </h4>
                              <p className="text-[11px] text-[#6E717A]">
                                @RajeshPhotography
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="flex items-center justify-end gap-1 text-[11px] font-medium text-[#141318]">
                              <span>Chennai</span>
                              <MapPin className="w-3 h-3 text-[#555761]" />
                            </div>
                            <span className="text-[9.5px] text-[#8E9099] block mt-0.5">
                              Sept 14, 03:44PM
                            </span>
                          </div>
                        </div>

                        <div className="px-4 pb-2.5">
                          <h3 className="text-[16px] font-bold text-[#141318]">
                            Bidholi Hills
                          </h3>
                          <p className="text-[12px] text-[#3B3C42] leading-snug mt-0.5">
                            This has become my new favorite place in the world. Amazing
                            mountain views
                          </p>
                        </div>

                        <div className="relative h-[255px] w-full bg-gray-100">
                          <img
                            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80"
                            alt="Bidholi Hills"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setLightboxPhoto({
                                city: 'Bidholi Hills',
                                caption:
                                  'This has become my new favorite place in the world. Amazing mountain views',
                                url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80'
                              });
                            }}
                            aria-label="Expand Bidholi Hills photo"
                            className="absolute bottom-3 right-3 w-7 h-7 rounded-full bg-white text-[#141318] shadow-md flex items-center justify-center"
                          >
                            <Maximize2 className="w-3.5 h-3.5 stroke-[2.2]" />
                          </button>
                        </div>

                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="px-4 py-2.5 flex items-center justify-between text-[#141318]"
                        >
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() =>
                                setLikedPosts((prev) => ({
                                  ...prev,
                                  sqBidholi: !prev.sqBidholi
                                }))
                              }
                              className="flex items-center gap-1.5 text-[12.5px] font-semibold"
                            >
                              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                              <span>{500 + (likedPosts.sqBidholi ? 1 : 0)}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setScreen('chatThread')}
                              className="flex items-center gap-1.5 text-[12.5px] font-semibold"
                            >
                              <MessageCircle className="w-4 h-4 stroke-[2]" />
                              <span>50</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => showToast('Post shared!')}
                            aria-label="Share post"
                            className="text-[#141318] hover:text-[#F58220]"
                          >
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>
                      </article>

                      {/* 3. Squad Trip Planning Hero Cards ("Weekend Warriors" & "Himalayan Nomads") */}
                      {squadTripPosts.map((sqTrip) => {
                        const isJoined = !!joinedSquadTrips[sqTrip.id];
                        return (
                          <div
                            key={sqTrip.id}
                            className="relative h-[212px] w-full overflow-hidden shadow-xs"
                          >
                            <img
                              src={sqTrip.image}
                              alt={sqTrip.destination}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-[#0B1736]/35 to-[#0B1736]/55" />

                            {/* Top Squad Attribution Bar (Tap to open Weekend Warriors or Himalayan Nomads Squad Page) */}
                            <div className="absolute top-3 inset-x-4 flex items-center justify-between text-white">
                              <div
                                onClick={() => {
                                  setActiveSquadProfileId(
                                    sqTrip.squadId || 'weekend-warriors'
                                  );
                                  setSquadDetailTab('overview');
                                  setScreen('squadProfile');
                                }}
                                className="flex items-center gap-2.5 cursor-pointer group"
                              >
                                <div className="relative w-8 h-8 rounded-md bg-white flex items-center justify-center shrink-0">
                                  {sqTrip.squadId === 'himalayan-nomads' ? (
                                    <Mountain className="w-4 h-4 text-[#4B1D8C]" />
                                  ) : (
                                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                                      <path
                                        d="M4 8L10 24L16 14L22 24L28 8L21 12L16 6L11 12L4 8Z"
                                        fill="#C81E1E"
                                      />
                                    </svg>
                                  )}
                                  <img
                                    src={profileData.avatarUrl}
                                    alt="Host"
                                    className="w-3.5 h-3.5 rounded-full object-cover border border-white absolute -bottom-1 -right-1"
                                  />
                                </div>
                                <div>
                                  <div className="text-[12px] font-bold leading-tight group-hover:underline">
                                    {sqTrip.squadName}
                                  </div>
                                  <div className="text-[9.5px] text-white/75 leading-tight">
                                    {sqTrip.handle}
                                  </div>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => showToast('Squad trip options')}
                                aria-label="Squad trip menu"
                                className="p-1 text-white/90 hover:text-white"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Bottom Trip Details + Join Outlined CTA + Share */}
                            <div className="absolute bottom-3.5 inset-x-4 flex items-end justify-between gap-2 text-white">
                              <div>
                                <div className="text-[10.5px] text-white/85">
                                  {sqTrip.subtitle}
                                </div>
                                <h3 className="text-[18px] font-extrabold leading-tight mt-0.5">
                                  {sqTrip.destination}
                                </h3>
                                <div className="text-[11.5px] text-white/90 mt-0.5">
                                  {sqTrip.duration}
                                </div>
                              </div>

                              <div className="flex items-center gap-2.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setJoinedSquadTrips((prev) => ({
                                      ...prev,
                                      [sqTrip.id]: !prev[sqTrip.id]
                                    }));
                                    showToast(
                                      isJoined
                                        ? `Left ${sqTrip.destination} squad trip`
                                        : `Joined ${sqTrip.squadName} trip to ${sqTrip.destination}!`
                                    );
                                  }}
                                  className={`px-9 py-2 rounded-lg border text-[12px] font-semibold transition-colors ${
                                    isJoined
                                      ? 'bg-[#F58220] border-[#F58220] text-white'
                                      : 'border-white/80 bg-black/25 text-white hover:bg-white/15'
                                  }`}
                                >
                                  {isJoined ? 'Joined ✓' : 'Join'}
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    showToast(`Shared ${sqTrip.destination} squad trip!`)
                                  }
                                  aria-label="Share squad trip"
                                  className="p-1.5 text-white hover:text-[#F58220]"
                                >
                                  <Share2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {/* 4. Squad Destination Poll Card ("Where to go for next trip?") */}
                      <article className="bg-white p-4 shadow-xs border-t border-b border-gray-100">
                        <div className="flex items-center justify-between mb-2.5">
                          <div
                            onClick={() => {
                              setSelectedBuddyProfile(null);
                              setProfileViewMode('own');
                              setScreen('profile');
                            }}
                            className="flex items-center gap-2.5 cursor-pointer"
                          >
                            <img
                              src={profileData.avatarUrl}
                              alt={profileData.name}
                              className="w-9 h-9 rounded-full object-cover"
                            />
                            <div>
                              <h4 className="text-[13px] font-semibold text-[#141318] leading-tight">
                                {profileData.name}
                              </h4>
                              <p className="text-[10.5px] text-[#6E717A]">
                                {profileData.handle}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => showToast('Poll options')}
                            className="p-1 text-gray-500 hover:text-[#141318]"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>

                        <h3 className="text-[15.5px] font-semibold text-[#141318] mb-2.5">
                          Where to go for next trip?
                        </h3>

                        <div className="space-y-2">
                          {['Delhi', 'Ladakh', 'Chennai'].map((option) => {
                            const isPicked = quickPollChoice === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => {
                                  if (!isPicked) {
                                    setQuickPollChoice(option);
                                    setQuickPollTotal(15);
                                    showToast(`Voted for ${option}!`);
                                  }
                                }}
                                className={`block text-left px-3.5 py-2.5 rounded-lg border text-[12.5px] font-medium transition-all ${
                                  isPicked
                                    ? 'w-[92%] border-gray-300 bg-[#F9F9FB] text-[#141318] font-semibold'
                                    : 'w-full border-gray-200 bg-white text-[#2D2E33] hover:border-[#F58220]'
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>

                        <p className="text-[10.5px] text-[#6E717A] mt-2.5">
                          {quickPollTotal}/16 people voted
                        </p>
                      </article>

                      {/* 5. Squad Badge Achievement Banner ("Weekend Warriors • Rajesh earned a new badge • Big Walker") */}
                      <div className="relative h-[196px] w-full bg-[#1C2127] text-white overflow-hidden flex flex-col justify-between p-4">
                        {/* Radial Starburst Lines SVG */}
                        <svg
                          viewBox="0 0 380 200"
                          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                          stroke="#9CA3AF"
                          strokeWidth="0.9"
                        >
                          <line x1="120" y1="100" x2="0" y2="10" />
                          <line x1="120" y1="100" x2="60" y2="0" />
                          <line x1="120" y1="100" x2="140" y2="0" />
                          <line x1="120" y1="100" x2="230" y2="0" />
                          <line x1="120" y1="100" x2="340" y2="0" />
                          <line x1="120" y1="100" x2="380" y2="55" />
                          <line x1="120" y1="100" x2="380" y2="120" />
                          <line x1="120" y1="100" x2="380" y2="185" />
                          <line x1="120" y1="100" x2="250" y2="200" />
                          <line x1="120" y1="100" x2="120" y2="200" />
                          <line x1="120" y1="100" x2="20" y2="200" />
                          <line x1="120" y1="100" x2="0" y2="140" />
                        </svg>

                        {/* Top Squad Header */}
                        <div className="relative z-10 flex items-center justify-between">
                          <div
                            onClick={() => {
                              setActiveSquadProfileId('weekend-warriors');
                              setSquadDetailTab('overview');
                              setScreen('squadProfile');
                            }}
                            className="flex items-center gap-2.5 cursor-pointer group"
                          >
                            <div className="relative w-8 h-8 rounded-md bg-white flex items-center justify-center shrink-0">
                              <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                                <path
                                  d="M4 8L10 24L16 14L22 24L28 8L21 12L16 6L11 12L4 8Z"
                                  fill="#C81E1E"
                                />
                              </svg>
                              <img
                                src={profileData.avatarUrl}
                                alt="Rajesh"
                                className="w-3.5 h-3.5 rounded-full object-cover border border-white absolute -bottom-1 -right-1"
                              />
                            </div>
                            <div>
                              <div className="text-[12px] font-bold leading-tight group-hover:underline">
                                Weekend Warriors
                              </div>
                              <div className="text-[9.5px] text-white/70 leading-tight">
                                @RajeshPhotography
                              </div>
                            </div>
                          </div>

                          <MoreVertical className="w-4 h-4 text-white/85" />
                        </div>

                        {/* Center Shield + Badge Text */}
                        <div className="relative z-10 flex items-center justify-center gap-3.5 my-auto">
                          <div className="scale-110">
                            <ChallengeSingleShield variant="green" />
                          </div>
                          <div>
                            <div className="text-[11px] text-white/80">
                              Rajesh earned a new badge
                            </div>
                            <div className="text-[21px] font-bold tracking-tight leading-tight">
                              Big Walker
                            </div>
                          </div>
                        </div>

                        {/* Bottom Engagement Row */}
                        <div className="relative z-10 flex items-center justify-between text-white">
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() =>
                                setLikedPosts((prev) => ({
                                  ...prev,
                                  sqBadge: !prev.sqBadge
                                }))
                              }
                              className="flex items-center gap-1.5 text-[12.5px] font-semibold"
                            >
                              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                              <span>{500 + (likedPosts.sqBadge ? 1 : 0)}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setScreen('chatThread')}
                              className="flex items-center gap-1.5 text-[12.5px] font-semibold"
                            >
                              <MessageCircle className="w-4 h-4 stroke-[2]" />
                              <span>50</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => showToast('Badge milestone shared!')}
                            aria-label="Share badge"
                            className="text-white hover:text-[#F58220]"
                          >
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* 6. AI-Matched Travel Buddies Carousel (Squad Completion & Mutual Friends) */}
                      <div className="px-4 pt-1">
                        <div className="flex items-center justify-between mb-2.5">
                          <h2 className="text-[15px] font-extrabold text-[#141318]">
                            AI-Matched Travel Buddies
                          </h2>
                          <button
                            type="button"
                            onClick={() => setActiveTab('home')}
                            className="text-[11px] font-bold text-[#EA5B0C]"
                          >
                            40+ Signals
                          </button>
                        </div>

                        <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
                          {squadAiBuddies.map((buddy) => {
                            const isConnected = !!connectedMatches[buddy.id];
                            return (
                              <div
                                key={buddy.id}
                                onClick={() => {
                                  setSelectedBuddyProfile(buddy);
                                  setProfileViewMode('visitor');
                                  setScreen('profile');
                                }}
                                className="relative w-[166px] h-[228px] rounded-2xl overflow-hidden shrink-0 shadow-sm cursor-pointer group bg-[#D1D5DB]"
                              >
                                {buddy.cardBg ? (
                                  <img
                                    src={buddy.cardBg}
                                    alt={buddy.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                ) : (
                                  <div className="w-full h-full bg-gradient-to-b from-[#E5E7EB] via-[#9CA3AF] to-[#27272A] flex items-center justify-center">
                                    <svg
                                      viewBox="0 0 160 200"
                                      className="w-36 h-44 text-[#6B7280] opacity-75 mt-4"
                                      fill="currentColor"
                                    >
                                      <circle cx="80" cy="64" r="32" />
                                      <path d="M24 185C24 142 48 118 80 118C112 118 136 142 136 185H24Z" />
                                    </svg>
                                  </div>
                                )}

                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                                <span
                                  style={{
                                    backgroundColor: buddy.statusBg,
                                    color: buddy.statusText
                                  }}
                                  className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md text-[10px] font-bold shadow-sm"
                                >
                                  {buddy.statusLabel}
                                </span>

                                <div
                                  onClick={(e) => e.stopPropagation()}
                                  className="absolute inset-x-2.5 bottom-2.5 text-white"
                                >
                                  <h3
                                    onClick={() => {
                                      setSelectedBuddyProfile(buddy);
                                      setProfileViewMode('visitor');
                                      setScreen('profile');
                                    }}
                                    className="text-[13.5px] font-bold leading-tight truncate cursor-pointer hover:underline"
                                  >
                                    {buddy.name}
                                  </h3>
                                  <p className="text-[9.5px] text-white/80 truncate">
                                    {buddy.handle}
                                  </p>

                                  {buddy.mutualText ? (
                                    <div className="flex items-center gap-1.5 mt-1.5">
                                      <img
                                        src={profileData.avatarUrl}
                                        alt="Mutual"
                                        className="w-4 h-4 rounded-full object-cover border border-white/60 shrink-0"
                                      />
                                      <span className="text-[8.5px] text-white/85 truncate">
                                        {buddy.mutualText}
                                      </span>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setConnectedMatches((prev) => ({
                                          ...prev,
                                          [buddy.id]: !prev[buddy.id]
                                        }));
                                        showToast(
                                          isConnected
                                            ? `Removed ${buddy.name}`
                                            : `Matched with ${buddy.name}!`
                                        );
                                      }}
                                      className={`mt-2 w-full py-1 rounded-lg border text-[10.5px] font-semibold transition-colors ${
                                        isConnected
                                          ? 'bg-[#F58220] border-[#F58220] text-white'
                                          : 'border-white/75 bg-black/25 text-white hover:bg-white/15'
                                      }`}
                                    >
                                      {isConnected ? 'Squad Matched ✓' : 'Match Buddy'}
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* 7. Squad Partner Offer Card ("Sky Paragliding • Summer Sky Offer!") */}
                      <article className="bg-white shadow-xs border-t border-b border-gray-100 overflow-hidden">
                        <div
                          onClick={() => {
                            setBusinessSubTab('activities');
                            setScreen('businessProfile');
                          }}
                          className="px-4 pt-3.5 pb-2.5 flex items-center justify-between cursor-pointer group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-11 h-11 rounded-full border-2 border-[#F58220] bg-white flex items-center justify-center shrink-0 p-1">
                              <svg viewBox="0 0 48 48" className="w-full h-full">
                                <path
                                  d="M6 22C12 10 34 10 42 22C34 17 16 17 6 22Z"
                                  fill="#DC2626"
                                />
                                <path
                                  d="M12 22C18 14 30 14 36 22C29 19 19 19 12 22Z"
                                  fill="#141318"
                                />
                                <text
                                  x="24"
                                  y="33"
                                  textAnchor="middle"
                                  fontSize="10"
                                  fontWeight="900"
                                  fill="#DC2626"
                                >
                                  XSKY
                                </text>
                                <text
                                  x="24"
                                  y="40"
                                  textAnchor="middle"
                                  fontSize="4.2"
                                  fontWeight="700"
                                  fill="#141318"
                                  letterSpacing="1"
                                >
                                  PARAGLIDING
                                </text>
                              </svg>
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-[13.5px] font-bold text-[#141318] group-hover:text-[#EA5B0C] transition-colors truncate">
                                Sky Paragliding
                              </h4>
                              <p className="text-[11px] text-[#6E717A] truncate">
                                @SkyParagliding
                              </p>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <div className="flex items-center justify-end gap-1 text-[11px] font-medium text-[#141318]">
                              <span>Chandigarh</span>
                              <MapPin className="w-3 h-3 text-[#555761]" />
                            </div>
                            <span className="text-[9.5px] text-[#8E9099] block mt-0.5">
                              Sept 14, 03:44PM
                            </span>
                          </div>
                        </div>

                        <div
                          onClick={() => {
                            setBusinessSubTab('activities');
                            setScreen('businessProfile');
                          }}
                          className="px-4 pb-2.5 cursor-pointer"
                        >
                          <h3 className="text-[15.5px] font-extrabold text-[#141318]">
                            Summer Sky Offer!
                          </h3>
                          <p className="text-[12px] text-[#3B3C42] leading-snug mt-0.5">
                            Touch the skies at half the price! Join us now for the best
                            paragliding experience in Chandigarh
                          </p>
                        </div>

                        <div
                          onClick={() => {
                            setBusinessSubTab('activities');
                            setScreen('businessProfile');
                          }}
                          className="relative h-44 w-full cursor-pointer overflow-hidden"
                        >
                          <img
                            src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=900&q=80"
                            alt="Sky Paragliding Chandigarh"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#C8E6C9]/95 text-[#1B5E20] text-[10px] font-semibold shadow-sm">
                            Limited Time Offer
                          </span>
                        </div>

                        <div className="px-4 pt-3 pb-2.5 border-b border-gray-100">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="text-[13.5px] font-bold text-[#141318]">
                                Paragliding - Adult
                              </h4>
                              <p className="text-[11px] text-[#6E717A]">
                                Sky Paragliding
                              </p>
                            </div>

                            <div className="text-right">
                              <div className="flex items-center justify-end gap-0.5">
                                {[1, 2, 3, 4].map((s) => (
                                  <Star
                                    key={s}
                                    className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]"
                                  />
                                ))}
                                <Star className="w-3.5 h-3.5 fill-gray-300 text-gray-300" />
                              </div>
                              <div className="mt-1 leading-none">
                                <span className="text-[14px] font-extrabold text-[#141318]">
                                  ₹1200/
                                </span>
                                <span className="block text-[9.5px] text-[#6E717A]">
                                  person
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-2.5">
                            <span className="text-[11.5px] font-medium text-[#2D2E33]">
                              Duration: 2Hr
                            </span>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setBusinessSubTab('reviews');
                                  setScreen('businessProfile');
                                }}
                                className="px-4 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-[#141318]"
                              >
                                Reviews
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedActivities((prev) => ({
                                    ...prev,
                                    'act-adult': !prev['act-adult']
                                  }));
                                  showToast(
                                    selectedActivities['act-adult']
                                      ? 'Removed from squad trip plan'
                                      : 'Added Paragliding - Adult to squad trip!'
                                  );
                                }}
                                className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                  selectedActivities['act-adult']
                                    ? 'bg-[#F58220] text-white'
                                    : 'bg-[#D1D5DB] text-[#141318] hover:bg-[#F58220] hover:text-white'
                                }`}
                              >
                                {selectedActivities['act-adult']
                                  ? 'Selected ✓'
                                  : 'Select'}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="px-4 py-2.5 flex items-center justify-between text-[#141318]">
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() =>
                                setLikedPosts((prev) => ({
                                  ...prev,
                                  sqBizOffer: !prev.sqBizOffer
                                }))
                              }
                              className="flex items-center gap-1.5 text-[12.5px] font-semibold"
                            >
                              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                              <span>{500 + (likedPosts.sqBizOffer ? 1 : 0)}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setBusinessSubTab('reviews');
                                setScreen('businessProfile');
                              }}
                              className="flex items-center gap-1.5 text-[12.5px] font-semibold"
                            >
                              <MessageCircle className="w-4 h-4 stroke-[2]" />
                              <span>50</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => showToast('Offer shared with squad!')}
                            aria-label="Share offer"
                            className="text-[#141318] hover:text-[#F58220]"
                          >
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>
                      </article>
                    </div>
                  )}

                  {/* TAB 4: CHALLENGES (Flag Icon Beside Squads in Navigation Bar) */}
                  {activeTab === 'eco' && (
                    <div className="bg-white px-4 pt-3.5 pb-6 space-y-4 min-h-full">
                      {/* Full-Width Saffron "Create Challenge" CTA Button */}
                      <button
                        type="button"
                        onClick={() => {
                          setNewChallengeShield('green');
                          setNewChallengeName('');
                          setNewChallengeDesc('');
                          setNewChallengeMilestone('');
                          setNewChallengePoints('');
                          setNewChallengeStartDate('');
                          setNewChallengeEndDate('');
                          setNewChallengeTags([]);
                          setScreen('createChallenge');
                        }}
                        style={{
                          background:
                            'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                        }}
                        className="w-full py-2.5 rounded-xl text-white text-[13.5px] font-bold shadow-sm active:scale-[0.99] transition-transform"
                      >
                        Create Challenge
                      </button>

                      {/* Upcoming Challenges Card ("Big Walker • Weekend Warriors • 35,000/50,000") */}
                      <section>
                        <h2 className="text-[14.5px] font-bold text-[#141318] mb-2.5">
                          Upcoming Challenges
                        </h2>

                        <div
                          onClick={() => {
                            setSelectedChallengeDetail({
                              ...ecoChallengesList[0],
                              title: 'Big Walker',
                              goalText: 'Walk 50,000 steps across local heritage trails',
                              placesVisited: 35000,
                              placesTotal: 50000,
                              completionPct: 70
                            });
                            setShowChallengeMoreDetails(false);
                            setScreen('challengeDetail');
                          }}
                          className="relative bg-white rounded-2xl border border-gray-200 p-2.5 flex items-center gap-3 overflow-hidden shadow-2xs cursor-pointer hover:border-[#F58220] transition-colors"
                        >
                          <svg
                            viewBox="0 0 120 80"
                            className="absolute right-0 top-0 h-full w-28 opacity-20 pointer-events-none"
                            fill="none"
                            stroke="#9CA3AF"
                            strokeWidth="1"
                          >
                            <path d="M40 0C20 22 20 58 40 80" />
                            <path d="M58 0C34 24 34 56 58 80" />
                            <path d="M76 0C48 26 48 54 76 80" />
                          </svg>

                          <div className="relative w-16 h-16 shrink-0">
                            <img
                              src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=300&q=80"
                              alt="Big Walker"
                              className="w-full h-full rounded-xl object-cover"
                            />
                            <div className="absolute -bottom-2 -right-2 scale-75">
                              <ChallengeSingleShield variant="green" />
                            </div>
                          </div>

                          <div className="relative z-10 flex-1 min-w-0">
                            <h3 className="text-[15.5px] font-bold text-[#141318] leading-tight">
                              Big Walker
                            </h3>
                            <div className="flex items-center justify-between text-[11px] text-[#6E717A] mt-0.5 mb-2">
                              <span>Weekend Warriors</span>
                              <span className="font-medium text-[#555761]">
                                35,000/50,000
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-gray-200 overflow-hidden">
                              <div
                                style={{ width: '58%' }}
                                className="h-full rounded-full bg-[#22C55E]"
                              />
                            </div>
                          </div>
                        </div>
                      </section>

                      {/* Horizontal Filter Pills ("Khojo Challenges", "Weekend Warriors", "Sunday Skaters") */}
                      <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none">
                        {[
                          { id: 'Khojo Challenges', badge: 'k' },
                          { id: 'Weekend Warriors', badge: 'W' },
                          { id: 'Sunday Skaters', badge: 'S' }
                        ].map((pill) => {
                          const active = mainChallengeFilter === pill.id;
                          return (
                            <button
                              key={pill.id}
                              type="button"
                              onClick={() => setMainChallengeFilter(pill.id)}
                              className={`px-3 py-1.5 rounded-full border text-[11px] font-semibold flex items-center gap-1.5 shrink-0 transition-colors ${
                                active
                                  ? 'bg-[#F27D24] border-[#F27D24] text-white shadow-xs'
                                  : 'bg-white border-gray-200 text-[#3B3C42] hover:border-[#F27D24]'
                              }`}
                            >
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center text-[9.5px] font-black ${
                                  pill.badge === 'k'
                                    ? 'bg-white text-[#4B1D8C]'
                                    : pill.badge === 'W'
                                    ? 'bg-red-50 text-[#C81E1E]'
                                    : 'bg-[#F27D24] text-white'
                                }`}
                              >
                                {pill.badge}
                              </span>
                              <span>{pill.id}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* 2x2 Grid of Global & Squad Challenges */}
                      <div className="grid grid-cols-2 gap-3">
                        {ecoChallengesList.map((ch) => {
                          const joined = !!joinedChallengeCards[ch.id];
                          return (
                            <div
                              key={ch.id}
                              onClick={() => {
                                setSelectedChallengeDetail(ch);
                                setShowChallengeMoreDetails(false);
                                setScreen('challengeDetail');
                              }}
                              className="bg-white rounded-2xl p-2.5 shadow-sm border border-gray-100 flex flex-col items-center text-center cursor-pointer hover:border-[#F27D24] transition-colors"
                            >
                              <div className="relative w-full h-24 rounded-xl overflow-visible mb-6">
                                <img
                                  src={ch.image}
                                  alt={ch.title}
                                  className="w-full h-full object-cover rounded-xl"
                                />
                                {ch.global && (
                                  <span className="absolute -top-1.5 -left-1.5 px-2.5 py-0.5 rounded-full bg-[#3B126E] text-white text-[9px] font-semibold flex items-center gap-1 shadow-xs">
                                    <span>🌐</span>
                                    <span>Global</span>
                                  </span>
                                )}
                                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
                                  <ChallengeSingleShield variant={ch.shield} />
                                </div>
                              </div>

                              <h3 className="text-[13.5px] font-bold text-[#141318] leading-tight whitespace-pre-line">
                                {ch.cardTitle}
                              </h3>

                              <div className="flex items-center justify-center gap-1 mt-1 mb-2.5">
                                <span className="w-3.5 h-3.5 rounded-full border border-gray-200 flex items-center justify-center text-[7px] font-black text-[#C81E1E]">
                                  W
                                </span>
                                <span className="text-[10px] text-[#6E717A] font-medium">
                                  {ch.squad}
                                </span>
                              </div>

                              <div className="w-full px-1">
                                <div className="w-full h-1.5 rounded-full bg-gray-200 overflow-hidden">
                                  <div
                                    style={{
                                      width: `${
                                        joined
                                          ? Math.min(100, ch.progressPct + 10)
                                          : ch.progressPct
                                      }%`
                                    }}
                                    className="h-full rounded-full bg-[#22C55E] transition-all"
                                  />
                                </div>
                                <span className="block text-[9px] text-[#8E9099] mt-1">
                                  {joined ? '8/12 People Completed' : ch.progressText}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* TAB 5: MY TRIPS (Beside Challenge Icon in Navigation Bar) */}
                  {activeTab === 'trips' &&
                    (() => {
                      const activeUpcoming =
                        myUpcomingTripsList[
                          myUpcomingIndex % myUpcomingTripsList.length
                        ];
                      const filteredPrevTrips = myPreviousTripsList.filter(
                        (t) => t.year === myTripsYear
                      );

                      return (
                        <div className="bg-white px-4 pt-3.5 pb-6 space-y-4 min-h-full">
                          {/* Full-Width Saffron "Create Trip" CTA Button */}
                          <button
                            type="button"
                            onClick={() => setShowCreateTripModal(true)}
                            style={{
                              background:
                                'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                            }}
                            className="w-full py-2.5 rounded-xl text-white text-[13.5px] font-bold shadow-sm active:scale-[0.99] transition-transform"
                          >
                            Create Trip
                          </button>

                          {/* SECTION 1: UPCOMING TRIPS CAROUSEL */}
                          <section>
                            <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                              Upcoming Trips
                            </h2>

                            <div
                              onClick={() =>
                                setMyUpcomingIndex(
                                  (myUpcomingIndex + 1) % myUpcomingTripsList.length
                                )
                              }
                              className="relative h-[168px] rounded-2xl overflow-hidden shadow-sm cursor-pointer group"
                            >
                              <img
                                src={activeUpcoming.image}
                                alt={activeUpcoming.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" />

                              {/* Top-Left Mint Status Pill ("Draft") */}
                              <span className="absolute top-3 left-3 px-3 py-0.5 rounded-md bg-[#C8E6C9]/95 text-[#1B5E20] text-[10px] font-semibold shadow-2xs">
                                {activeUpcoming.status}
                              </span>

                              {/* Bottom Trip Details Overlay */}
                              <div className="absolute inset-x-3.5 bottom-2.5 text-white">
                                <div className="flex items-center gap-1 text-[10px] text-white/90">
                                  <MapPin className="w-3 h-3 fill-white text-[#141318] shrink-0" />
                                  <span className="truncate">
                                    {activeUpcoming.location}
                                  </span>
                                </div>

                                <h3 className="text-[16.5px] font-extrabold leading-tight mt-0.5">
                                  {activeUpcoming.title}
                                </h3>

                                {/* Outlined Tag Pills */}
                                <div className="flex items-center gap-1.5 mt-1">
                                  {activeUpcoming.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="px-2.5 py-0.5 rounded-full border border-white/60 text-[9px] font-medium text-white/95"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>

                                {/* Bottom Date Range + Duration + Timestamp & Double Check */}
                                <div className="flex items-center justify-between mt-1.5 text-[9.5px] text-white/85">
                                  <div className="flex items-center gap-2.5">
                                    <span>{activeUpcoming.dateRange}</span>
                                    <span>{activeUpcoming.duration}</span>
                                  </div>

                                  <span className="flex items-center gap-0.5 shrink-0">
                                    <span>{activeUpcoming.time}</span>
                                    <DoubleCheckIcon className="w-3 h-3 text-white/90" />
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Carousel Pagination Dots */}
                            <div className="flex items-center justify-center gap-1.5 mt-2.5">
                              {myUpcomingTripsList.map((trip, i) => (
                                <button
                                  key={trip.id}
                                  type="button"
                                  onClick={() => setMyUpcomingIndex(i)}
                                  aria-label={trip.title}
                                  className={`w-2 h-2 rounded-full transition-all ${
                                    myUpcomingIndex % myUpcomingTripsList.length === i
                                      ? 'bg-[#F58220]'
                                      : 'bg-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </section>

                          {/* SECTION 2: PREVIOUS TRIPS + YEAR 2025 DROPDOWN */}
                          <section className="space-y-3">
                            <div className="flex items-center justify-between">
                              <h2 className="text-[15px] font-bold text-[#141318]">
                                Previous Trips
                              </h2>

                              <select
                                value={myTripsYear}
                                onChange={(e) => setMyTripsYear(e.target.value)}
                                aria-label="Filter previous trips by year"
                                className="px-3.5 py-1.5 rounded-xl border border-gray-200 bg-white text-[12.5px] font-medium text-[#141318] focus:outline-none focus:border-[#F58220] cursor-pointer"
                              >
                                <option value="2025">2025</option>
                                <option value="2024">2024</option>
                              </select>
                            </div>

                            <div className="space-y-3">
                              {filteredPrevTrips.map((prevTrip) => (
                                <div
                                  key={prevTrip.id}
                                  onClick={() =>
                                    setLightboxPhoto({
                                      city: prevTrip.title,
                                      caption: `${prevTrip.location} • ${prevTrip.dateRange} (${prevTrip.duration})`,
                                      url: prevTrip.image
                                    })
                                  }
                                  className="relative h-[156px] rounded-2xl overflow-hidden shadow-sm cursor-pointer group"
                                >
                                  <img
                                    src={prevTrip.image}
                                    alt={prevTrip.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                                  <div className="absolute inset-x-3.5 bottom-2.5 text-white">
                                    <div className="flex items-center gap-1 text-[10px] text-white/90">
                                      <MapPin className="w-3 h-3 fill-white text-[#141318] shrink-0" />
                                      <span className="truncate">
                                        {prevTrip.location}
                                      </span>
                                    </div>

                                    <h3 className="text-[16.5px] font-extrabold leading-tight mt-0.5">
                                      {prevTrip.title}
                                    </h3>

                                    <div className="flex items-center gap-1.5 mt-1">
                                      {prevTrip.tags.map((tag) => (
                                        <span
                                          key={tag}
                                          className="px-2.5 py-0.5 rounded-full border border-white/60 text-[9px] font-medium text-white/95"
                                        >
                                          {tag}
                                        </span>
                                      ))}
                                    </div>

                                    <div className="flex items-center justify-between mt-1.5 text-[9.5px] text-white/85">
                                      <div className="flex items-center gap-2.5">
                                        <span>{prevTrip.dateRange}</span>
                                        <span>{prevTrip.duration}</span>
                                      </div>

                                      <span className="flex items-center gap-0.5 shrink-0">
                                        <span>{prevTrip.time}</span>
                                        <DoubleCheckIcon className="w-3 h-3 text-white/90" />
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </section>
                        </div>
                      );
                    })()}
                </div>

                {/* Create Trip Selection Modal ("Quick Trip" vs "Custom Trip") */}
                {showCreateTripModal && (
                  <div
                    onClick={() => setShowCreateTripModal(false)}
                    className="absolute inset-0 z-50 bg-black/50 backdrop-blur-[3px] flex items-center justify-center px-5"
                  >
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="w-full bg-white rounded-2xl p-4 shadow-2xl space-y-3"
                    >
                      <h3 className="text-[15.5px] font-bold text-[#141318] text-center pt-0.5 pb-1">
                        Create Trip
                      </h3>

                      {/* Option 1: Quick Trip (Saffron Orange Gradient Card with Lightning Icon) */}
                      <button
                        type="button"
                        onClick={() => {
                          setShowCreateTripModal(false);
                          setShowQuickTripExitModal(false);
                          setQuickTripMode('quick');
                          setScreen('quickTrip');
                        }}
                        style={{
                          background:
                            'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                        }}
                        className="w-full rounded-xl p-3.5 flex items-center gap-3.5 text-left text-white shadow-sm active:scale-[0.99] transition-transform"
                      >
                        <div className="w-10 h-10 flex items-center justify-center shrink-0">
                          <svg
                            width="26"
                            height="32"
                            viewBox="0 0 26 32"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M15.5 1.5L2.5 18.5H13.5L10.5 30.5L23.5 13.5H12.5L15.5 1.5Z"
                              fill="#FFFFFF"
                            />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <div className="text-[14.5px] font-bold leading-tight">
                            Quick Trip
                          </div>
                          <p className="text-[11px] text-white/95 leading-snug mt-0.5">
                            Instant, expertly curated escapes for when time is short.
                          </p>
                        </div>
                      </button>

                      {/* Option 2: Custom Trip (White Outlined Card with Wrench Icon) */}
                      <button
                        type="button"
                        onClick={() => {
                          setShowCreateTripModal(false);
                          setShowQuickTripExitModal(false);
                          setCustomTripStep(1);
                          setScreen('customTrip');
                        }}
                        className="w-full rounded-xl p-3.5 border border-gray-200 bg-white hover:bg-gray-50 flex items-center gap-3.5 text-left active:scale-[0.99] transition-all"
                      >
                        <div className="w-10 h-10 flex items-center justify-center shrink-0">
                          <svg
                            width="28"
                            height="28"
                            viewBox="0 0 28 28"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M24.2 7.8C24.8 9.9 24.3 12.2 22.7 13.8C21.1 15.4 18.8 15.9 16.7 15.3L7.5 24.5C6.5 25.5 4.9 25.5 3.9 24.5C2.9 23.5 2.9 21.9 3.9 20.9L13.1 11.7C12.5 9.6 13 7.3 14.6 5.7C16.2 4.1 18.5 3.6 20.6 4.2L17.1 7.7L18.4 10.6L21.3 11.9L24.2 7.8Z"
                              fill="#9CA3AF"
                            />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <div className="text-[14.5px] font-bold text-[#141318] leading-tight">
                            Custom Trip
                          </div>
                          <p className="text-[11px] text-[#6E717A] leading-snug mt-0.5">
                            Build your perfect journey, tailored entirely to your desires
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                )}

                {/* Floating Orange "+" Action Button */}
                <button
                  type="button"
                  onClick={() => setScreen('createPost')}
                  aria-label="Create Post or Story"
                  style={{
                    background: 'linear-gradient(135deg, #F58220 0%, #EA5B0C 100%)'
                  }}
                  className="absolute right-4 bottom-[88px] z-30 w-12 h-12 rounded-full text-white shadow-lg flex items-center justify-center active:scale-95 transition-transform"
                >
                  <Plus className="w-6 h-6 stroke-[2.6]" />
                </button>

                {/* Bottom 5-Tab Rounded Pill Navigation Bar */}
                <div className="absolute bottom-6 inset-x-3 z-30">
                  <div className="bg-white rounded-full px-5 py-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.14)] border border-gray-100 flex items-center justify-between">
                    {[
                      { id: 'home', icon: Home, label: 'Home' },
                      { id: 'discover', icon: Search, label: 'Search' },
                      { id: 'match', icon: Users, label: 'Squads' },
                      { id: 'eco', icon: Flag, label: 'Challenges' },
                      { id: 'trips', icon: Plane, label: 'Trips' }
                    ].map((tab) => {
                      const IconComp = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            if (tab.id === 'discover') setSelectedSearchCategory(null);
                            setActiveTab(tab.id);
                          }}
                          aria-label={tab.label}
                          className={`p-1.5 transition-colors ${
                            isActive
                              ? 'text-[#F27D24]'
                              : 'text-[#141318] hover:text-[#F27D24]'
                          }`}
                        >
                          <IconComp className="w-[22px] h-[22px] stroke-[2]" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Post / Feed Detail & Quick Actions Overlay */}
                {selectedFeedPost &&
                  (() => {
                    const isPostLiked = !!likedPosts[selectedFeedPost.id];
                    return (
                      <div
                        onClick={() => setSelectedFeedPost(null)}
                        className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[3px] flex flex-col justify-center px-3.5 pt-12 pb-6"
                      >
                        {/* Elevated White Post Card */}
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="bg-white rounded-2xl overflow-hidden shadow-2xl"
                        >
                          {/* Author Header Row */}
                          <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between">
                            <div
                              onClick={() => {
                                setSelectedFeedPost(null);
                                setScreen('profile');
                              }}
                              className="flex items-center gap-2.5 cursor-pointer min-w-0"
                            >
                              <img
                                src={selectedFeedPost.avatar}
                                alt={selectedFeedPost.author}
                                className="w-11 h-11 rounded-full object-cover ring-2 ring-[#F59E0B] shrink-0"
                              />
                              <div className="min-w-0">
                                <h4 className="text-[13.5px] font-semibold text-[#141318] leading-tight truncate">
                                  {selectedFeedPost.author}
                                </h4>
                                <p className="text-[11px] text-[#6E717A] leading-tight mt-0.5 truncate">
                                  {selectedFeedPost.handle}
                                </p>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <div className="flex items-center justify-end gap-1 text-[11.5px] font-medium text-[#141318]">
                                <span>{selectedFeedPost.location.split(',')[0]}</span>
                                <MapPin className="w-3.5 h-3.5 text-[#555761]" />
                              </div>
                              <span className="text-[9.5px] text-[#8E9099] block mt-0.5">
                                {selectedFeedPost.time}
                              </span>
                            </div>
                          </div>

                          {/* Post Title & Description */}
                          <div className="px-4 pb-3">
                            <h3 className="text-[16px] font-bold text-[#141318] leading-snug">
                              {selectedFeedPost.title}
                            </h3>
                            <p className="text-[12px] text-[#3B3C42] leading-snug mt-1">
                              {selectedFeedPost.caption}
                            </p>
                          </div>

                          {/* Large Post Image + Bottom-Right Fullscreen Expand Button */}
                          <div className="relative w-full h-[270px] bg-gray-100">
                            <img
                              src={selectedFeedPost.image}
                              alt={selectedFeedPost.title}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setLightboxPhoto({
                                  city: selectedFeedPost.title,
                                  caption: selectedFeedPost.caption,
                                  url: selectedFeedPost.image
                                });
                                setSelectedFeedPost(null);
                              }}
                              aria-label="Fullscreen image"
                              className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white text-[#141318] shadow-md flex items-center justify-center hover:scale-105 transition-transform"
                            >
                              <Maximize2 className="w-4 h-4 stroke-[2.2]" />
                            </button>
                          </div>
                        </div>

                        {/* 4-Option Context Menu Card */}
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="w-[216px] mx-auto mt-3 bg-white rounded-2xl shadow-2xl overflow-hidden divide-y divide-gray-200"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setLikedPosts((prev) => ({
                                ...prev,
                                [selectedFeedPost.id]: !prev[selectedFeedPost.id]
                              }));
                              showToast(isPostLiked ? 'Unliked post' : 'Liked post!');
                              setSelectedFeedPost(null);
                            }}
                            className="w-full px-4 py-3 flex items-center gap-3 text-left text-[12.5px] font-medium text-[#2D2E33] hover:bg-gray-50"
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                isPostLiked
                                  ? 'fill-rose-500 text-rose-500'
                                  : 'text-[#141318]'
                              }`}
                            />
                            <span>{isPostLiked ? 'Liked' : 'Like'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              showToast('Post link copied to share!');
                              setSelectedFeedPost(null);
                            }}
                            className="w-full px-4 py-3 flex items-center gap-3 text-left text-[12.5px] font-medium text-[#2D2E33] hover:bg-gray-50"
                          >
                            <Share2 className="w-4 h-4 text-[#141318]" />
                            <span>Share</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setFeedPosts((prev) =>
                                prev.filter((p) => p.id !== selectedFeedPost.id)
                              );
                              showToast("We'll show fewer posts like this");
                              setSelectedFeedPost(null);
                            }}
                            className="w-full px-4 py-3 flex items-center gap-3 text-left text-[12.5px] font-medium text-[#2D2E33] hover:bg-gray-50"
                          >
                            <X className="w-4 h-4 text-[#141318]" />
                            <span>Don&apos;t Recommend</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              showToast('Report submitted for review');
                              setSelectedFeedPost(null);
                            }}
                            className="w-full px-4 py-3 flex items-center gap-3 text-left text-[12.5px] font-medium text-[#2D2E33] hover:bg-gray-50"
                          >
                            <AlertCircle className="w-4 h-4 text-[#141318]" />
                            <span>Report</span>
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                {/* Fullscreen Photo Lightbox inside Home */}
                {lightboxPhoto && (
                  <div
                    onClick={() => setLightboxPhoto(null)}
                    className="absolute inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 pt-12"
                  >
                    <div className="flex items-center justify-between text-white">
                      <span className="text-xs font-bold">{lightboxPhoto.city}</span>
                      <button
                        onClick={() => setLightboxPhoto(null)}
                        className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <img
                      src={lightboxPhoto.url}
                      alt={lightboxPhoto.caption}
                      className="w-full max-h-[65%] object-contain rounded-xl"
                    />
                    <p className="text-white/90 text-xs text-center pb-4">
                      {lightboxPhoto.caption}
                    </p>
                  </div>
                )}

                {/* Fullscreen Story Viewer Overlay */}
                {activeStory && (
                  <div
                    onClick={() => setActiveStory(null)}
                    className="absolute inset-0 z-50 bg-black flex flex-col justify-between p-4 pt-11 text-white"
                  >
                    <img
                      src={activeStory.photo}
                      alt={activeStory.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/80" />

                    <div className="relative z-10 space-y-2.5">
                      <div className="w-full h-1 rounded-full bg-white/30 overflow-hidden">
                        <div className="w-2/3 h-full bg-[#F58220] rounded-full" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={activeStory.avatar}
                            alt={activeStory.name}
                            className="w-9 h-9 rounded-full object-cover border border-white"
                          />
                          <div>
                            <div className="text-xs font-bold">{activeStory.name}</div>
                            <div className="text-[10px] text-white/80">
                              {activeStory.location}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveStory(null)}
                          className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="relative z-10 pb-4">
                      <p className="text-xs text-white/95 leading-relaxed bg-black/40 backdrop-blur-xs rounded-xl p-3">
                        {activeStory.caption}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================
                SCREEN 5M: QUICK TRIP / CUSTOM TRIP PLANNER SCREEN
            ============================================================ */}
            {screen === 'quickTrip' &&
              (() => {
                // Convert slider percentage (0..100) to budget value (2,000 .. 200,000)
                const budgetToSliderPct = (val) => {
                  if (val <= 20000) {
                    return Math.max(0, Math.min(48, ((val - 2000) / 18000) * 48));
                  }
                  if (val <= 60000) {
                    return 48 + ((val - 20000) / 40000) * 24;
                  }
                  return Math.min(100, 72 + ((val - 60000) / 140000) * 28);
                };

                const sliderPctToBudget = (pct) => {
                  if (pct <= 48) {
                    return Math.round((2000 + (pct / 48) * 18000) / 500) * 500;
                  }
                  if (pct <= 72) {
                    return Math.round((20000 + ((pct - 48) / 24) * 40000) / 1000) * 1000;
                  }
                  return Math.round((60000 + ((pct - 72) / 28) * 140000) / 5000) * 5000;
                };

                const currentSliderPct = budgetToSliderPct(qtBudget);

                const handleSaveQuickTrip = (statusLabel) => {
                  const dest = qtTravelTo.trim() || 'Manali, Himachal Pradesh';
                  const titleName = qtTravelTo.trim()
                    ? `${qtTravelTo.trim().split(',')[0]} Escape`
                    : 'Manali Moments';
                  const dateRangeStr =
                    qtStartDate.trim() && qtEndDate.trim()
                      ? `${qtStartDate.trim()} - ${qtEndDate.trim()}`
                      : '13 Jul 2025 - 17 Jul 2025';
                  setMyUpcomingTripsList((prev) => [
                    {
                      id: `mytrip-qt-${Date.now()}`,
                      status: statusLabel,
                      location: dest,
                      title: titleName,
                      tags: ['Adventure', 'Nature'],
                      dateRange: dateRangeStr,
                      duration: '3D/2N',
                      time: '03:00PM',
                      image:
                        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80'
                    },
                    ...prev
                  ]);
                  setMyUpcomingIndex(0);
                  if (statusLabel === 'Draft') {
                    setActiveTab('trips');
                    setScreen('home');
                    showToast(`"${titleName}" saved as Draft!`);
                  } else {
                    setSummaryTripTitle(
                      qtTravelTo.trim()
                        ? `Trip to ${qtTravelTo.trim().split(',')[0]}`
                        : 'Trip to Rishikesh'
                    );
                    setSummaryViewMode('list');
                    setSummaryDayTab(0);
                    setScreen('tripSummary');
                  }
                };

                return (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                    {/* Royal Purple Header */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                      }}
                      className="relative pt-11 pb-4 px-4 text-white flex items-center gap-2 overflow-hidden shrink-0"
                    >
                      <svg
                        className="absolute -left-6 top-2 w-36 h-36 opacity-15 pointer-events-none"
                        viewBox="0 0 120 120"
                        fill="none"
                      >
                        <circle cx="60" cy="60" r="42" stroke="#FFFFFF" strokeWidth="2" />
                        <circle cx="60" cy="60" r="56" stroke="#FFFFFF" strokeWidth="1.2" />
                      </svg>
                      <svg
                        className="absolute right-0 bottom-0 w-36 h-36 opacity-15 pointer-events-none"
                        viewBox="0 0 120 120"
                        fill="none"
                      >
                        <path
                          d="M68 62L92 38L104 42L84 68L108 92L100 100L76 78L52 98L48 86L68 62Z"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                      </svg>

                      <button
                        type="button"
                        onClick={() => setShowQuickTripExitModal(true)}
                        aria-label="Back to My Trips"
                        className="relative z-10 p-1 -ml-1 text-white hover:opacity-80"
                      >
                        <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                      </button>

                      <h1 className="relative z-10 text-[20px] font-bold tracking-tight">
                        {quickTripMode === 'quick' ? 'Quick Trip' : 'Custom Trip'}
                      </h1>
                    </div>

                    {/* Scrollable Form Body */}
                    <div className="flex-1 overflow-y-auto px-4 pt-4 pb-8 space-y-5 scrollbar-none">
                      {/* "Want More Control?" Banner Card */}
                      {quickTripMode === 'quick' && (
                        <div className="rounded-2xl border border-[#F58220]/75 bg-white p-4">
                          <h2 className="text-[14.5px] font-bold text-[#141318]">
                            Want More Control?
                          </h2>
                          <p className="text-[11px] text-[#6E717A] mt-0.5 mb-3">
                            Try out the Custom Planner to Build your perfect journey.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setCustomTripStep(1);
                              setShowQuickTripExitModal(false);
                              setScreen('customTrip');
                            }}
                            className="w-full py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[12.5px] font-medium text-[#8E9099]"
                          >
                            Custom Planner
                          </button>
                        </div>
                      )}

                      {/* Trip Details Heading */}
                      <div className="space-y-4">
                        <h2 className="text-[17.5px] font-extrabold text-[#141318]">
                          Trip Details
                        </h2>

                        {/* 1. LOCATION */}
                        <div>
                          <label className="block text-[13.5px] font-bold text-[#3B3C42] mb-2">
                            Location
                          </label>
                          <div className="space-y-2.5">
                            <input
                              type="text"
                              value={qtStartFrom}
                              onChange={(e) => setQtStartFrom(e.target.value)}
                              placeholder="Starting From"
                              className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none focus:border-[#F58220]"
                            />
                            <input
                              type="text"
                              value={qtTravelTo}
                              onChange={(e) => setQtTravelTo(e.target.value)}
                              placeholder="Travelling To"
                              className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none focus:border-[#F58220]"
                            />
                          </div>
                        </div>

                        {/* 2. DURATION */}
                        <div>
                          <label className="block text-[13.5px] font-bold text-[#3B3C42] mb-2">
                            Duration
                          </label>
                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-gray-200 bg-white focus-within:border-[#F58220]">
                              <input
                                type="text"
                                value={qtStartDate}
                                onChange={(e) => setQtStartDate(e.target.value)}
                                placeholder="Start Date"
                                className="w-full bg-transparent text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                              />
                              <Calendar className="w-4 h-4 text-[#6E717A] shrink-0 ml-1" />
                            </div>

                            <div className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-gray-200 bg-white focus-within:border-[#F58220]">
                              <input
                                type="text"
                                value={qtEndDate}
                                onChange={(e) => setQtEndDate(e.target.value)}
                                placeholder="End Date"
                                className="w-full bg-transparent text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                              />
                              <Calendar className="w-4 h-4 text-[#6E717A] shrink-0 ml-1" />
                            </div>
                          </div>
                        </div>

                        {/* 3. GROUP STATUS (Private / Public Segmented Pill Toggle) */}
                        <div className="flex items-center justify-between gap-3 pt-1">
                          <span className="text-[13.5px] font-bold text-[#3B3C42]">
                            Group status
                          </span>

                          <div className="grid grid-cols-2 bg-[#F4F4F6] p-1 rounded-full w-48 shrink-0">
                            {['Private', 'Public'].map((statusOpt) => {
                              const isSelected = qtGroupStatus === statusOpt;
                              return (
                                <button
                                  key={statusOpt}
                                  type="button"
                                  onClick={() => setQtGroupStatus(statusOpt)}
                                  className={`py-1.5 rounded-full text-[12px] font-medium transition-all ${
                                    isSelected
                                      ? 'bg-white text-[#141318] font-semibold shadow-xs'
                                      : 'text-[#3B3C42] hover:text-[#141318]'
                                  }`}
                                >
                                  {statusOpt}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* 4. GROUP SIZE (- 2 + Any) */}
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="text-[13.5px] font-bold text-[#3B3C42]">
                            Group size
                          </span>

                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                setQtGroupAny(false);
                                setQtGroupSize((s) => Math.max(1, s - 1));
                              }}
                              aria-label="Decrease group size"
                              className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-[#555761] font-bold text-base"
                            >
                              −
                            </button>

                            <span className="min-w-[20px] text-center text-[13.5px] font-semibold text-[#141318]">
                              {qtGroupAny ? '∞' : qtGroupSize}
                            </span>

                            <button
                              type="button"
                              onClick={() => {
                                setQtGroupAny(false);
                                setQtGroupSize((s) => Math.min(30, s + 1));
                              }}
                              aria-label="Increase group size"
                              className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-[#555761] font-bold text-base"
                            >
                              +
                            </button>

                            <button
                              type="button"
                              onClick={() => setQtGroupAny(!qtGroupAny)}
                              className={`px-6 py-1.5 rounded-full border text-[12px] font-medium transition-colors ${
                                qtGroupAny
                                  ? 'border-[#F58220] bg-[#FBC490]/35 text-[#141318] font-semibold'
                                  : 'border-gray-200 bg-white text-[#141318] hover:border-[#F58220]'
                              }`}
                            >
                              Any
                            </button>
                          </div>
                        </div>

                        {/* 5. TOTAL BUDGET (PER HEAD) + INTERACTIVE SLIDER */}
                        <div className="pt-1">
                          <label className="block text-[13.5px] font-bold text-[#3B3C42] mb-2">
                            Total Budget (Per Head)
                          </label>

                          <div className="px-3.5 py-3 rounded-xl border border-gray-200 bg-white flex items-center">
                            <span className="text-[13.5px] font-medium text-[#141318] mr-0.5">
                              ₹
                            </span>
                            <input
                              type="text"
                              value={qtBudget.toLocaleString('en-IN')}
                              onChange={(e) => {
                                const raw = parseInt(
                                  e.target.value.replace(/[^0-9]/g, ''),
                                  10
                                );
                                if (!Number.isNaN(raw)) {
                                  setQtBudget(Math.min(200000, Math.max(2000, raw)));
                                } else {
                                  setQtBudget(2000);
                                }
                              }}
                              className="w-full bg-transparent text-[13.5px] font-medium text-[#141318] focus:outline-none"
                            />
                          </div>

                          {/* Custom Orange-Track Range Slider with Purple-Ringed Thumb */}
                          <div className="mt-4 px-1">
                            <div className="relative h-6 flex items-center">
                              {/* Track Background */}
                              <div className="w-full h-2 rounded-full bg-gray-300 overflow-hidden">
                                <div
                                  style={{ width: `${currentSliderPct}%` }}
                                  className="h-full bg-[#F27D24] rounded-full"
                                />
                              </div>

                              {/* Invisible Native Range Input for Smooth Drag & Touch */}
                              <input
                                type="range"
                                min={0}
                                max={100}
                                value={currentSliderPct}
                                onChange={(e) =>
                                  setQtBudget(
                                    sliderPctToBudget(Number(e.target.value))
                                  )
                                }
                                aria-label="Total Budget Per Head"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                              />

                              {/* Custom White Thumb with Royal Purple Ring */}
                              <div
                                style={{
                                  left: `calc(${currentSliderPct}% - 11px)`
                                }}
                                className="absolute w-[22px] h-[22px] rounded-full bg-white border-[2.5px] border-[#4B1D8C] shadow pointer-events-none z-10"
                              />
                            </div>

                            {/* Tick Markers: 2K, 20K, 60K Recommended, 2L */}
                            <div className="relative flex items-start justify-between text-[10px] text-[#555761] mt-1">
                              <div className="flex flex-col items-center">
                                <span className="text-[7px] text-gray-300 leading-none">
                                  ▲
                                </span>
                                <span className="mt-0.5">2K</span>
                              </div>

                              <div className="flex flex-col items-center ml-12">
                                <span className="text-[7px] text-gray-300 leading-none">
                                  ▲
                                </span>
                                <span className="mt-0.5">20K</span>
                              </div>

                              <div className="flex flex-col items-center">
                                <span className="text-[7px] text-[#F27D24] leading-none">
                                  ▲
                                </span>
                                <span className="mt-0.5 font-medium text-[#3B3C42]">
                                  60K
                                </span>
                                <span className="text-[9.5px] text-[#555761] leading-tight">
                                  Recommended
                                </span>
                              </div>

                              <div className="flex flex-col items-center">
                                <span className="text-[7px] text-gray-300 leading-none">
                                  ▲
                                </span>
                                <span className="mt-0.5">2L</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Buttons: "Save as Draft" + Saffron "Next" */}
                      <div className="pt-3 space-y-2.5">
                        <button
                          type="button"
                          onClick={() => handleSaveQuickTrip('Draft')}
                          className="w-full py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[13.5px] font-medium text-[#8E9099]"
                        >
                          Save as Draft
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSaveQuickTrip('Confirmed')}
                          style={{
                            background:
                              'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                          }}
                          className="w-full py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                        >
                          Next
                        </button>
                      </div>
                    </div>

                    {/* Exit Confirmation Dialog: "Save current trip before going to homepage?" */}
                    {showQuickTripExitModal && (
                      <div
                        onClick={() => setShowQuickTripExitModal(false)}
                        className="absolute inset-0 z-50 bg-black/50 backdrop-blur-[2.5px] flex items-center justify-center px-4"
                      >
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="w-full bg-white rounded-2xl px-4 py-7 shadow-2xl text-center"
                        >
                          <h3 className="text-[15.5px] font-semibold text-[#141318] leading-snug mb-5">
                            Save current trip before going to
                            <br />
                            homepage?
                          </h3>

                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                setShowQuickTripExitModal(false);
                                handleSaveQuickTrip('Draft');
                              }}
                              style={{
                                background:
                                  'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                              }}
                              className="py-2.5 px-2 rounded-xl text-white text-[12px] font-bold shadow-sm active:scale-[0.99] transition-transform"
                            >
                              Save as Draft
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setShowQuickTripExitModal(false);
                                setActiveTab('trips');
                                setScreen('home');
                              }}
                              className="py-2.5 px-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[12px] font-medium text-[#8E9099]"
                            >
                              Don&apos;t Save as Draft
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

            {/* ============================================================
                SCREEN 5N: CUSTOM TRIP MULTI-STEP PLANNER SCREEN
            ============================================================ */}
            {screen === 'customTrip' &&
              (() => {
                const handleSaveCustomTrip = (statusLabel) => {
                  const dest = ctTravelTo.trim() || 'Ujjain, Madhya Pradesh';
                  const titleName =
                    ctTripName.trim() ||
                    (ctTravelTo.trim()
                      ? `${ctTravelTo.trim().split(',')[0]} Trail`
                      : 'Unraveling Ujjain');
                  const dateRangeStr =
                    ctStartDate.trim() && ctEndDate.trim()
                      ? `${ctStartDate.trim()} - ${ctEndDate.trim()}`
                      : '13 Jul 2025 - 17 Jul 2025';
                  setMyUpcomingTripsList((prev) => [
                    {
                      id: `mytrip-ct-${Date.now()}`,
                      status: statusLabel,
                      location: dest,
                      title: titleName,
                      tags:
                        ctSelectedThemes.length > 0
                          ? ctSelectedThemes.slice(0, 2)
                          : ['Adventure', 'Nature'],
                      dateRange: dateRangeStr,
                      duration: '4D/3N',
                      time: '03:00PM',
                      image:
                        'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80'
                    },
                    ...prev
                  ]);
                  setMyUpcomingIndex(0);
                  setCtSlideProgress(0);
                  if (statusLabel === 'Draft') {
                    setActiveTab('trips');
                    setScreen('home');
                    showToast(`"${titleName}" saved as Draft!`);
                  } else {
                    setSummaryTripTitle(
                      ctTravelTo.trim()
                        ? `Trip to ${ctTravelTo.trim().split(',')[0]}`
                        : 'Trip to Rishikesh'
                    );
                    setSummaryViewMode('list');
                    setSummaryDayTab(0);
                    setScreen('tripSummary');
                  }
                };

                const budgetToSliderPct = (val) => {
                  if (val <= 20000) {
                    return Math.max(0, Math.min(48, ((val - 2000) / 18000) * 48));
                  }
                  if (val <= 60000) {
                    return 48 + ((val - 20000) / 40000) * 24;
                  }
                  return Math.min(100, 72 + ((val - 60000) / 140000) * 28);
                };

                const sliderPctToBudget = (pct) => {
                  if (pct <= 48) {
                    return Math.round((2000 + (pct / 48) * 18000) / 500) * 500;
                  }
                  if (pct <= 72) {
                    return Math.round((20000 + ((pct - 48) / 24) * 40000) / 1000) * 1000;
                  }
                  return Math.round((60000 + ((pct - 72) / 28) * 140000) / 5000) * 5000;
                };

                const ctMainSliderPct = budgetToSliderPct(ctBudget);

                const customStepsMeta = [
                  { id: 1, key: 'info' },
                  { id: 2, key: 'squad' },
                  { id: 3, key: 'budget' },
                  { id: 4, key: 'explore' },
                  { id: 5, key: 'flight' }
                ];

                const bookingAccommodations = [
                  {
                    id: 'bk-rgh',
                    name: 'Rishikesh Guest House',
                    address: 'Gandhi Nagar, Rishikesh',
                    rating: 4,
                    oldPrice: '₹9500',
                    price: '₹8500/',
                    unit: 'night',
                    image:
                      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
                    amenities: ['Free Wifi', 'Restaurant', 'Pool', 'Beach Access', 'Spa']
                  },
                  {
                    id: 'bk-harbor',
                    name: 'Riverside Villa Stay',
                    address: 'Gandhi Nagar, Rishikesh',
                    rating: 4,
                    oldPrice: '₹9500',
                    price: '₹8500/',
                    unit: 'night',
                    image:
                      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80',
                    amenities: ['Free Wifi', 'Restaurant', 'Beach Access', 'Spa']
                  }
                ].filter((item) =>
                  item.name.toLowerCase().includes(ctBookingSearch.trim().toLowerCase())
                );

                return (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                    {/* Royal Purple Gradient Header + Top Bar + Custom Trip Title + 5-Icon Stepper */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                      }}
                      className="relative pt-11 pb-6 px-4 text-white overflow-hidden shrink-0"
                    >
                      {/* Subtle Circular & Airplane Watermark Rings */}
                      <svg
                        className="absolute -left-6 top-4 w-36 h-36 opacity-15 pointer-events-none"
                        viewBox="0 0 120 120"
                        fill="none"
                      >
                        <circle cx="60" cy="60" r="42" stroke="#FFFFFF" strokeWidth="2" />
                        <circle cx="60" cy="60" r="56" stroke="#FFFFFF" strokeWidth="1.2" />
                      </svg>
                      <svg
                        className="absolute right-0 bottom-0 w-36 h-36 opacity-15 pointer-events-none"
                        viewBox="0 0 120 120"
                        fill="none"
                      >
                        <path
                          d="M68 62L92 38L104 42L84 68L108 92L100 100L76 78L52 98L48 86L68 62Z"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                      </svg>

                      {/* Top Bar: Profile Avatar (Left) + Bell & Chat Icons (Right) */}
                      <div className="relative z-10 flex items-center justify-between mb-4">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedBuddyProfile(null);
                            setProfileViewMode('own');
                            setScreen('profile');
                          }}
                          aria-label="Open User Profile"
                          className="relative group"
                        >
                          <img
                            src={profileData.avatarUrl}
                            alt="User Profile"
                            className="w-10 h-10 rounded-full object-cover border-2 border-white/80 shadow-md"
                          />
                        </button>

                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setScreen('notifications')}
                            aria-label="Notifications"
                            className="relative w-9 h-9 rounded-full bg-white text-[#1D162B] flex items-center justify-center shadow-md"
                          >
                            <Bell className="w-[18px] h-[18px] stroke-[2.1]" />
                            <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#F58220]" />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setChatsViewMode('messages');
                              setSelectedContactIds([]);
                              setScreen('chats');
                            }}
                            aria-label="Chats"
                            className="relative w-9 h-9 rounded-full bg-white text-[#1D162B] flex items-center justify-center shadow-md"
                          >
                            <MessageCircle className="w-[18px] h-[18px] stroke-[2.1]" />
                          </button>
                        </div>
                      </div>

                      {/* Heading: "Custom Trip" */}
                      <h1 className="relative z-10 text-[22px] font-bold tracking-tight text-white mb-5">
                        Custom Trip
                      </h1>

                      {/* 5-Node Horizontal Stepper (Info -> Users -> ₹ Rupee -> Compass -> Plane) */}
                      <div className="relative z-10 flex items-center justify-center px-3">
                        {customStepsMeta.map((st, idx) => {
                          const isActive = customTripStep === st.id;
                          return (
                            <React.Fragment key={st.id}>
                              <button
                                type="button"
                                onClick={() => setCustomTripStep(st.id)}
                                aria-label={`Step ${st.id}`}
                                className={`w-7 h-7 rounded-full flex items-center justify-center transition-all shrink-0 ${
                                  isActive
                                    ? 'bg-white text-[#3B126E] ring-2 ring-[#F58220] ring-offset-2 ring-offset-[#3B126E] scale-105'
                                    : 'bg-white text-[#3B126E] opacity-95 hover:opacity-100'
                                }`}
                              >
                                {st.key === 'info' && (
                                  <span className="text-[13px] font-black leading-none">
                                    i
                                  </span>
                                )}
                                {st.key === 'squad' && (
                                  <Users className="w-3.5 h-3.5 stroke-[2.4]" />
                                )}
                                {st.key === 'budget' && (
                                  <span className="text-[13px] font-extrabold leading-none">
                                    ₹
                                  </span>
                                )}
                                {st.key === 'explore' && (
                                  <Compass className="w-3.5 h-3.5 stroke-[2.4]" />
                                )}
                                {st.key === 'flight' && (
                                  <Plane className="w-3.5 h-3.5 stroke-[2.4]" />
                                )}
                              </button>

                              {idx < customStepsMeta.length - 1 && (
                                <div className="w-7 sm:w-8 h-[1.5px] bg-white/75 mx-1.5" />
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>

                    {/* Scrollable Step Body */}
                    <div
                      className={`flex-1 overflow-y-auto px-4 pt-5 flex flex-col justify-between scrollbar-none ${
                        customTripStep === 5 ? 'pb-24' : 'pb-7'
                      }`}
                    >
                      {/* STEP 1: TRIP DETAILS (Location + Duration + Lavender Tip Box) */}
                      {customTripStep === 1 && (
                        <div className="space-y-4">
                          <h2 className="text-[18px] font-extrabold text-[#141318]">
                            Trip Details
                          </h2>

                          <div>
                            <label className="block text-[13.5px] font-bold text-[#3B3C42] mb-2">
                              Location
                            </label>
                            <div className="space-y-2.5">
                              <input
                                type="text"
                                value={ctStartFrom}
                                onChange={(e) => setCtStartFrom(e.target.value)}
                                placeholder="Starting From"
                                className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none focus:border-[#F58220]"
                              />
                              <input
                                type="text"
                                value={ctTravelTo}
                                onChange={(e) => setCtTravelTo(e.target.value)}
                                placeholder="Travelling To"
                                className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none focus:border-[#F58220]"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[13.5px] font-bold text-[#3B3C42] mb-2">
                              Duration
                            </label>
                            <div className="space-y-2.5">
                              <div className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-gray-200 bg-white focus-within:border-[#F58220]">
                                <input
                                  type="text"
                                  value={ctStartDate}
                                  onChange={(e) => setCtStartDate(e.target.value)}
                                  placeholder="Start Date"
                                  className="w-full bg-transparent text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                                />
                                <Calendar className="w-4 h-4 text-[#6E717A] shrink-0 ml-2" />
                              </div>

                              <div className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-gray-200 bg-white focus-within:border-[#F58220]">
                                <input
                                  type="text"
                                  value={ctEndDate}
                                  onChange={(e) => setCtEndDate(e.target.value)}
                                  placeholder="End Date"
                                  className="w-full bg-transparent text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                                />
                                <Calendar className="w-4 h-4 text-[#6E717A] shrink-0 ml-2" />
                              </div>
                            </div>
                          </div>

                          <div className="rounded-xl bg-[#EDE7F6] px-4 py-3.5 text-[11.5px] leading-relaxed text-[#3B3C42]">
                            <span className="font-bold text-[#141318]">Tip - </span>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
                            massa mi. Aliquam in hendrerit urna. Pellentesque sit amet
                            sapien fringilla, mattis ligula consectetur, ultrices mauris.
                            Maecenas vitae mattis tellus. Nullam quis imperdiet augue.
                          </div>
                        </div>
                      )}

                      {/* STEP 2: TRIP PREFERENCES (Trip Name + Suggested + Group Status/Size + Members Invite & Cards) */}
                      {customTripStep === 2 && (
                        <div className="space-y-4">
                          <h2 className="text-[18px] font-extrabold text-[#141318]">
                            Trip Preferences
                          </h2>

                          {/* Trip Name + Suggested Pill */}
                          <div>
                            <label className="block text-[13.5px] font-bold text-[#3B3C42] mb-2">
                              Trip Name
                            </label>
                            <input
                              type="text"
                              value={ctTripName}
                              onChange={(e) => setCtTripName(e.target.value)}
                              placeholder="Give a Name to your Journey"
                              className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none focus:border-[#F58220]"
                            />
                            <button
                              type="button"
                              onClick={() => setCtTripName('Unraveling Ujjain')}
                              className="mt-1.5 text-[11.5px] text-[#8E9099] hover:text-[#EA5B0C] transition-colors"
                            >
                              Suggested: Unraveling Ujjain
                            </button>
                          </div>

                          {/* Group status (Private / Public) */}
                          <div className="flex items-center justify-between gap-3 pt-0.5">
                            <span className="text-[13.5px] font-bold text-[#3B3C42]">
                              Group status
                            </span>
                            <div className="grid grid-cols-2 bg-[#F4F4F6] p-1 rounded-full w-48 shrink-0">
                              {['Private', 'Public'].map((st) => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => setCtGroupStatus(st)}
                                  className={`py-1.5 rounded-full text-[12px] font-medium transition-all ${
                                    ctGroupStatus === st
                                      ? 'bg-white text-[#141318] font-semibold shadow-xs'
                                      : 'text-[#3B3C42] hover:text-[#141318]'
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Group size (- 2 + Any) */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13.5px] font-bold text-[#3B3C42]">
                              Group size
                            </span>

                            <div className="flex items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setCtGroupAny(false);
                                  setCtGroupSize((s) => Math.max(1, s - 1));
                                }}
                                aria-label="Decrease group size"
                                className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-[#555761] font-bold text-base"
                              >
                                −
                              </button>

                              <span className="min-w-[20px] text-center text-[13.5px] font-semibold text-[#141318]">
                                {ctGroupAny ? '∞' : ctGroupSize}
                              </span>

                              <button
                                type="button"
                                onClick={() => {
                                  setCtGroupAny(false);
                                  setCtGroupSize((s) => Math.min(30, s + 1));
                                }}
                                aria-label="Increase group size"
                                className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-[#555761] font-bold text-base"
                              >
                                +
                              </button>

                              <button
                                type="button"
                                onClick={() => setCtGroupAny(!ctGroupAny)}
                                className={`px-6 py-1.5 rounded-full border text-[12px] font-medium transition-colors ${
                                  ctGroupAny
                                    ? 'border-[#F58220] bg-[#FBC490]/35 text-[#141318] font-semibold'
                                    : 'border-gray-200 bg-white text-[#141318] hover:border-[#F58220]'
                                }`}
                              >
                                Any
                              </button>
                            </div>
                          </div>

                          {/* Members Invite Input + Horizontal Member Cards */}
                          <div className="pt-0.5">
                            <label className="block text-[13.5px] font-bold text-[#3B3C42] mb-2">
                              Members
                            </label>

                            <div className="flex items-center gap-2 mb-3">
                              <input
                                type="text"
                                value={ctInviteUsername}
                                onChange={(e) => setCtInviteUsername(e.target.value)}
                                placeholder="Enter  Username"
                                className="flex-1 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none focus:border-[#F58220]"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const clean = ctInviteUsername.trim();
                                  if (!clean) {
                                    showToast('Enter a username to invite');
                                    return;
                                  }
                                  setCtMembersList((prev) => [
                                    ...prev,
                                    {
                                      id: `ctm-${Date.now()}`,
                                      name: clean.replace(/^@/, ''),
                                      handle: clean.startsWith('@')
                                        ? clean
                                        : `@${clean}`,
                                      isLeader: false,
                                      avatar:
                                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80'
                                    }
                                  ]);
                                  setCtInviteUsername('');
                                  showToast(`Invited ${clean} to trip!`);
                                }}
                                style={{
                                  background:
                                    'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                                }}
                                className="px-5 py-2.5 rounded-xl text-white text-[12.5px] font-bold shadow-xs shrink-0"
                              >
                                Invite
                              </button>
                            </div>

                            {/* Horizontal Member Cards */}
                            <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                              {ctMembersList.map((member) => {
                                const isConnected = !!ctConnectedMembers[member.id];
                                return (
                                  <div
                                    key={member.id}
                                    className="relative w-[114px] h-[168px] rounded-2xl overflow-hidden shrink-0 shadow-xs bg-gray-900"
                                  >
                                    <img
                                      src={member.avatar}
                                      alt={member.name}
                                      className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                                    <button
                                      type="button"
                                      onClick={() =>
                                        setCtMembersList((prev) =>
                                          prev.filter((m) => m.id !== member.id)
                                        )
                                      }
                                      aria-label="Remove member"
                                      className="absolute top-2 right-2 text-white/90 hover:text-white"
                                    >
                                      <X className="w-3.5 h-3.5 stroke-[2.4]" />
                                    </button>

                                    <div className="absolute inset-x-2 bottom-2 text-white">
                                      <div className="flex items-end justify-between gap-1 mb-1.5">
                                        <div className="min-w-0">
                                          <div className="text-[11px] font-bold leading-tight truncate">
                                            {member.name}
                                          </div>
                                          <div className="text-[8.5px] text-white/80 truncate">
                                            {member.handle}
                                          </div>
                                        </div>

                                        {member.isLeader && (
                                          <svg
                                            width="18"
                                            height="14"
                                            viewBox="0 0 20 16"
                                            fill="none"
                                            className="shrink-0 mb-0.5"
                                          >
                                            <path
                                              d="M2 13L1 4L6 8L10 2L14 8L19 4L18 13H2ZM2 15H18V16H2V15Z"
                                              fill="#FFFFFF"
                                            />
                                          </svg>
                                        )}
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() => {
                                          setCtConnectedMembers((prev) => ({
                                            ...prev,
                                            [member.id]: !prev[member.id]
                                          }));
                                          showToast(
                                            isConnected
                                              ? 'Disconnected'
                                              : `Connected with ${member.name}!`
                                          );
                                        }}
                                        className={`w-full py-1 rounded-full text-[10px] font-semibold transition-colors ${
                                          isConnected
                                            ? 'bg-[#F58220] text-white'
                                            : 'bg-white text-[#141318] hover:bg-orange-50'
                                        }`}
                                      >
                                        {isConnected ? 'Connected' : 'Connect'}
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 3: BUDGET + ALLOCATION SLIDERS + LAVENDER TIP BOX */}
                      {customTripStep === 3 && (
                        <div className="space-y-4">
                          <h2 className="text-[18px] font-extrabold text-[#141318]">
                            Budget
                          </h2>

                          {/* Total Budget (Per Head) */}
                          <div>
                            <label className="block text-[13.5px] font-bold text-[#3B3C42] mb-2">
                              Total Budget (Per Head)
                            </label>

                            <div className="px-3.5 py-3 rounded-xl border border-gray-200 bg-white flex items-center">
                              <span className="text-[13.5px] font-medium text-[#141318] mr-0.5">
                                ₹
                              </span>
                              <input
                                type="text"
                                value={ctBudget.toLocaleString('en-IN')}
                                onChange={(e) => {
                                  const raw = parseInt(
                                    e.target.value.replace(/[^0-9]/g, ''),
                                    10
                                  );
                                  if (!Number.isNaN(raw)) {
                                    setCtBudget(Math.min(200000, Math.max(2000, raw)));
                                  } else {
                                    setCtBudget(2000);
                                  }
                                }}
                                className="w-full bg-transparent text-[13.5px] font-medium text-[#141318] focus:outline-none"
                              />
                            </div>

                            {/* Main Orange-Track Range Slider */}
                            <div className="mt-3.5 px-1">
                              <div className="relative h-6 flex items-center">
                                <div className="w-full h-2 rounded-full bg-gray-300 overflow-hidden">
                                  <div
                                    style={{ width: `${ctMainSliderPct}%` }}
                                    className="h-full bg-[#F27D24] rounded-full"
                                  />
                                </div>

                                <input
                                  type="range"
                                  min={0}
                                  max={100}
                                  value={ctMainSliderPct}
                                  onChange={(e) =>
                                    setCtBudget(
                                      sliderPctToBudget(Number(e.target.value))
                                    )
                                  }
                                  aria-label="Custom Trip Budget Per Head"
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                                />

                                <div
                                  style={{
                                    left: `calc(${ctMainSliderPct}% - 11px)`
                                  }}
                                  className="absolute w-[22px] h-[22px] rounded-full bg-white border-[2.5px] border-[#4B1D8C] shadow pointer-events-none z-10"
                                />
                              </div>

                              <div className="relative flex items-start justify-between text-[10px] text-[#555761] mt-1">
                                <div className="flex flex-col items-center">
                                  <span className="text-[7px] text-gray-300 leading-none">
                                    ▲
                                  </span>
                                  <span className="mt-0.5">2K</span>
                                </div>
                                <div className="flex flex-col items-center ml-12">
                                  <span className="text-[7px] text-gray-300 leading-none">
                                    ▲
                                  </span>
                                  <span className="mt-0.5">20K</span>
                                </div>
                                <div className="flex flex-col items-center">
                                  <span className="text-[7px] text-[#F27D24] leading-none">
                                    ▲
                                  </span>
                                  <span className="mt-0.5 font-medium text-[#3B3C42]">
                                    60K
                                  </span>
                                  <span className="text-[9.5px] text-[#555761] leading-tight">
                                    Recommended
                                  </span>
                                </div>
                                <div className="flex flex-col items-center">
                                  <span className="text-[7px] text-gray-300 leading-none">
                                    ▲
                                  </span>
                                  <span className="mt-0.5">2L</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Allocation 5 Category Sliders */}
                          <div className="pt-1">
                            <h3 className="text-[13.5px] font-bold text-[#3B3C42] mb-2.5">
                              Allocation
                            </h3>

                            <div className="space-y-3">
                              {Object.entries(ctBudgetAlloc).map(([cat, amount]) => {
                                const catPct = Math.min(
                                  100,
                                  Math.max(5, Math.round((amount / 30000) * 100))
                                );
                                return (
                                  <div
                                    key={cat}
                                    className="grid grid-cols-[108px_1fr_58px] items-center gap-2.5"
                                  >
                                    <span className="text-[12.5px] text-[#6E717A] truncate">
                                      {cat}
                                    </span>

                                    <div className="relative h-4 flex items-center">
                                      <div className="w-full h-1.5 rounded-full bg-gray-200 overflow-hidden">
                                        <div
                                          style={{ width: `${catPct}%` }}
                                          className="h-full bg-[#F27D24] rounded-full"
                                        />
                                      </div>

                                      <input
                                        type="range"
                                        min={1000}
                                        max={30000}
                                        step={1000}
                                        value={amount}
                                        onChange={(e) =>
                                          setCtBudgetAlloc((prev) => ({
                                            ...prev,
                                            [cat]: Number(e.target.value)
                                          }))
                                        }
                                        aria-label={`${cat} budget allocation`}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                                      />

                                      <div
                                        style={{
                                          left: `calc(${catPct}% - 7px)`
                                        }}
                                        className="absolute w-3.5 h-3.5 rounded-full bg-white border-[2px] border-[#4B1D8C] shadow-xs pointer-events-none z-10"
                                      />
                                    </div>

                                    <span className="text-right text-[12px] font-medium text-[#6E717A]">
                                      ₹{amount.toLocaleString('en-IN')}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Soft Lavender Tip Box */}
                          <div className="rounded-xl bg-[#EDE7F6] px-4 py-3.5 text-[11.5px] leading-relaxed text-[#3B3C42]">
                            <span className="font-bold text-[#141318]">Tip - </span>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
                            massa mi. Aliquam in hendrerit urna. Pellentesque sit amet
                            sapien fringilla, mattis ligula consectetur, ultrices mauris.
                            Maecenas vitae mattis tellus. Nullam quis imperdiet augue.
                          </div>
                        </div>
                      )}

                      {/* STEP 4: ACTIVITY PREFERENCES (Preferred Activities Pills + Journey Pacing Photo Cards + Tip Box) */}
                      {customTripStep === 4 && (
                        <div className="space-y-4">
                          <h2 className="text-[18px] font-extrabold text-[#141318]">
                            Activity Preferences
                          </h2>

                          {/* Preferred Activities Tag Pills */}
                          <div>
                            <label className="block text-[13.5px] font-bold text-[#3B3C42] mb-2.5">
                              Preferred Activities
                            </label>
                            <div className="flex flex-wrap gap-2">
                              {[
                                'Adventure',
                                'Culture',
                                'Food',
                                'Nature',
                                'History',
                                'Photography',
                                'Wildlife',
                                'Shopping',
                                'Heritage',
                                'Camping',
                                'Trekking',
                                'Wellness',
                                'Nightlife'
                              ].map((tag) => {
                                const picked = ctSelectedThemes.includes(tag);
                                return (
                                  <button
                                    key={tag}
                                    type="button"
                                    onClick={() =>
                                      setCtSelectedThemes((prev) =>
                                        prev.includes(tag)
                                          ? prev.filter((t) => t !== tag)
                                          : [...prev, tag]
                                      )
                                    }
                                    className={`px-3.5 py-1.5 rounded-full border text-[11.5px] font-medium transition-colors ${
                                      picked
                                        ? 'bg-[#F58220] border-[#F58220] text-white font-semibold'
                                        : 'border-gray-200 bg-white text-[#555761] hover:border-[#F58220]'
                                    }`}
                                  >
                                    {tag}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Journey Pacing (3 Vertical Photo Cards) */}
                          <div>
                            <label className="block text-[13.5px] font-bold text-[#3B3C42] mb-2.5">
                              Journey Pacing
                            </label>

                            <div className="grid grid-cols-3 gap-2.5">
                              {[
                                {
                                  id: 'Slow & Relaxed',
                                  label: 'Slow &\nRelaxed',
                                  image:
                                    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80'
                                },
                                {
                                  id: 'Balanced',
                                  label: 'Balanced',
                                  image:
                                    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=500&q=80'
                                },
                                {
                                  id: 'Action Packed',
                                  label: 'Action\nPacked',
                                  image:
                                    'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=500&q=80'
                                }
                              ].map((paceCard) => {
                                const isActivePace = ctJourneyPacing === paceCard.id;
                                return (
                                  <button
                                    key={paceCard.id}
                                    type="button"
                                    onClick={() => setCtJourneyPacing(paceCard.id)}
                                    className={`relative h-[132px] rounded-xl overflow-hidden text-center transition-all ${
                                      isActivePace
                                        ? 'ring-2 ring-[#F58220] shadow-md scale-[1.01]'
                                        : 'opacity-90 hover:opacity-100'
                                    }`}
                                  >
                                    <img
                                      src={paceCard.image}
                                      alt={paceCard.id}
                                      className={`w-full h-full object-cover transition-all duration-300 ${
                                        isActivePace ? 'grayscale-0' : 'grayscale'
                                      }`}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                    <span className="absolute inset-x-1.5 bottom-2.5 text-[12px] font-bold text-white leading-tight whitespace-pre-line">
                                      {paceCard.label}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Soft Lavender Tip Box */}
                          <div className="rounded-xl bg-[#EDE7F6] px-4 py-3.5 text-[11.5px] leading-relaxed text-[#3B3C42]">
                            <span className="font-bold text-[#141318]">Tip - </span>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
                            massa mi. Aliquam in hendrerit urna. Pellentesque sit amet
                            sapien fringilla, mattis ligula consectetur, ultrices mauris.
                            Maecenas vitae mattis tellus. Nullam quis imperdiet augue.
                          </div>
                        </div>
                      )}

                      {/* STEP 5: BOOKINGS (Accommodation / Transport / Activities + Search + Cards) */}
                      {customTripStep === 5 && (
                        <div className="space-y-3.5">
                          <h2 className="text-[18px] font-extrabold text-[#141318]">
                            Bookings
                          </h2>

                          {/* 3-Tab Segmented Switcher: Accommodation | Transport | Activities */}
                          <div className="grid grid-cols-3 bg-[#F4F4F6] p-1 rounded-full">
                            {['Accommodation', 'Transport', 'Activities'].map((tab) => {
                              const active = ctBookingSubTab === tab;
                              return (
                                <button
                                  key={tab}
                                  type="button"
                                  onClick={() => setCtBookingSubTab(tab)}
                                  className={`py-2 rounded-full text-[11.5px] font-medium transition-all ${
                                    active
                                      ? 'bg-white text-[#141318] font-semibold shadow-xs'
                                      : 'text-[#3B3C42] hover:text-[#141318]'
                                  }`}
                                >
                                  {tab}
                                </button>
                              );
                            })}
                          </div>

                          {/* Search Accommodations Pill Input */}
                          <div className="bg-[#F6F6F8] border border-gray-200 rounded-full px-3.5 py-2.5 flex items-center gap-2.5">
                            <Search className="w-4 h-4 text-[#555761] shrink-0" />
                            <input
                              type="text"
                              value={ctBookingSearch}
                              onChange={(e) => setCtBookingSearch(e.target.value)}
                              placeholder="Search Accommodations"
                              className="w-full bg-transparent text-[12.5px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                            />
                          </div>

                          {/* SUB-TAB 1: ACCOMMODATION */}
                          {ctBookingSubTab === 'Accommodation' && (
                            <div className="space-y-3.5">
                              {bookingAccommodations.map((stay) => {
                                const isSelected = !!ctSelectedBookings[stay.id];
                                return (
                                  <div
                                    key={stay.id}
                                    className="bg-white rounded-2xl overflow-hidden shadow-xs border border-gray-100"
                                  >
                                    <div className="h-[164px] w-full overflow-hidden">
                                      <img
                                        src={stay.image}
                                        alt={stay.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>

                                    <div className="p-3.5">
                                      <div className="flex items-start justify-between gap-2">
                                        <div>
                                          <h3 className="text-[13.5px] font-bold text-[#141318]">
                                            {stay.name}
                                          </h3>
                                          <p className="text-[11px] text-[#6E717A] mt-0.5">
                                            {stay.address}
                                          </p>
                                        </div>

                                        <div className="text-right">
                                          <div className="flex items-center justify-end gap-0.5">
                                            {[1, 2, 3, 4, 5].map((s) => (
                                              <Star
                                                key={s}
                                                className={`w-3.5 h-3.5 ${
                                                  s <= stay.rating
                                                    ? 'fill-[#FBBF24] text-[#FBBF24]'
                                                    : 'fill-gray-300 text-gray-300'
                                                }`}
                                              />
                                            ))}
                                          </div>
                                          <div className="text-[9.5px] text-gray-400 line-through mt-1">
                                            {stay.oldPrice}
                                          </div>
                                          <div className="leading-none">
                                            <span className="text-[13.5px] font-extrabold text-[#141318]">
                                              {stay.price}
                                            </span>
                                            <span className="text-[9.5px] text-[#6E717A]">
                                              {stay.unit}
                                            </span>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="flex items-end justify-between gap-2 mt-2.5">
                                        <div className="flex flex-wrap gap-1.5 max-w-[54%]">
                                          {stay.amenities.map((am) => (
                                            <span
                                              key={am}
                                              className="px-2 py-0.5 rounded border border-gray-200 text-[9.5px] font-medium text-[#3B3C42]"
                                            >
                                              {am}
                                            </span>
                                          ))}
                                        </div>

                                        <div className="flex items-center gap-1.5 shrink-0">
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setBusinessSubTab('reviews');
                                              setScreen('businessProfile');
                                            }}
                                            className="px-3.5 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-[#141318]"
                                          >
                                            Reviews
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setCtSelectedBookings((prev) => ({
                                                ...prev,
                                                [stay.id]: !prev[stay.id]
                                              }));
                                              showToast(
                                                isSelected
                                                  ? `Removed ${stay.name}`
                                                  : `Selected ${stay.name}!`
                                              );
                                            }}
                                            className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                              isSelected
                                                ? 'bg-[#F27D24] text-white'
                                                : 'bg-[#D1D5DB] text-[#141318] hover:bg-[#F27D24] hover:text-white'
                                            }`}
                                          >
                                            {isSelected ? 'Selected' : 'Select'}
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* SUB-TAB 2: TRANSPORT (IndiGo Airlines Flight + Vande Bharat Express Train) */}
                          {ctBookingSubTab === 'Transport' && (
                            <div className="space-y-3.5">
                              {/* Flight Card: IndiGo Airlines */}
                              <div className="bg-white rounded-2xl overflow-hidden shadow-xs border border-gray-100">
                                <div className="h-[132px] w-full overflow-hidden">
                                  <img
                                    src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80"
                                    alt="IndiGo Airlines"
                                    className="w-full h-full object-cover"
                                  />
                                </div>

                                <div className="p-3.5">
                                  <div className="flex items-start justify-between gap-2">
                                    <div>
                                      <h3 className="text-[13.5px] font-bold text-[#141318]">
                                        IndiGo Airlines
                                      </h3>
                                      <select
                                        value={ctFlightClass}
                                        onChange={(e) => setCtFlightClass(e.target.value)}
                                        aria-label="Flight Class"
                                        className="mt-1.5 px-2.5 py-1 rounded-md border border-gray-200 bg-white text-[10.5px] font-medium text-[#3B3C42] focus:outline-none"
                                      >
                                        <option value="Business Class">
                                          Business Class
                                        </option>
                                        <option value="Economy">Economy</option>
                                        <option value="Flexi Plus">Flexi Plus</option>
                                      </select>
                                    </div>

                                    {/* BOM -> 1hr 30min -> GOI Route */}
                                    <div className="flex items-center gap-2 text-center">
                                      <div>
                                        <div className="text-[13.5px] font-extrabold text-[#3B3C42]">
                                          BOM
                                        </div>
                                        <div className="text-[9px] text-[#6E717A] leading-tight">
                                          Mumbai
                                          <br />
                                          10:15 AM
                                        </div>
                                      </div>

                                      <div className="flex flex-col items-center">
                                        <div className="flex items-center gap-1 text-[#8E9099]">
                                          <span className="w-3 h-[1px] bg-gray-300" />
                                          <Plane className="w-3.5 h-3.5 text-[#8E9099]" />
                                          <span className="w-3 h-[1px] bg-gray-300" />
                                        </div>
                                        <span className="text-[8.5px] text-[#6E717A] mt-0.5">
                                          1hr 30min
                                        </span>
                                      </div>

                                      <div>
                                        <div className="text-[13.5px] font-extrabold text-[#3B3C42]">
                                          GOI
                                        </div>
                                        <div className="text-[9px] text-[#6E717A] leading-tight">
                                          Goa
                                          <br />
                                          11:45 AM
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="border-t border-dashed border-gray-200 my-2.5" />

                                  <div className="flex items-center justify-between">
                                    <div className="leading-tight">
                                      <span className="block text-[9.5px] text-gray-400 line-through">
                                        ₹9500
                                      </span>
                                      <span className="text-[13.5px] font-extrabold text-[#141318]">
                                        ₹8500
                                      </span>
                                    </div>

                                    <div className="flex items-center gap-2 text-[11px] font-semibold text-[#555761]">
                                      <span className="w-4 h-[1px] bg-gray-300" />
                                      <span>AB123</span>
                                      <span className="w-4 h-[1px] bg-gray-300" />
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => {
                                        setCtSelectedBookings((prev) => ({
                                          ...prev,
                                          'ind-ab123': !prev['ind-ab123']
                                        }));
                                        showToast(
                                          ctSelectedBookings['ind-ab123']
                                            ? 'Flight unselected'
                                            : 'IndiGo AB123 Selected!'
                                        );
                                      }}
                                      className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                        ctSelectedBookings['ind-ab123']
                                          ? 'bg-[#F27D24] text-white'
                                          : 'bg-[#D1D5DB] text-[#141318]'
                                      }`}
                                    >
                                      {ctSelectedBookings['ind-ab123']
                                        ? 'Selected'
                                        : 'Select'}
                                    </button>
                                  </div>
                                </div>
                              </div>

                              {/* Train Card: Vande Bharat Express */}
                              <div className="bg-white rounded-2xl overflow-hidden shadow-xs border border-gray-100">
                                <div className="h-[132px] w-full overflow-hidden">
                                  <img
                                    src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=80"
                                    alt="Vande Bharat Express"
                                    className="w-full h-full object-cover"
                                  />
                                </div>

                                <div className="p-3.5">
                                  <div className="flex items-start justify-between gap-2">
                                    <div>
                                      <h3 className="text-[13.5px] font-bold text-[#141318]">
                                        Vande Bharat Express
                                      </h3>
                                      <select
                                        value={ctTrainClass}
                                        onChange={(e) => setCtTrainClass(e.target.value)}
                                        aria-label="Train Class"
                                        className="mt-1.5 px-2.5 py-1 rounded-md border border-gray-200 bg-white text-[10.5px] font-medium text-[#3B3C42] focus:outline-none"
                                      >
                                        <option value="AC Tier 2">AC Tier 2</option>
                                        <option value="Executive Chair">
                                          Executive Chair
                                        </option>
                                        <option value="AC Tier 3">AC Tier 3</option>
                                      </select>
                                    </div>

                                    <div className="flex items-center gap-2 text-center">
                                      <div>
                                        <div className="text-[13.5px] font-extrabold text-[#3B3C42]">
                                          BOM
                                        </div>
                                        <div className="text-[9px] text-[#6E717A] leading-tight">
                                          Mumbai
                                          <br />
                                          10:15 AM
                                        </div>
                                      </div>

                                      <div className="flex flex-col items-center">
                                        <span className="text-[11px] text-[#3B3C42]">
                                          🚆
                                        </span>
                                        <span className="text-[8.5px] text-[#6E717A] mt-0.5">
                                          4hr 30min
                                        </span>
                                      </div>

                                      <div>
                                        <div className="text-[13.5px] font-extrabold text-[#3B3C42]">
                                          GOI
                                        </div>
                                        <div className="text-[9px] text-[#6E717A] leading-tight">
                                          Goa
                                          <br />
                                          02:45 PM
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="border-t border-dashed border-gray-200 my-2.5" />

                                  <div className="flex items-center justify-between">
                                    <div className="leading-tight">
                                      <span className="block text-[9.5px] text-gray-400 line-through">
                                        ₹7200
                                      </span>
                                      <span className="text-[13.5px] font-extrabold text-[#141318]">
                                        ₹6500
                                      </span>
                                    </div>

                                    <div className="flex items-center gap-2 text-[11px] font-semibold text-[#555761]">
                                      <span className="w-4 h-[1px] bg-gray-300" />
                                      <span>VB204</span>
                                      <span className="w-4 h-[1px] bg-gray-300" />
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => {
                                        setCtSelectedBookings((prev) => ({
                                          ...prev,
                                          'vb-204': !prev['vb-204']
                                        }));
                                        showToast(
                                          ctSelectedBookings['vb-204']
                                            ? 'Train unselected'
                                            : 'Vande Bharat Express Selected!'
                                        );
                                      }}
                                      className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                        ctSelectedBookings['vb-204']
                                          ? 'bg-[#F27D24] text-white'
                                          : 'bg-[#D1D5DB] text-[#141318]'
                                      }`}
                                    >
                                      {ctSelectedBookings['vb-204']
                                        ? 'Selected'
                                        : 'Select'}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* SUB-TAB 3: ACTIVITIES (Dudhsagar Waterfall Card) */}
                          {ctBookingSubTab === 'Activities' && (
                            <div className="space-y-3.5">
                              {[
                                {
                                  id: 'bk-dudhsagar',
                                  name: 'Dudhsagar Waterfall',
                                  address: 'Gandhi Nagar, Rishikesh',
                                  rating: 4,
                                  price: '₹500/',
                                  unit: 'person',
                                  duration: 'Duration: Full Day',
                                  image:
                                    'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80'
                                }
                              ].map((act) => {
                                const isSelected = !!ctSelectedBookings[act.id];
                                return (
                                  <div
                                    key={act.id}
                                    className="bg-white rounded-2xl overflow-hidden shadow-xs border border-gray-100"
                                  >
                                    <div className="h-[172px] w-full overflow-hidden">
                                      <img
                                        src={act.image}
                                        alt={act.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>

                                    <div className="p-3.5">
                                      <div className="flex items-start justify-between gap-2">
                                        <div>
                                          <h3 className="text-[14px] font-bold text-[#141318]">
                                            {act.name}
                                          </h3>
                                          <p className="text-[11px] text-[#6E717A] mt-0.5">
                                            {act.address}
                                          </p>
                                        </div>

                                        <div className="text-right">
                                          <div className="flex items-center justify-end gap-0.5">
                                            {[1, 2, 3, 4, 5].map((s) => (
                                              <Star
                                                key={s}
                                                className={`w-3.5 h-3.5 ${
                                                  s <= act.rating
                                                    ? 'fill-[#FBBF24] text-[#FBBF24]'
                                                    : 'fill-gray-300 text-gray-300'
                                                }`}
                                              />
                                            ))}
                                          </div>
                                          <div className="mt-1.5 leading-none">
                                            <span className="text-[13.5px] font-extrabold text-[#141318]">
                                              {act.price}
                                            </span>
                                            <span className="text-[9.5px] text-[#6E717A]">
                                              {act.unit}
                                            </span>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="flex items-center justify-between mt-3">
                                        <span className="text-[11.5px] font-medium text-[#2D2E33]">
                                          {act.duration}
                                        </span>

                                        <div className="flex items-center gap-2">
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setBusinessSubTab('reviews');
                                              setScreen('businessProfile');
                                            }}
                                            className="px-4 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-[#141318]"
                                          >
                                            Reviews
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setCtSelectedBookings((prev) => ({
                                                ...prev,
                                                [act.id]: !prev[act.id]
                                              }));
                                              showToast(
                                                isSelected
                                                  ? `Removed ${act.name}`
                                                  : `Added ${act.name}!`
                                              );
                                            }}
                                            className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                              isSelected
                                                ? 'bg-[#F27D24] text-white'
                                                : 'bg-[#D1D5DB] text-[#141318] hover:bg-[#F27D24] hover:text-white'
                                            }`}
                                          >
                                            {isSelected ? 'Selected ✓' : 'Select'}
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Bottom Footer Row for Steps 1 to 4: "<" Back Button + Wide Saffron "Next" Button */}
                      {customTripStep < 5 && (
                        <div className="pt-5 flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              if (customTripStep > 1) {
                                setCustomTripStep(customTripStep - 1);
                              } else {
                                setShowQuickTripExitModal(true);
                              }
                            }}
                            aria-label="Previous step"
                            className="w-11 h-11 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-[#141318] shrink-0"
                          >
                            <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setCustomTripStep(customTripStep + 1)}
                            style={{
                              background:
                                'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                            }}
                            className="flex-1 h-11 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                          >
                            Next
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Floating Bottom Pill Bar for Step 5: "<" + Interactive "Slide to Create Trip >>" */}
                    {customTripStep === 5 && (
                      <div className="absolute bottom-5 inset-x-4 z-30 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCustomTripStep(4)}
                          aria-label="Back to Activity Preferences"
                          className="w-11 h-11 rounded-full bg-white shadow-[0_6px_22px_rgba(0,0,0,0.14)] border border-gray-100 flex items-center justify-center text-[#141318] shrink-0"
                        >
                          <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
                        </button>

                        <div
                          onClick={() => handleSaveCustomTrip('Confirmed')}
                          className="relative flex-1 h-14 rounded-full bg-[#F2F2F4] shadow-[0_8px_26px_rgba(0,0,0,0.15)] border border-white flex items-center justify-center px-3 cursor-pointer overflow-hidden select-none"
                        >
                          {/* Subtle Orange Fill Progress */}
                          <div
                            style={{ width: `${ctSlideProgress}%` }}
                            className="absolute inset-y-0 left-0 bg-[#F58220]/20 pointer-events-none"
                          />

                          {/* Interactive Range Input to Drag Slide to Create Trip */}
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={ctSlideProgress}
                            onChange={(e) => {
                              const v = Number(e.target.value);
                              setCtSlideProgress(v);
                              if (v >= 82) {
                                handleSaveCustomTrip('Confirmed');
                              }
                            }}
                            onMouseUp={() => {
                              if (ctSlideProgress < 82) setCtSlideProgress(0);
                            }}
                            onTouchEnd={() => {
                              if (ctSlideProgress < 82) setCtSlideProgress(0);
                            }}
                            aria-label="Slide to Create Trip"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                          />

                          {/* Circular Saffron Airplane Thumb */}
                          <div
                            style={{
                              left: `calc(6px + ${ctSlideProgress * 0.72}%)`
                            }}
                            className="absolute w-11 h-11 rounded-full bg-[#F28C28] text-white flex items-center justify-center shadow-md pointer-events-none z-10 transition-all duration-75"
                          >
                            <Plane className="w-5 h-5 fill-white text-white" />
                          </div>

                          <span className="text-[13px] font-medium text-[#141318] pl-8">
                            Slide to Create Trip &gt;&gt;
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Exit Confirmation Dialog: "Save current trip before going to homepage?" */}
                    {showQuickTripExitModal && (
                      <div
                        onClick={() => setShowQuickTripExitModal(false)}
                        className="absolute inset-0 z-50 bg-black/50 backdrop-blur-[2.5px] flex items-center justify-center px-4"
                      >
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="w-full bg-white rounded-2xl px-4 py-7 shadow-2xl text-center"
                        >
                          <h3 className="text-[15.5px] font-semibold text-[#141318] leading-snug mb-5">
                            Save current trip before going to
                            <br />
                            homepage?
                          </h3>

                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                setShowQuickTripExitModal(false);
                                handleSaveCustomTrip('Draft');
                              }}
                              style={{
                                background:
                                  'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                              }}
                              className="py-2.5 px-2 rounded-xl text-white text-[12px] font-bold shadow-sm active:scale-[0.99] transition-transform"
                            >
                              Save as Draft
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setShowQuickTripExitModal(false);
                                setActiveTab('trips');
                                setScreen('home');
                              }}
                              className="py-2.5 px-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[12px] font-medium text-[#8E9099]"
                            >
                              Don&apos;t Save as Draft
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

            {/* ============================================================
                SCREEN 5O: TRIP SUMMARY & AI ROUTE MAP ("Trip to Rishikesh")
            ============================================================ */}
            {screen === 'tripSummary' && (
              <div className="relative flex-1 flex flex-col bg-[#F4F4F6] overflow-hidden -mt-10">
                {/* ==========================================================
                    MODE A: SUMMARY ITINERARY TIMELINE LIST VIEW
                ========================================================== */}
                {summaryViewMode === 'list' && (
                  <>
                    {/* Royal Purple Header with Underlined "Summary" + Trip Meta + 3 White Pills */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                      }}
                      className="relative pt-11 pb-4 px-4 text-white overflow-hidden shrink-0"
                    >
                      <svg
                        className="absolute -left-6 top-2 w-36 h-36 opacity-15 pointer-events-none"
                        viewBox="0 0 120 120"
                        fill="none"
                      >
                        <circle cx="60" cy="60" r="42" stroke="#FFFFFF" strokeWidth="2" />
                        <circle cx="60" cy="60" r="56" stroke="#FFFFFF" strokeWidth="1.2" />
                      </svg>
                      <svg
                        className="absolute right-0 top-0 w-32 h-32 opacity-15 pointer-events-none"
                        viewBox="0 0 120 120"
                        fill="none"
                      >
                        <path
                          d="M68 62L92 38L104 42L84 68L108 92L100 100L76 78L52 98L48 86L68 62Z"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                      </svg>

                      {/* Top Bar: Back Chevron + Centered Underlined "Summary" */}
                      <div className="relative z-10 flex items-center justify-between mb-3.5">
                        <button
                          type="button"
                          onClick={() => {
                            setCustomTripStep(5);
                            setScreen('customTrip');
                          }}
                          aria-label="Back to Bookings"
                          className="p-1 -ml-1 text-white hover:opacity-80"
                        >
                          <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                        </button>

                        <div className="flex-1 mx-4 text-center border-b border-white/35 pb-1.5">
                          <h1 className="text-[16.5px] font-bold tracking-tight">
                            Summary
                          </h1>
                        </div>

                        <div className="w-6" />
                      </div>

                      {/* Trip Title & Subtitle */}
                      <div className="relative z-10">
                        <h2 className="text-[19px] font-semibold tracking-tight leading-tight">
                          {summaryTripTitle}
                        </h2>
                        <p className="text-[11px] text-white/80 mt-0.5">
                          3D/2N • 2 Travelers • 14-18 Sept
                        </p>

                        {/* 3 White Rounded Count Pills */}
                        <div className="flex items-center gap-2 mt-3">
                          {['3 Hotels', '2 Flights', '4 Activites'].map((pill) => (
                            <span
                              key={pill}
                              className="px-3 py-1 rounded-lg bg-white text-[#141318] text-[10.5px] font-semibold shadow-2xs"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* White Day Selector Tabs Bar ("Sun 14 Sept", "Mon 15 Sept", "Tue 16 Sept", "+ Add More") */}
                    <div className="bg-white px-4 pt-2.5 pb-1.5 border-b border-gray-200 flex items-center justify-between shrink-0">
                      {summaryDays.map((d, idx) => {
                        const active = summaryDayTab === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSummaryDayTab(idx)}
                            className={`flex flex-col items-center pb-1 border-b-2 transition-colors ${
                              active
                                ? 'border-[#F27D24] text-[#F27D24]'
                                : 'border-transparent text-[#141318] hover:text-[#F27D24]'
                            }`}
                          >
                            <span className="text-[13px] font-bold leading-tight">
                              {d.dayLabel}
                            </span>
                            <span
                              className={`text-[10.5px] mt-0.5 ${
                                active ? 'text-[#F27D24] font-semibold' : 'text-[#555761]'
                              }`}
                            >
                              {d.dateLabel}
                            </span>
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => {
                          if (summaryDays.length < 5) {
                            const nextNum = 14 + summaryDays.length;
                            const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
                            setSummaryDays((prev) => [
                              ...prev,
                              {
                                dayLabel: dayNames[prev.length % dayNames.length],
                                mapDayLabel: `Day ${prev.length + 1}`,
                                dateLabel: `${nextNum} Sept`
                              }
                            ]);
                            setSummaryDayTab(summaryDays.length);
                            showToast(`Added ${nextNum} Sept to itinerary!`);
                          } else {
                            showToast('All 5 itinerary days added');
                          }
                        }}
                        className="flex flex-col items-center pb-1 text-[#141318] hover:text-[#F27D24]"
                      >
                        <Plus className="w-4 h-4 stroke-[2.2]" />
                        <span className="text-[10.5px] font-medium mt-0.5">
                          Add More
                        </span>
                      </button>
                    </div>

                    {/* Scrollable Day-by-Day Itinerary Timeline */}
                    <div className="flex-1 overflow-y-auto px-3.5 pt-3.5 pb-24 space-y-3 scrollbar-none">
                      {/* 1. BOARDING-PASS STYLE FLIGHT CARD ("Indigo Airlines Flight") */}
                      <div className="relative bg-white rounded-2xl shadow-2xs border border-gray-100 flex items-stretch overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=400&q=80"
                          alt="Indigo Airlines Flight"
                          className="w-24 h-24 object-cover shrink-0"
                        />

                        <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
                          <div>
                            <h3 className="text-[13.5px] font-bold text-[#141318] leading-tight truncate">
                              Indigo Airlines Flight
                            </h3>
                            <p className="text-[10.5px] text-[#6E717A] mt-0.5">
                              07:00 AM - 08:00 AM
                            </p>
                          </div>

                          <div className="text-[11px] font-medium text-[#2D2E33] tracking-wide">
                            AB123 | BOM-GOI
                          </div>
                        </div>

                        {/* Right Ticket Perforation Notch */}
                        <div className="relative w-8 border-l border-dashed border-gray-300 flex items-center justify-center shrink-0">
                          <span className="w-3.5 h-3.5 rounded-full bg-[#F4F4F6] absolute -top-2 -left-[7.5px]" />
                          <span className="w-3.5 h-3.5 rounded-full bg-[#F4F4F6] absolute -bottom-2 -left-[7.5px]" />
                        </div>
                      </div>

                      {/* 2. HOTEL CARD ("Rishikesh Guest House") */}
                      <div className="bg-white rounded-2xl shadow-2xs border border-gray-100 flex items-stretch overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80"
                          alt="Rishikesh Guest House"
                          className="w-24 h-24 object-cover shrink-0"
                        />

                        <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
                          <div>
                            <h3 className="text-[13.5px] font-bold text-[#141318] leading-tight truncate">
                              Rishikesh Guest House
                            </h3>
                            <p className="text-[10.5px] text-[#6E717A] mt-0.5">
                              09:00 AM - 10:00 AM
                            </p>
                          </div>

                          <div className="flex items-center gap-1 text-[10.5px] text-[#6E717A]">
                            <MapPin className="w-3.5 h-3.5 text-[#6E717A]" />
                            <span>30min - 3km</span>
                          </div>
                        </div>
                      </div>

                      {/* 3. ACTIVITY CARD ("Breakfast at Casa café") + NESTED CHECKLIST */}
                      <div className="space-y-2.5">
                        <div className="bg-white rounded-2xl shadow-2xs border border-gray-100 flex items-stretch overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=400&q=80"
                            alt="Breakfast at Casa café"
                            className="w-24 h-24 object-cover shrink-0"
                          />

                          <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
                            <div>
                              <h3 className="text-[13.5px] font-bold text-[#141318] leading-tight truncate">
                                Breakfast at Casa café
                              </h3>
                              <p className="text-[10.5px] text-[#6E717A] mt-0.5">
                                09:00 AM - 10:00 AM
                              </p>
                            </div>

                            <div className="flex items-center gap-1 text-[10.5px] text-[#6E717A]">
                              <MapPin className="w-3.5 h-3.5 text-[#6E717A]" />
                              <span>30min - 3km</span>
                            </div>
                          </div>
                        </div>

                        {/* Indented Checklist Card with Dashed Timeline Branch */}
                        <div className="relative pl-16">
                          {/* Vertical & Horizontal Dashed Connector */}
                          <div className="absolute left-11 -top-2.5 bottom-4 w-[1px] border-l border-dashed border-gray-300" />
                          <div className="absolute left-11 top-8 w-5 h-[1px] border-t border-dashed border-gray-300" />

                          <div className="bg-white rounded-2xl p-3.5 shadow-2xs border border-gray-100">
                            <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#141318] mb-2.5">
                              <Pencil className="w-3.5 h-3.5 text-[#6E717A]" />
                              <span>Checklist</span>
                            </div>

                            <div className="space-y-2">
                              {summaryChecklist.map((item) => (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() =>
                                    setSummaryChecklist((prev) =>
                                      prev.map((c) =>
                                        c.id === item.id
                                          ? { ...c, checked: !c.checked }
                                          : c
                                      )
                                    )
                                  }
                                  className="w-full flex items-center gap-2.5 text-left"
                                >
                                  <span
                                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                                      item.checked
                                        ? 'bg-[#EA5B0C]'
                                        : 'border border-gray-300 bg-white'
                                    }`}
                                  />
                                  <span className="text-[11px] font-medium text-[#2D2E33]">
                                    {item.text}
                                  </span>
                                </button>
                              ))}

                              {/* Add new item inline input */}
                              <div className="flex items-center gap-2.5 pt-0.5">
                                <span className="w-3.5 h-3.5 rounded-full border border-gray-300 bg-white shrink-0" />
                                <input
                                  type="text"
                                  value={newSummaryCheckText}
                                  onChange={(e) => setNewSummaryCheckText(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (
                                      e.key === 'Enter' &&
                                      newSummaryCheckText.trim()
                                    ) {
                                      e.preventDefault();
                                      setSummaryChecklist((prev) => [
                                        ...prev,
                                        {
                                          id: `sc-${Date.now()}`,
                                          text: newSummaryCheckText.trim(),
                                          checked: false
                                        }
                                      ]);
                                      setNewSummaryCheckText('');
                                    }
                                  }}
                                  placeholder="Add new item"
                                  className="w-full bg-transparent text-[11px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 4. ACTIVITY CARD ("Nature Walk") + NESTED PRODUCT SUGGESTION ("Backpack - 40L") */}
                      <div className="space-y-2.5">
                        <div className="bg-white rounded-2xl shadow-2xs border border-gray-100 flex items-stretch overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80"
                            alt="Nature Walk"
                            className="w-24 h-24 object-cover shrink-0"
                          />

                          <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
                            <div>
                              <h3 className="text-[13.5px] font-bold text-[#141318] leading-tight truncate">
                                Nature Walk
                              </h3>
                              <p className="text-[10.5px] text-[#6E717A] mt-0.5">
                                07:00 AM - 08:00 AM
                              </p>
                            </div>

                            <div className="flex items-center gap-1 text-[10.5px] text-[#6E717A]">
                              <MapPin className="w-3.5 h-3.5 text-[#6E717A]" />
                              <span>30min - 3km</span>
                            </div>
                          </div>
                        </div>

                        {/* Indented Gear Suggestion Card ("Suggested for This activity") */}
                        <div className="relative pl-16">
                          <div className="absolute left-11 -top-2.5 bottom-4 w-[1px] border-l border-dashed border-gray-300" />
                          <div className="absolute left-11 top-10 w-5 h-[1px] border-t border-dashed border-gray-300" />

                          <div className="bg-white rounded-2xl p-3 shadow-2xs border border-gray-100">
                            <div className="text-[10.5px] font-semibold text-[#141318] mb-2">
                              Suggested for This activity
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="w-16 h-16 rounded-xl bg-[#A5A6C8]/45 p-1.5 flex items-center justify-center shrink-0">
                                <img
                                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=300&q=80"
                                  alt="Backpack - 40L"
                                  className="w-full h-full object-cover rounded-lg"
                                />
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="text-[12px] font-semibold text-[#141318] truncate">
                                  Backpack - 40L
                                </div>
                                <div className="text-[10.5px] text-[#6E717A] mb-1.5">
                                  ₹1,400/-
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    showToast('Backpack - 40L added to trip gear!')
                                  }
                                  className="w-full py-1 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[10.5px] font-medium text-[#141318]"
                                >
                                  Shop now
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 5. EVENING HOTEL CHECK-IN CARD ("Rishikesh Guest House") */}
                      <div className="bg-white rounded-2xl shadow-2xs border border-gray-100 flex items-stretch overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80"
                          alt="Rishikesh Guest House"
                          className="w-24 h-24 object-cover shrink-0"
                        />

                        <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
                          <div>
                            <h3 className="text-[13.5px] font-bold text-[#141318] leading-tight truncate">
                              Rishikesh Guest House
                            </h3>
                            <p className="text-[10.5px] text-[#6E717A] mt-0.5">
                              09:00 AM - 10:00 AM
                            </p>
                          </div>

                          <div className="flex items-center gap-1 text-[10.5px] text-[#6E717A]">
                            <MapPin className="w-3.5 h-3.5 text-[#6E717A]" />
                            <span>30min - 3km</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Floating Purple Map Toggle FAB + Bottom Saffron "Continue" CTA */}
                    <button
                      type="button"
                      onClick={() => setSummaryViewMode('map')}
                      aria-label="Open Route Map View"
                      className="absolute right-4 bottom-20 z-30 w-12 h-12 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white shadow-lg flex items-center justify-center active:scale-95 transition-transform"
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                        <line x1="9" y1="3" x2="9" y2="18" />
                        <line x1="15" y1="6" x2="15" y2="21" />
                      </svg>
                    </button>

                    <div className="absolute bottom-4 inset-x-4 z-20">
                      <button
                        type="button"
                        onClick={() => {
                          setShowPaymentOptionsSheet(false);
                          setScreen('tripBookingsCheckout');
                        }}
                        style={{
                          background:
                            'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                        }}
                        className="w-full py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                      >
                        Continue
                      </button>
                    </div>
                  </>
                )}

                {/* ==========================================================
                    MODE B: SUMMARY INTERACTIVE ROUTE MAP & AI PATH OPTIMIZER
                ========================================================== */}
                {summaryViewMode === 'map' && (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden">
                    {/* Royal Purple Header with Day 1 / Day 2 / Day 3 / + Add More */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                      }}
                      className="relative pt-11 pb-3 px-4 text-white overflow-hidden shrink-0"
                    >
                      <div className="relative z-10 flex items-center justify-between mb-3.5">
                        <button
                          type="button"
                          onClick={() => setSummaryViewMode('list')}
                          aria-label="Back to Itinerary List"
                          className="p-1 -ml-1 text-white hover:opacity-80"
                        >
                          <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                        </button>

                        <div className="flex-1 mx-4 text-center border-b border-white/35 pb-1.5">
                          <h1 className="text-[16.5px] font-bold tracking-tight">
                            Summary
                          </h1>
                        </div>

                        <div className="w-6" />
                      </div>

                      {/* Day Tabs inside Purple Header */}
                      <div className="relative z-10 flex items-center justify-between px-1">
                        {summaryDays.map((d, idx) => {
                          const active = summaryDayTab === idx;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setSummaryDayTab(idx)}
                              className={`flex flex-col items-center pb-1 border-b-2 transition-colors ${
                                active
                                  ? 'border-white text-white'
                                  : 'border-transparent text-white/75 hover:text-white'
                              }`}
                            >
                              <span className="text-[12.5px] font-bold leading-tight">
                                {d.mapDayLabel}
                              </span>
                              <span className="text-[10px] mt-0.5">{d.dateLabel}</span>
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => {
                            if (summaryDays.length < 5) {
                              const nextNum = 14 + summaryDays.length;
                              const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
                              setSummaryDays((prev) => [
                                ...prev,
                                {
                                  dayLabel: dayNames[prev.length % dayNames.length],
                                  mapDayLabel: `Day ${prev.length + 1}`,
                                  dateLabel: `${nextNum} Sept`
                                }
                              ]);
                              setSummaryDayTab(summaryDays.length);
                            }
                          }}
                          className="flex flex-col items-center pb-1 text-white/90 hover:text-white"
                        >
                          <Plus className="w-4 h-4 stroke-[2.2]" />
                          <span className="text-[10px] font-medium mt-0.5">
                            Add More
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Interactive Rishikesh Route Map Canvas */}
                    <div className="relative flex-1 bg-[#EFECE4] overflow-hidden">
                      <svg viewBox="0 0 380 420" className="w-full h-full">
                        <rect width="380" height="420" fill="#EFECE4" />
                        {/* Green Herbal Garden Zone */}
                        <path d="M235 0H380V170L275 130L235 0Z" fill="#D5E8C8" />
                        {/* Chandrabhaga River & Ganges Channel */}
                        <path
                          d="M0 170C85 185 170 210 265 215L380 220V250L250 245C160 238 80 212 0 198V170Z"
                          fill="#93C5FD"
                        />
                        {/* Main Roads */}
                        <path
                          d="M210 55L245 120L195 195L125 275L75 360"
                          stroke="#60A5FA"
                          strokeWidth="7"
                          fill="none"
                        />
                        <path
                          d="M40 165L190 215L360 265"
                          stroke="#FFFFFF"
                          strokeWidth="7"
                          fill="none"
                        />
                        <path
                          d="M245 120L325 180L355 310"
                          stroke="#FFFFFF"
                          strokeWidth="6"
                          fill="none"
                        />

                        {/* Orange Route Polyline Connecting Pins A -> B -> C */}
                        <polyline
                          points={
                            aiPathOptimized
                              ? '190,110 118,325 252,205'
                              : '190,110 216,155 178,208 210,235 252,205 178,208 118,325'
                          }
                          fill="none"
                          stroke="#EA5B0C"
                          strokeWidth="3.2"
                          strokeLinejoin="round"
                        />

                        {/* Map Place Labels */}
                        <text x="14" y="24" fontSize="11" fill="#4B5563" fontWeight="600">
                          Shiv Mandir
                        </text>
                        <text x="236" y="20" fontSize="11" fill="#15803D" fontWeight="600">
                          Herbal Garden
                        </text>
                        <text x="14" y="96" fontSize="9.5" fill="#6B7280" fontWeight="700">
                          VYAS COLONY
                        </text>
                        <text x="112" y="168" fontSize="9.5" fill="#6B7280" fontWeight="700">
                          DHALWALA
                        </text>
                        <text
                          x="62"
                          y="182"
                          fontSize="9"
                          fill="#4B5563"
                          transform="rotate(14 62 182)"
                        >
                          Shridev Suman Marg
                        </text>
                        <text x="86" y="286" fontSize="12" fill="#B91C1C" fontWeight="800">
                          Rishikesh
                        </text>
                        <text x="92" y="300" fontSize="11" fill="#B91C1C" fontWeight="700">
                          ऋषिकेश
                        </text>
                        <text x="208" y="336" fontSize="10.5" fill="#4B5563" fontWeight="600">
                          Rishikesh bus station
                        </text>

                        {/* Highway 34 Shields */}
                        <rect x="336" y="138" width="22" height="14" rx="4" fill="#FACC15" />
                        <text x="341" y="148" fontSize="9" fill="#141318" fontWeight="800">
                          34
                        </text>
                        <rect x="64" y="328" width="22" height="14" rx="4" fill="#FACC15" />
                        <text x="69" y="338" fontSize="9" fill="#141318" fontWeight="800">
                          34
                        </text>
                      </svg>

                      {/* Top-Left Saffron "AI" Optimizer Button + Tooltip Callout */}
                      <div className="absolute top-3 left-3.5 z-20 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setAiPathOptimized(!aiPathOptimized);
                            showToast(
                              !aiPathOptimized
                                ? 'AI optimized path — saved 25 mins!'
                                : 'Restored original route order'
                            );
                          }}
                          style={{
                            background:
                              'linear-gradient(135deg, #F58220 0%, #EA5B0C 100%)'
                          }}
                          className="w-12 h-12 rounded-full text-white text-[17px] font-extrabold shadow-lg flex items-center justify-center active:scale-95 transition-transform shrink-0"
                        >
                          AI
                        </button>

                        <div className="bg-white/95 backdrop-blur-xs rounded-lg px-3 py-1.5 shadow-md border border-gray-100 text-[10px] font-medium text-[#3B3C42] leading-tight max-w-[140px]">
                          {aiPathOptimized
                            ? 'AI Path Optimized! (-25 mins)'
                            : 'Click this button to optimize path'}
                        </div>
                      </div>

                      {/* Circular Photo Waypoint Markers (A, B, C) */}
                      {summaryWaypoints.map((wp) => (
                        <div
                          key={wp.id}
                          style={{ left: `${wp.x}%`, top: `${wp.y}%` }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
                        >
                          <div className="relative">
                            <img
                              src={wp.image}
                              alt={wp.name}
                              className="w-14 h-14 rounded-full object-cover border-2 border-[#3B126E] shadow-md bg-white"
                            />
                            <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#EA5B0C] text-white text-[10px] font-extrabold flex items-center justify-center shadow">
                              {wp.code}
                            </span>
                          </div>
                          <span className="mt-1 px-1.5 py-0.5 rounded bg-white/85 text-[9.5px] font-bold text-[#141318] text-center leading-tight max-w-[82px] shadow-2xs">
                            {wp.name}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Bottom White Trip Sheet + Waypoint Connector Strip + Purple List FAB */}
                    <div className="relative bg-white px-4 pt-4 pb-5 border-t border-gray-200 shrink-0">
                      {/* Floating Purple List View Button */}
                      <button
                        type="button"
                        onClick={() => setSummaryViewMode('list')}
                        aria-label="Switch to Itinerary List View"
                        className="absolute right-4 -top-6 z-20 w-12 h-12 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white shadow-lg flex items-center justify-center active:scale-95 transition-transform"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="8" y1="6" x2="21" y2="6" />
                          <line x1="8" y1="12" x2="21" y2="12" />
                          <line x1="8" y1="18" x2="21" y2="18" />
                          <line x1="3" y1="6" x2="3.01" y2="6" />
                          <line x1="3" y1="12" x2="3.01" y2="12" />
                          <line x1="3" y1="18" x2="3.01" y2="18" />
                        </svg>
                      </button>

                      <h2 className="text-[18px] font-semibold text-[#141318] leading-tight">
                        {summaryTripTitle}
                      </h2>
                      <p className="text-[11px] text-[#6E717A] mt-0.5">
                        3D/2N • 2 Travelers • 14-18 Sept
                      </p>

                      {/* 3 Outlined Count Pills */}
                      <div className="flex items-center gap-2 mt-2.5 mb-3.5">
                        {['3 Hotels', '2 Flights', '4 Activites'].map((pill) => (
                          <span
                            key={pill}
                            className="px-3 py-1 rounded-lg border border-gray-200 bg-white text-[#141318] text-[10.5px] font-medium"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>

                      {/* Horizontal Connected Waypoint Strip (A — B — C — +) */}
                      <div className="flex items-start justify-between gap-1 overflow-x-auto pb-1 scrollbar-none">
                        {summaryWaypoints.map((wp, idx) => (
                          <React.Fragment key={wp.id}>
                            <div className="flex flex-col items-center text-center w-16 shrink-0">
                              <div className="relative">
                                <img
                                  src={wp.image}
                                  alt={wp.name}
                                  className="w-[52px] h-[52px] rounded-full object-cover border border-[#3B126E]"
                                />
                                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#EA5B0C] text-white text-[9px] font-extrabold flex items-center justify-center">
                                  {wp.code}
                                </span>
                              </div>
                              <span className="text-[9.5px] font-medium text-[#3B3C42] leading-tight mt-1.5 line-clamp-2">
                                {wp.name}
                              </span>
                            </div>

                            {idx < summaryWaypoints.length - 1 && (
                              <div className="w-4 h-[1px] bg-gray-300 mt-6 shrink-0" />
                            )}
                          </React.Fragment>
                        ))}

                        <div className="w-4 h-[1px] bg-gray-300 mt-6 shrink-0" />

                        {/* Outlined Orange "+" Add Stop Circle */}
                        <button
                          type="button"
                          onClick={() => {
                            if (summaryWaypoints.length < 4) {
                              setSummaryWaypoints((prev) => [
                                ...prev,
                                {
                                  id: `wp-d-${Date.now()}`,
                                  code: 'D',
                                  name: 'Laxman Jhula',
                                  image:
                                    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=300&q=80',
                                  x: 46,
                                  y: 58
                                }
                              ]);
                              showToast('Added Laxman Jhula stop (D) to map!');
                            } else {
                              showToast('Waypoint D already added');
                            }
                          }}
                          aria-label="Add waypoint stop"
                          className="w-[52px] h-[52px] rounded-full border-[1.5px] border-[#F27D24] bg-white hover:bg-orange-50 flex items-center justify-center text-[#F27D24] shrink-0"
                        >
                          <Plus className="w-5 h-5 stroke-[2.2]" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================
                SCREEN 5P: BOOKINGS & EXPENSES SUMMARY + PAYMENT OPTIONS SHEET
            ============================================================ */}
            {screen === 'tripBookingsCheckout' &&
              (() => {
                const creditsDiscount = useTripCredits ? 500 : 0;
                const baseTotal = 29500;
                const payableAmount = baseTotal - creditsDiscount;

                const handleConfirmTripBooking = (paymentLabel) => {
                  const displayTripName =
                    ctTripName.trim() ||
                    (summaryTripTitle === 'Trip to Rishikesh'
                      ? 'Weekend at Rishikesh'
                      : summaryTripTitle);

                  if (useTripCredits) {
                    setWalletCoinsBalance((prev) => Math.max(0, prev - 500));
                  }

                  setCreatedTripSuccessName(displayTripName);
                  setMyUpcomingTripsList((prev) => {
                    const alreadyExists = prev.some((t) => t.title === displayTripName);
                    if (alreadyExists) return prev;
                    return [
                      {
                        id: `mytrip-paid-${Date.now()}`,
                        status: 'Confirmed',
                        location: 'Rishikesh, Uttarakhand',
                        title: displayTripName,
                        tags: ['Adventure', 'Nature'],
                        dateRange: '14 Sept 2025 - 18 Sept 2025',
                        duration: '3D/2N',
                        time: '03:00PM',
                        image:
                          'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80'
                      },
                      ...prev
                    ];
                  });
                  setMyUpcomingIndex(0);
                  setShowPaymentOptionsSheet(false);
                  setScreen('tripSuccess');
                  showToast(`${paymentLabel} confirmed!`);
                };

                return (
                  <div className="relative flex-1 flex flex-col bg-[#F4F4F6] overflow-hidden -mt-10">
                    {/* Royal Purple Header ("Bookings" + Trip Meta + 3 Count Pills) */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                      }}
                      className="relative pt-11 pb-4 px-4 text-white overflow-hidden shrink-0"
                    >
                      <svg
                        className="absolute -left-6 top-2 w-36 h-36 opacity-15 pointer-events-none"
                        viewBox="0 0 120 120"
                        fill="none"
                      >
                        <circle cx="60" cy="60" r="42" stroke="#FFFFFF" strokeWidth="2" />
                        <circle cx="60" cy="60" r="56" stroke="#FFFFFF" strokeWidth="1.2" />
                      </svg>
                      <svg
                        className="absolute right-0 top-0 w-32 h-32 opacity-15 pointer-events-none"
                        viewBox="0 0 120 120"
                        fill="none"
                      >
                        <path
                          d="M68 62L92 38L104 42L84 68L108 92L100 100L76 78L52 98L48 86L68 62Z"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                      </svg>

                      {/* Top Bar: Back Chevron + Centered Underlined "Bookings" */}
                      <div className="relative z-10 flex items-center justify-between mb-3.5">
                        <button
                          type="button"
                          onClick={() => setScreen('tripSummary')}
                          aria-label="Back to Trip Summary"
                          className="p-1 -ml-1 text-white hover:opacity-80"
                        >
                          <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                        </button>

                        <div className="flex-1 mx-4 text-center border-b border-white/35 pb-1.5">
                          <h1 className="text-[16.5px] font-bold tracking-tight">
                            Bookings
                          </h1>
                        </div>

                        <div className="w-6" />
                      </div>

                      {/* Trip Title & Subtitle */}
                      <div className="relative z-10">
                        <h2 className="text-[19px] font-semibold tracking-tight leading-tight">
                          {summaryTripTitle}
                        </h2>
                        <p className="text-[11px] text-white/80 mt-0.5">
                          3D/2N • 2 Travelers • 14-18 Sept
                        </p>

                        {/* 3 White Rounded Count Pills */}
                        <div className="flex items-center gap-2 mt-3">
                          {['3 Hotels', '2 Flights', '4 Activites'].map((pill) => (
                            <span
                              key={pill}
                              className="px-3 py-1 rounded-lg bg-white text-[#141318] text-[10.5px] font-semibold shadow-2xs"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Scrollable Expenses Summary Card */}
                    <div className="flex-1 overflow-y-auto px-3.5 pt-3.5 pb-24 scrollbar-none">
                      <div className="bg-white rounded-2xl p-4 shadow-xs border border-gray-100">
                        <h3 className="text-[15.5px] font-bold text-[#141318] pb-2.5 border-b border-gray-200">
                          Expenses Summary
                        </h3>

                        <div className="space-y-3.5 pt-3 text-[12px]">
                          {/* Accommodation */}
                          <div>
                            <div className="text-[12.5px] font-semibold text-[#141318] mb-1">
                              Accommodation
                            </div>
                            <div className="flex items-center justify-between text-[#555761] py-0.5">
                              <span>Rishikesh Guest House</span>
                              <span>₹12,000/-</span>
                            </div>
                            <div className="flex items-center justify-between text-[#555761] py-0.5">
                              <span>Royal Hotel</span>
                              <span>₹10,000/-</span>
                            </div>
                          </div>

                          {/* Transport */}
                          <div>
                            <div className="text-[12.5px] font-semibold text-[#141318] mb-1">
                              Transport
                            </div>
                            <div className="flex items-center justify-between text-[#555761] py-0.5">
                              <span>Indigo Airlines [BOM-GOI]</span>
                              <span>₹10,000/-</span>
                            </div>
                            <div className="flex items-center justify-between text-[#555761] py-0.5">
                              <span>Vande Bharat Express [GOI-BOM]</span>
                              <span>₹1,400/-</span>
                            </div>
                          </div>

                          {/* Activities */}
                          <div>
                            <div className="text-[12.5px] font-semibold text-[#141318] mb-1">
                              Activities
                            </div>
                            <div className="flex items-center justify-between text-[#555761] py-0.5">
                              <span>Skydiving</span>
                              <span>₹4,000/-</span>
                            </div>
                          </div>

                          {/* Items */}
                          <div>
                            <div className="text-[12.5px] font-semibold text-[#141318] mb-1">
                              Items
                            </div>
                            <div className="flex items-center justify-between text-[#555761] py-0.5">
                              <span>Hoodie</span>
                              <span>₹1,200/-</span>
                            </div>
                          </div>

                          {/* GST Row with Top & Bottom Dividers */}
                          <div className="py-2.5 border-t border-b border-gray-200 flex items-center justify-between text-[#555761]">
                            <span>GST</span>
                            <span>₹500/-</span>
                          </div>

                          {/* Total & Credits Used */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[13px] font-bold text-[#141318]">
                              <span>Total</span>
                              <span>₹{baseTotal.toLocaleString('en-IN')}/-</span>
                            </div>
                            <div className="flex items-center justify-between text-[#555761]">
                              <span>Credits used</span>
                              <span>
                                {creditsDiscount > 0 ? `-₹${creditsDiscount}/-` : '₹0/-'}
                              </span>
                            </div>
                          </div>

                          {/* Payable Amount Row */}
                          <div className="pt-2.5 border-t border-gray-200 flex items-center justify-between">
                            <span className="text-[13px] font-bold text-[#141318]">
                              Payable Amount
                            </span>
                            <span className="text-[16px] font-extrabold text-[#F27D24]">
                              ₹{payableAmount.toLocaleString('en-IN')}/-
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sticky White Bottom Checkout Bar ("12,500k • Use Credits?" + "Proceed to Payment") */}
                    <div className="absolute bottom-0 inset-x-0 z-20 bg-white border-t border-gray-200 px-4 pt-3 pb-4 flex items-center justify-between gap-3">
                      <div className="shrink-0">
                        <div className="flex items-center gap-1">
                          <span className="text-[15.5px] font-semibold text-[#555761] leading-none">
                            {walletCoinsBalance.toLocaleString('en-IN')}
                          </span>
                          <span className="w-4 h-4 rounded-full bg-[#F27D24] text-white text-[9.5px] font-black flex items-center justify-center">
                            k
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setUseTripCredits(!useTripCredits)}
                          className="flex items-center gap-1.5 mt-1.5 text-left"
                        >
                          <span
                            className={`w-3.5 h-3.5 rounded-[3px] flex items-center justify-center transition-colors ${
                              useTripCredits
                                ? 'bg-[#F27D24] text-white'
                                : 'border border-gray-300 bg-white'
                            }`}
                          >
                            {useTripCredits && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </span>
                          <span className="text-[11px] font-medium text-[#3B3C42]">
                            Use Credits?
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowPaymentOptionsSheet(true)}
                        style={{
                          background:
                            'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                        }}
                        className="flex-1 py-3 rounded-xl text-white text-[13px] font-bold shadow-md active:scale-[0.99] transition-transform"
                      >
                        Proceed to Payment
                      </button>
                    </div>

                    {/* Payment Tier Bottom Sheet Overlay ("Minimum Payment" / "Partial Payment" / "Full Payment") */}
                    {showPaymentOptionsSheet && (
                      <div
                        onClick={() => setShowPaymentOptionsSheet(false)}
                        className="absolute inset-0 z-50 bg-black/50 backdrop-blur-[2.5px] flex flex-col justify-end"
                      >
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="bg-white rounded-t-[28px] px-4 pt-6 pb-16 shadow-2xl space-y-2.5"
                        >
                          {/* 1. Minimum Payment */}
                          <button
                            type="button"
                            onClick={() => handleConfirmTripBooking('Minimum Payment')}
                            className="w-full py-2.5 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex flex-col items-center justify-center text-center transition-colors"
                          >
                            <span className="text-[13px] font-bold text-[#141318] leading-tight">
                              ₹15,500/-
                            </span>
                            <span className="text-[10.5px] text-[#3B3C42] mt-0.5">
                              Minimum Payment
                            </span>
                          </button>

                          {/* 2. Partial Payment */}
                          <button
                            type="button"
                            onClick={() => handleConfirmTripBooking('Partial Payment')}
                            className="w-full py-2.5 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex flex-col items-center justify-center text-center transition-colors"
                          >
                            <span className="text-[13px] font-bold text-[#141318] leading-tight">
                              ₹15,500-{payableAmount.toLocaleString('en-IN')}/-
                            </span>
                            <span className="text-[10.5px] text-[#3B3C42] mt-0.5">
                              Partial Payment
                            </span>
                          </button>

                          {/* 3. Full Payment (Saffron Orange Gradient Button) */}
                          <button
                            type="button"
                            onClick={() => handleConfirmTripBooking('Full Payment')}
                            style={{
                              background:
                                'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                            }}
                            className="w-full py-2.5 px-4 rounded-xl text-white flex flex-col items-center justify-center text-center shadow-md active:scale-[0.99] transition-transform"
                          >
                            <span className="text-[13px] font-bold leading-tight">
                              ₹{payableAmount.toLocaleString('en-IN')}/-
                            </span>
                            <span className="text-[10.5px] text-white/95 mt-0.5">
                              Full Payment
                            </span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

            {/* ============================================================
                SCREEN 5Q: TRIP CREATED SUCCESSFULLY CONFIRMATION SCREEN
            ============================================================ */}
            {screen === 'tripSuccess' && (
              <div className="relative flex-1 flex flex-col bg-[#F6F6F8] overflow-hidden -mt-10">
                {/* Royal Purple Header ("< Store") */}
                <div
                  style={{
                    background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                  }}
                  className="relative pt-11 pb-4 px-4 text-white flex items-center gap-2 overflow-hidden shrink-0"
                >
                  <svg
                    className="absolute -left-6 top-2 w-36 h-36 opacity-15 pointer-events-none"
                    viewBox="0 0 120 120"
                    fill="none"
                  >
                    <circle cx="60" cy="60" r="42" stroke="#FFFFFF" strokeWidth="2" />
                    <circle cx="60" cy="60" r="56" stroke="#FFFFFF" strokeWidth="1.2" />
                  </svg>

                  <button
                    type="button"
                    onClick={() => setScreen('tripBookingsCheckout')}
                    aria-label="Back to Bookings"
                    className="relative z-10 p-1 -ml-1 text-white hover:opacity-80"
                  >
                    <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                  </button>

                  <h1 className="relative z-10 text-[20px] font-bold tracking-tight">
                    Store
                  </h1>
                </div>

                {/* Main Confirmation Body */}
                <div className="flex-1 flex flex-col justify-between px-5 pt-7 pb-6">
                  {/* Top Emerald Scalloped Checkmark Badge + "Trip Created Successfully" */}
                  <div className="flex items-center justify-center gap-3.5">
                    <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 64 64" className="w-14 h-14">
                        <path
                          d="M32 3C35.8 3 38.6 6.2 42.2 7.3C45.8 8.4 49.9 7.3 52.8 9.8C55.7 12.3 55.6 16.5 57.5 19.8C59.4 23.1 63 25.4 63 29.2C63 33 59.4 35.3 57.5 38.6C55.6 41.9 55.7 46.1 52.8 48.6C49.9 51.1 45.8 50 42.2 51.1C38.6 52.2 35.8 55.4 32 55.4C28.2 55.4 25.4 52.2 21.8 51.1C18.2 50 14.1 51.1 11.2 48.6C8.3 46.1 8.4 41.9 6.5 38.6C4.6 35.3 1 33 1 29.2C1 25.4 4.6 23.1 6.5 19.8C8.4 16.5 8.3 12.3 11.2 9.8C14.1 7.3 18.2 8.4 21.8 7.3C25.4 6.2 28.2 3 32 3Z"
                          fill="#22C55E"
                        />
                      </svg>
                      <Check className="w-7 h-7 text-white stroke-[3.5] absolute -mt-1" />
                    </div>

                    <h2 className="text-[21px] font-extrabold text-[#141318] leading-[1.2]">
                      Trip Created
                      <br />
                      Successfully
                    </h2>
                  </div>

                  {/* Center Custom Vector Travel Illustration (Peach Circle + Airplane + Traveler with Orange Suitcase) */}
                  <div className="my-auto flex flex-col items-center">
                    <svg
                      viewBox="0 0 320 270"
                      className="w-full max-w-[290px] h-auto mx-auto"
                      fill="none"
                    >
                      <defs>
                        <linearGradient
                          id="tripSuccessPeach"
                          x1="160"
                          y1="20"
                          x2="160"
                          y2="245"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0%" stopColor="#F5D3B3" />
                          <stop offset="100%" stopColor="#F6F6F8" stopOpacity="0.2" />
                        </linearGradient>
                      </defs>

                      {/* Warm Peach Circle Backdrop */}
                      <circle cx="160" cy="134" r="112" fill="url(#tripSuccessPeach)" />

                      {/* Commercial Airplane Flying Up-Right */}
                      <g transform="translate(46, 56) rotate(-14)">
                        {/* Fuselage */}
                        <path
                          d="M6 22C18 16 62 12 88 18C94 19.5 96 23 90 25C68 30 22 28 6 22Z"
                          fill="#D4D4D8"
                        />
                        <path
                          d="M12 23C34 25 68 25 90 23C86 27 42 29 12 23Z"
                          fill="#6B7280"
                        />
                        {/* Tail Fin */}
                        <path d="M12 19L4 6L18 17Z" fill="#3F3F46" />
                        {/* Upper & Lower Wings */}
                        <path d="M44 17L28 4L38 4L58 16Z" fill="#3F3F46" />
                        <path d="M48 25L68 42L78 41L60 25Z" fill="#3F3F46" />
                        {/* Engine */}
                        <rect x="44" y="25" width="12" height="5" rx="2.5" fill="#27272A" />
                        {/* Cabin Windows */}
                        <circle cx="34" cy="20" r="1" fill="#3F3F46" />
                        <circle cx="40" cy="20" r="1" fill="#3F3F46" />
                        <circle cx="46" cy="20" r="1" fill="#3F3F46" />
                        <circle cx="52" cy="20" r="1" fill="#3F3F46" />
                        <circle cx="58" cy="20" r="1" fill="#3F3F46" />
                        <circle cx="64" cy="20" r="1" fill="#3F3F46" />
                        <circle cx="70" cy="20" r="1" fill="#3F3F46" />
                        {/* Cockpit */}
                        <path d="M82 18.5L89 20.5L82 21.5Z" fill="#27272A" />
                      </g>

                      {/* Traveler Walking Right Pulling Orange Carry-On Suitcase */}
                      <g transform="translate(92, 68)">
                        {/* Suitcase Handle */}
                        <line
                          x1="34"
                          y1="82"
                          x2="44"
                          y2="56"
                          stroke="#3B364C"
                          strokeWidth="2.5"
                        />
                        <line
                          x1="44"
                          y1="86"
                          x2="54"
                          y2="60"
                          stroke="#3B364C"
                          strokeWidth="2.5"
                        />
                        <line
                          x1="44"
                          y1="56"
                          x2="54"
                          y2="60"
                          stroke="#3B364C"
                          strokeWidth="3"
                        />

                        {/* Orange Suitcase Body */}
                        <g transform="translate(14, 76) rotate(14)">
                          <rect
                            x="0"
                            y="0"
                            width="42"
                            height="64"
                            rx="7"
                            fill="#F28C28"
                          />
                          <rect
                            x="36"
                            y="2"
                            width="5"
                            height="60"
                            rx="2"
                            fill="#2E2A3B"
                          />
                          <circle cx="8" cy="67" r="3.5" fill="#2E2A3B" />
                          <circle cx="34" cy="67" r="3.5" fill="#2E2A3B" />
                        </g>

                        {/* Traveler Head & Dark Bob Hair */}
                        <circle cx="96" cy="22" r="13" fill="#9E6B6B" />
                        <path
                          d="M84 18C84 6 108 6 112 22C108 21 98 20 92 24C88 26 84 22 84 18Z"
                          fill="#252233"
                        />

                        {/* Back Arm Holding Suitcase Handle */}
                        <path
                          d="M84 42L52 62L48 56L78 36Z"
                          fill="#353145"
                        />
                        <circle cx="48" cy="59" r="4.5" fill="#9E6B6B" />

                        {/* Inner Light Shirt + Navy Blazer */}
                        <path d="M88 38H106L108 76H86L88 38Z" fill="#E4E4E7" />
                        <path
                          d="M80 38C84 35 90 36 92 40L90 88L72 84L80 38Z"
                          fill="#2E2A3B"
                        />
                        <path
                          d="M102 38C108 36 114 40 116 46L114 86L98 86L102 38Z"
                          fill="#2E2A3B"
                        />

                        {/* Front Swinging Arm */}
                        <path
                          d="M110 42L134 76L127 80L104 48Z"
                          fill="#353145"
                        />
                        <circle cx="132" cy="80" r="4.5" fill="#9E6B6B" />

                        {/* Walking Trousers & Shoes */}
                        <path
                          d="M88 76L72 134H83L102 88L122 136H134L112 76H88Z"
                          fill="#252233"
                        />
                        {/* Back Shoe */}
                        <path d="M68 134H84L86 142H64L68 134Z" fill="#252233" />
                        {/* Front Shoe */}
                        <path d="M120 136H136L140 144H120V136Z" fill="#252233" />
                      </g>
                    </svg>

                    <p className="text-center text-[11.5px] text-[#555761] leading-relaxed max-w-[270px] mt-1">
                      Your Trip &ldquo;{createdTripSuccessName}&rdquo; has been created.
                      You can view it in your trips or continue exploring
                    </p>
                  </div>

                  {/* Two Stacked Bottom Action Buttons ("Return Home" + "View Trip") */}
                  <div className="space-y-2.5 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('home');
                        setScreen('home');
                      }}
                      style={{
                        background:
                          'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                      }}
                      className="w-full py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                    >
                      Return Home
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setViewTripSubTab('overview');
                        setViewTripHeroIdx(0);
                        setScreen('viewTrip');
                      }}
                      className="w-full py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[13.5px] font-medium text-[#141318] transition-colors"
                    >
                      View Trip
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 5R: VIEW TRIP DETAIL PAGE ("Unraveling Rishikesh")
            ============================================================ */}
            {screen === 'viewTrip' &&
              (() => {
                const heroGallery = [
                  {
                    id: 'vt-img-1',
                    url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
                    thumb:
                      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=200&q=80'
                  },
                  {
                    id: 'vt-img-2',
                    url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
                    thumb:
                      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=200&q=80'
                  },
                  {
                    id: 'vt-img-3',
                    url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80',
                    thumb:
                      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=200&q=80'
                  },
                  {
                    id: 'vt-img-4',
                    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
                    thumb:
                      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=200&q=80'
                  }
                ];

                const tripHeading =
                  createdTripSuccessName &&
                  createdTripSuccessName !== 'Weekend at Rishikesh'
                    ? createdTripSuccessName
                    : 'Unraveling Rishikesh';

                return (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                    {/* Scrollable Trip Detail Viewport */}
                    <div className="flex-1 overflow-y-auto pb-24 scrollbar-none">
                      {/* Top Full-Bleed Scenic Hero Banner */}
                      <div className="relative h-[296px] w-full">
                        <img
                          src={heroGallery[viewTripHeroIdx].url}
                          alt="Rishikesh, The yoga capital of India"
                          className="w-full h-full object-cover transition-all duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />

                        {/* Top-Left White Back Chevron + Top-Right Notifications, Chat & Profile Icons */}
                        <div className="absolute top-11 inset-x-3.5 z-20 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setScreen('tripSuccess')}
                            aria-label="Back"
                            className="w-8 h-8 rounded-full bg-black/35 text-white flex items-center justify-center backdrop-blur-xs hover:bg-black/50"
                          >
                            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setScreen('notifications')}
                              aria-label="Notifications"
                              className="relative w-8 h-8 rounded-full bg-white/95 text-[#1D162B] flex items-center justify-center shadow-md"
                            >
                              <Bell className="w-4 h-4 stroke-[2.1]" />
                              <span className="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full bg-[#F58220]" />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setChatsViewMode('messages');
                                setSelectedContactIds([]);
                                setScreen('chats');
                              }}
                              aria-label="Chats"
                              className="relative w-8 h-8 rounded-full bg-white/95 text-[#1D162B] flex items-center justify-center shadow-md"
                            >
                              <MessageCircle className="w-4 h-4 stroke-[2.1]" />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setSelectedBuddyProfile(null);
                                setProfileViewMode('own');
                                setScreen('profile');
                              }}
                              aria-label="Open Profile"
                              className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-md"
                            >
                              <img
                                src={profileData.avatarUrl}
                                alt="Profile"
                                className="w-full h-full object-cover"
                              />
                            </button>
                          </div>
                        </div>

                        {/* Right Vertical Stack of 4 Photo Thumbnails (+20 on 4th) */}
                        <div className="absolute top-[86px] right-3 flex flex-col gap-1.5 z-10">
                          {heroGallery.map((item, idx) => {
                            const isSelected = viewTripHeroIdx === idx;
                            const isLast = idx === 3;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => {
                                  if (isLast) {
                                    setLightboxPhoto({
                                      city: 'Rishikesh Gallery (24 Photos)',
                                      caption:
                                        'Rishikesh, The yoga capital of India • Swarg Ashram & Ganges Ghats',
                                      url: item.url
                                    });
                                  } else {
                                    setViewTripHeroIdx(idx);
                                  }
                                }}
                                className={`relative w-11 h-11 rounded-lg overflow-hidden shadow-md transition-all ${
                                  isSelected
                                    ? 'ring-2 ring-white scale-105'
                                    : 'opacity-90 hover:opacity-100'
                                }`}
                              >
                                <img
                                  src={item.thumb}
                                  alt={`Rishikesh preview ${idx + 1}`}
                                  className="w-full h-full object-cover"
                                />
                                {isLast && (
                                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-[10.5px] font-bold">
                                    +20
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Bottom-Left Hero Title, Tagline & 4.8 Rating Stars */}
                        <div className="absolute bottom-8 left-4 right-16 text-white">
                          <h1 className="text-[23px] font-extrabold leading-tight tracking-tight">
                            Rishikesh,
                          </h1>
                          <p className="text-[14.5px] font-medium text-white/95 leading-snug">
                            The yoga capital of India
                          </p>

                          <div className="flex items-center gap-1.5 mt-1.5">
                            <span className="text-[12px] font-semibold text-white/90 mr-0.5">
                              4.8
                            </span>
                            {[1, 2, 3, 4].map((s) => (
                              <Star
                                key={s}
                                className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]"
                              />
                            ))}
                            <Star className="w-3.5 h-3.5 fill-gray-400/75 text-gray-400/75" />
                          </div>
                        </div>
                      </div>

                      {/* Overlapping White Rounded Content Sheet */}
                      <div className="relative z-10 bg-white rounded-t-[24px] -mt-5 px-4 pt-5 space-y-4">
                        {/* Trip Title ("Unraveling Rishikesh"), Meta & Share Icon */}
                        <div className="pb-3.5 border-b border-gray-200">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h2 className="text-[18.5px] font-extrabold text-[#141318] leading-tight">
                                {tripHeading}
                              </h2>
                              <p className="text-[12px] text-[#555761] mt-1">
                                2 Travelers - 3D/2N
                              </p>
                              <p className="text-[12px] text-[#555761] mt-0.5">
                                24 Sept - 28 Sept
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                showToast('Trip itinerary link copied to share!')
                              }
                              aria-label="Share trip"
                              className="p-1.5 text-[#8E9099] hover:text-[#141318]"
                            >
                              <Share2 className="w-4 h-4 stroke-[2.2]" />
                            </button>
                          </div>

                          {/* Outlined Tag Pills ("Adventure", "Spiritual", "Nature", "Yoga") */}
                          <div className="flex flex-wrap items-center gap-1.5 mt-3">
                            {['Adventure', 'Spiritual', 'Nature', 'Yoga'].map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 rounded-lg border border-gray-200 bg-white text-[11px] font-medium text-[#3B3C42]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* SUB-TAB 1: OVERVIEW (Default — Matches Both Figma Screenshots) */}
                        {viewTripSubTab === 'overview' && (
                          <>
                            {/* Discover Rishikesh Description */}
                            <div>
                              <h3 className="text-[14.5px] font-bold text-[#141318] mb-1.5">
                                Discover Rishikesh
                              </h3>
                              <p className="text-[11.5px] text-[#555761] leading-[1.52]">
                                Rishikesh is a city in India&apos;s northern state of
                                Uttarakhand, in the Himalayan foothills beside the Ganges
                                River. The river is considered holy, and the city is
                                renowned as a center for studying yoga and meditation.
                                Temples and ashrams (centers for spiritual studies) line
                                the eastern bank around Swarg Ashram, a traffic-free
                                alcohol-free and vegetarian enclave upstream from
                                Rishikesh town.
                              </p>
                            </div>

                            {/* Your Groupmates Horizontal Cards + "+" Add Card */}
                            <div className="pt-1">
                              <h3 className="text-[14.5px] font-bold text-[#141318] mb-2.5">
                                Your Groupmates
                              </h3>

                              <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                                {viewTripGroupmates.map((member) => {
                                  const isConnected = !!viewTripConnected[member.id];
                                  return (
                                    <div
                                      key={member.id}
                                      className="relative w-[116px] h-[168px] rounded-2xl overflow-hidden shrink-0 shadow-xs bg-gray-900"
                                    >
                                      <img
                                        src={member.avatar}
                                        alt={member.name}
                                        className="w-full h-full object-cover"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                                      {/* Top-Right Close "x" */}
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setViewTripGroupmates((prev) =>
                                            prev.filter((m) => m.id !== member.id)
                                          )
                                        }
                                        aria-label="Remove groupmate"
                                        className="absolute top-2 right-2 text-white/90 hover:text-white"
                                      >
                                        <X className="w-3.5 h-3.5 stroke-[2.4]" />
                                      </button>

                                      <div className="absolute inset-x-2 bottom-2 text-white">
                                        <div className="flex items-end justify-between gap-1 mb-1.5">
                                          <div className="min-w-0">
                                            <div className="text-[11px] font-bold leading-tight truncate">
                                              {member.name}
                                            </div>
                                            <div className="text-[8.5px] text-white/80 truncate">
                                              {member.handle}
                                            </div>
                                          </div>

                                          {member.isLeader && (
                                            <svg
                                              width="18"
                                              height="14"
                                              viewBox="0 0 20 16"
                                              fill="none"
                                              className="shrink-0 mb-0.5"
                                            >
                                              <path
                                                d="M2 13L1 4L6 8L10 2L14 8L19 4L18 13H2ZM2 15H18V16H2V15Z"
                                                fill="#FFFFFF"
                                              />
                                            </svg>
                                          )}
                                        </div>

                                        <button
                                          type="button"
                                          onClick={() => {
                                            setViewTripConnected((prev) => ({
                                              ...prev,
                                              [member.id]: !prev[member.id]
                                            }));
                                            showToast(
                                              isConnected
                                                ? 'Connection removed'
                                                : `Connected with ${member.name}!`
                                            );
                                          }}
                                          className={`w-full py-1 rounded-full text-[10px] font-semibold transition-colors ${
                                            isConnected
                                              ? 'bg-[#F58220] text-white'
                                              : 'bg-white text-[#141318] hover:bg-orange-50'
                                          }`}
                                        >
                                          {isConnected ? 'Connected' : 'Connect'}
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}

                                {/* Outlined "+" Add Groupmate Card */}
                                <button
                                  type="button"
                                  onClick={() => {
                                    setViewTripGroupmates((prev) => [
                                      ...prev,
                                      {
                                        id: `vtg-${Date.now()}`,
                                        name: 'Priya Singh',
                                        handle: '@priya.s',
                                        isLeader: false,
                                        avatar:
                                          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80'
                                      }
                                    ]);
                                    showToast('Added Priya Singh to your trip squad!');
                                  }}
                                  aria-label="Add groupmate"
                                  className="w-[116px] h-[168px] rounded-2xl border border-gray-200 bg-white hover:bg-orange-50/40 flex items-center justify-center shrink-0 transition-colors"
                                >
                                  <Plus className="w-8 h-8 text-[#F27D24] stroke-[2.2]" />
                                </button>
                              </div>
                            </div>

                            {/* Budget Allocation Sliders */}
                            <div className="pt-1">
                              <h3 className="text-[14.5px] font-bold text-[#141318] mb-3">
                                Budget Allocation
                              </h3>

                              <div className="space-y-3">
                                {Object.entries(viewTripBudget).map(([label, amount]) => {
                                  const isTotal = label === 'Total';
                                  const maxVal = isTotal ? 75000 : 30000;
                                  const pct = Math.min(
                                    100,
                                    Math.max(8, Math.round((amount / maxVal) * 100))
                                  );
                                  return (
                                    <div
                                      key={label}
                                      className={`grid grid-cols-[112px_1fr_62px] items-center gap-2.5 ${
                                        isTotal ? 'pb-3 border-b border-gray-200' : ''
                                      }`}
                                    >
                                      <span
                                        className={`text-[13px] truncate ${
                                          isTotal
                                            ? 'font-bold text-[#141318]'
                                            : 'font-normal text-[#6E717A]'
                                        }`}
                                      >
                                        {label}
                                      </span>

                                      <div className="relative h-4 flex items-center">
                                        <div className="w-full h-1.5 rounded-full bg-gray-200 overflow-hidden">
                                          <div
                                            style={{ width: `${pct}%` }}
                                            className="h-full bg-[#F27D24] rounded-full"
                                          />
                                        </div>

                                        <input
                                          type="range"
                                          min={isTotal ? 10000 : 2000}
                                          max={maxVal}
                                          step={1000}
                                          value={amount}
                                          onChange={(e) =>
                                            setViewTripBudget((prev) => ({
                                              ...prev,
                                              [label]: Number(e.target.value)
                                            }))
                                          }
                                          aria-label={`${label} budget`}
                                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                                        />

                                        <div
                                          style={{
                                            left: `calc(${pct}% - 7px)`
                                          }}
                                          className="absolute w-3.5 h-3.5 rounded-full bg-white border-[2px] border-[#4B1D8C] shadow-xs pointer-events-none z-10"
                                        />
                                      </div>

                                      <span
                                        className={`text-right text-[12.5px] ${
                                          isTotal
                                            ? 'font-bold text-[#141318]'
                                            : 'font-medium text-[#6E717A]'
                                        }`}
                                      >
                                        ₹{amount.toLocaleString('en-IN')}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Primary Bottom CTA: "Plan your Rishikesh trip now" */}
                            <div className="pt-3">
                              <button
                                type="button"
                                onClick={() => {
                                  setSummaryTripTitle('Trip to Rishikesh');
                                  setSummaryViewMode('list');
                                  setSummaryDayTab(0);
                                  setScreen('tripSummary');
                                }}
                                style={{
                                  background:
                                    'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                                }}
                                className="w-full py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                              >
                                Plan your Rishikesh trip now
                              </button>
                            </div>
                          </>
                        )}

                        {/* SUB-TAB 2: THINGS TO DO IN RISHIKESH (Checked Square Icon) */}
                        {viewTripSubTab === 'checklist' && (
                          <div className="space-y-3">
                            <h3 className="text-[15px] font-bold text-[#141318]">
                              Things to do in Rishikesh
                            </h3>

                            {/* Staggered 2-Column Masonry Story Cards */}
                            <div className="grid grid-cols-2 gap-2.5 items-start">
                              {/* Left Column */}
                              <div className="space-y-2.5">
                                {[
                                  {
                                    id: 'ttd-1',
                                    image:
                                      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=500&q=80',
                                    imgHeight: 'h-44',
                                    snippet:
                                      'Amazing hidden waterfall trek near Munnar!...',
                                    author: 'Priya Sharma',
                                    handle: '@priyatravels',
                                    avatar:
                                      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
                                  },
                                  {
                                    id: 'ttd-3',
                                    image:
                                      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80',
                                    imgHeight: 'h-56',
                                    snippet:
                                      'tranquility of evening beach walks at Gokarna...',
                                    author: 'Radha Gupta',
                                    handle: '@priyatravels',
                                    avatar:
                                      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
                                  }
                                ].map((card) => (
                                  <div
                                    key={card.id}
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: `${card.author} • Rishikesh`,
                                        caption: card.snippet,
                                        url: card.image
                                      })
                                    }
                                    className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-2xs cursor-pointer group"
                                  >
                                    <div className={`w-full ${card.imgHeight} overflow-hidden`}>
                                      <img
                                        src={card.image}
                                        alt={card.author}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                      />
                                    </div>
                                    <div className="p-2.5">
                                      <p className="text-[11px] font-medium text-[#141318] leading-snug mb-2">
                                        {card.snippet}
                                      </p>
                                      <div className="flex items-center justify-between gap-1.5">
                                        <div className="min-w-0">
                                          <div className="text-[11px] font-bold text-[#141318] truncate">
                                            {card.author}
                                          </div>
                                          <div className="text-[9px] text-[#8E9099] truncate">
                                            {card.handle}
                                          </div>
                                        </div>
                                        <img
                                          src={card.avatar}
                                          alt={card.author}
                                          className="w-7 h-7 rounded-full object-cover shrink-0"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Right Column */}
                              <div className="space-y-2.5">
                                {[
                                  {
                                    id: 'ttd-2',
                                    image:
                                      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80',
                                    imgHeight: 'h-56',
                                    snippet:
                                      'tranquility of evening beach walks at Gokarna...',
                                    author: 'Rohan Sharma',
                                    handle: '@priyatravels',
                                    avatar:
                                      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
                                  },
                                  {
                                    id: 'ttd-4',
                                    image:
                                      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=500&q=80',
                                    imgHeight: 'h-44',
                                    snippet:
                                      'Amazing hidden waterfall trek near Munnar!...',
                                    author: 'Ravi Tripathi',
                                    handle: '@priyatravels',
                                    avatar:
                                      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'
                                  }
                                ].map((card) => (
                                  <div
                                    key={card.id}
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: `${card.author} • Rishikesh`,
                                        caption: card.snippet,
                                        url: card.image
                                      })
                                    }
                                    className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-2xs cursor-pointer group"
                                  >
                                    <div className={`w-full ${card.imgHeight} overflow-hidden`}>
                                      <img
                                        src={card.image}
                                        alt={card.author}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                      />
                                    </div>
                                    <div className="p-2.5">
                                      <p className="text-[11px] font-medium text-[#141318] leading-snug mb-2">
                                        {card.snippet}
                                      </p>
                                      <div className="flex items-center justify-between gap-1.5">
                                        <div className="min-w-0">
                                          <div className="text-[11px] font-bold text-[#141318] truncate">
                                            {card.author}
                                          </div>
                                          <div className="text-[9px] text-[#8E9099] truncate">
                                            {card.handle}
                                          </div>
                                        </div>
                                        <img
                                          src={card.avatar}
                                          alt={card.author}
                                          className="w-7 h-7 rounded-full object-cover shrink-0"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Primary Bottom CTA */}
                            <div className="pt-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setSummaryTripTitle('Trip to Rishikesh');
                                  setSummaryViewMode('list');
                                  setSummaryDayTab(0);
                                  setScreen('tripSummary');
                                }}
                                style={{
                                  background:
                                    'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                                }}
                                className="w-full py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                              >
                                Plan your Rishikesh trip now
                              </button>
                            </div>
                          </div>
                        )}

                        {/* SUB-TAB 3: MUST VISIT IN RISHIKESH & VISIT BY CATEGORY (Lollipop Pin Icon) */}
                        {viewTripSubTab === 'map' &&
                          (() => {
                            const spotCategories = [
                              'Show All',
                              'Adventure',
                              'Culture',
                              'Food',
                              'Nature',
                              'Photography',
                              'Shopping',
                              'History',
                              'Wildlife',
                              'Free'
                            ];

                            const rishikeshSpots = [
                              {
                                id: 'spot-casa',
                                title: 'Casa Cafe',
                                timeDist: '30min - 3km',
                                price: '300-400/person',
                                iconType: 'food',
                                tags: ['Food', 'Photography'],
                                image:
                                  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=500&q=80'
                              },
                              {
                                id: 'spot-river',
                                title: 'River Point Trek',
                                timeDist: '30min - 3km',
                                price: 'Free',
                                iconType: 'walk',
                                tags: ['Adventure', 'Nature', 'Free'],
                                image:
                                  'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=500&q=80'
                              },
                              {
                                id: 'spot-museum',
                                title: 'City Museum',
                                timeDist: '30min - 3km',
                                price: '500/person',
                                iconType: 'museum',
                                tags: ['Culture', 'History'],
                                image:
                                  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=500&q=80'
                              },
                              {
                                id: 'spot-skate',
                                title: 'Skate Park',
                                timeDist: '30min - 3km',
                                price: '300-400/person',
                                iconType: 'museum',
                                tags: ['Adventure', 'Photography'],
                                image:
                                  'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=500&q=80'
                              }
                            ].filter(
                              (sp) =>
                                viewTripSpotCategory === 'Show All' ||
                                sp.tags.includes(viewTripSpotCategory)
                            );

                            return (
                              <div className="space-y-4">
                                {/* Must Visit In Rishikesh Hero Card */}
                                <div>
                                  <h3 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                    Must Visit In Rishikesh
                                  </h3>

                                  <div
                                    onClick={() =>
                                      showToast('Added Laxman Jhula Bridge to itinerary!')
                                    }
                                    className="relative h-[146px] rounded-2xl overflow-hidden shadow-xs cursor-pointer group"
                                  >
                                    <img
                                      src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80"
                                      alt="Laxman Jhula Bridge"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                                    <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between text-white">
                                      <div>
                                        <div className="flex items-center gap-1 text-[9.5px] text-white/90">
                                          <MapPin className="w-3 h-3 fill-white text-[#141318]" />
                                          <span>Tourist Spot</span>
                                        </div>
                                        <h4 className="text-[16px] font-extrabold leading-tight mt-0.5">
                                          Laxman Jhula Bridge
                                        </h4>
                                        <p className="text-[10.5px] text-white/85 mt-0.5">
                                          06:00AM - 09:00PM
                                        </p>
                                      </div>

                                      <div className="text-right leading-none">
                                        <span className="text-[13px] font-extrabold">
                                          ₹200/
                                        </span>
                                        <span className="text-[9.5px] text-white/90">
                                          person
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Visit By Category + Sort Dropdown + Filter Pills */}
                                <div className="space-y-2.5">
                                  <div className="flex items-center justify-between">
                                    <h3 className="text-[15px] font-bold text-[#141318]">
                                      Visit By Category
                                    </h3>

                                    <select
                                      value={viewTripSpotSort}
                                      onChange={(e) => setViewTripSpotSort(e.target.value)}
                                      aria-label="Sort Rishikesh places"
                                      className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-[11px] font-medium text-[#6E717A] focus:outline-none cursor-pointer"
                                    >
                                      <option value="Newest First">Newest First</option>
                                      <option value="Top Rated">Top Rated</option>
                                      <option value="Free First">Free First</option>
                                    </select>
                                  </div>

                                  {/* 2-Row Wrap of Category Pills */}
                                  <div className="flex flex-wrap gap-1.5">
                                    {spotCategories.map((cat) => {
                                      const active = viewTripSpotCategory === cat;
                                      return (
                                        <button
                                          key={cat}
                                          type="button"
                                          onClick={() => setViewTripSpotCategory(cat)}
                                          className={`px-3 py-1 rounded-full border text-[10.5px] font-medium transition-colors ${
                                            active
                                              ? 'bg-[#F58220] border-[#F58220] text-white font-semibold'
                                              : 'border-gray-200 bg-white text-[#555761] hover:border-[#F58220]'
                                          }`}
                                        >
                                          {cat}
                                        </button>
                                      );
                                    })}
                                  </div>

                                  {/* 2x2 Place Cards Grid */}
                                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                                    {rishikeshSpots.map((spot) => (
                                      <div
                                        key={spot.id}
                                        onClick={() =>
                                          showToast(`Added ${spot.title} to Rishikesh plan!`)
                                        }
                                        className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-2xs cursor-pointer group"
                                      >
                                        <div className="h-24 w-full overflow-hidden">
                                          <img
                                            src={spot.image}
                                            alt={spot.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                          />
                                        </div>

                                        <div className="p-2.5 flex items-start gap-2">
                                          {/* Left Category Glyph */}
                                          <div className="mt-0.5 text-[#3B3C42] shrink-0">
                                            {spot.iconType === 'food' && (
                                              <svg
                                                width="14"
                                                height="14"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                              >
                                                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                                                <path d="M7 2v20" />
                                                <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                                              </svg>
                                            )}
                                            {spot.iconType === 'walk' && (
                                              <svg
                                                width="14"
                                                height="14"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                              >
                                                <circle cx="13" cy="4" r="2" />
                                                <path d="M7 21l3-4 2 2 3-5-2-4-4 2-2 4" />
                                              </svg>
                                            )}
                                            {spot.iconType === 'museum' && (
                                              <svg
                                                width="14"
                                                height="14"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                              >
                                                <rect
                                                  x="3"
                                                  y="5"
                                                  width="18"
                                                  height="14"
                                                  rx="2"
                                                />
                                                <line x1="8" y1="10" x2="8" y2="14" />
                                                <line x1="12" y1="10" x2="12" y2="14" />
                                                <line x1="16" y1="10" x2="16" y2="14" />
                                              </svg>
                                            )}
                                          </div>

                                          <div className="flex-1 min-w-0">
                                            <h4 className="text-[11.5px] font-bold text-[#141318] truncate">
                                              {spot.title}
                                            </h4>
                                            <div className="flex items-center justify-between gap-1 text-[8.5px] text-[#6E717A] mt-0.5">
                                              <span className="truncate">
                                                {spot.timeDist}
                                              </span>
                                              <span className="font-medium text-[#555761] shrink-0">
                                                {spot.price}
                                              </span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Primary Bottom CTA */}
                                <div className="pt-1">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSummaryTripTitle('Trip to Rishikesh');
                                      setSummaryViewMode('list');
                                      setSummaryDayTab(0);
                                      setScreen('tripSummary');
                                    }}
                                    style={{
                                      background:
                                        'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                                    }}
                                    className="w-full py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                                  >
                                    Plan your Rishikesh trip now
                                  </button>
                                </div>
                              </div>
                            );
                          })()}

                        {/* SUB-TAB 4: RECOMMENDED STAYS & VISIT BY CATEGORY (Home-Person Icon) */}
                        {viewTripSubTab === 'stays' &&
                          (() => {
                            const stayAmenities = [
                              'Free WiFi',
                              'Room Service',
                              'Pool',
                              'Close to Airport',
                              'Close to Railway',
                              'Spa',
                              'Open Roof',
                              'Pickup Service'
                            ];

                            const rishikeshStayCards = [
                              {
                                id: 'vt-stay-1',
                                name: 'Rishikesh Guest House',
                                address: 'Gandhi Nagar, Rishikesh',
                                rating: 4,
                                oldPrice: '₹9500',
                                price: '₹8500/',
                                unit: 'night',
                                image:
                                  'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
                                tags: [
                                  'Free Wifi',
                                  'Restaurant',
                                  'Pool',
                                  'Beach Access',
                                  'Spa'
                                ]
                              },
                              {
                                id: 'vt-stay-2',
                                name: 'Riverside Villa Stay',
                                address: 'Gandhi Nagar, Rishikesh',
                                rating: 4,
                                oldPrice: '₹9500',
                                price: '₹8500/',
                                unit: 'night',
                                image:
                                  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80',
                                tags: [
                                  'Free Wifi',
                                  'Restaurant',
                                  'Pool',
                                  'Open Roof',
                                  'Spa'
                                ]
                              }
                            ];

                            return (
                              <div className="space-y-4">
                                {/* Recommended Stays Hero Card ("Green Homes • Upper Kandoli") */}
                                <div>
                                  <h3 className="text-[15px] font-bold text-[#141318] mb-2.5">
                                    Recommended Stays
                                  </h3>

                                  <div
                                    onClick={() =>
                                      showToast('Green Homes selected for Rishikesh stay!')
                                    }
                                    className="relative h-[146px] rounded-2xl overflow-hidden shadow-xs cursor-pointer group"
                                  >
                                    <img
                                      src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80"
                                      alt="Green Homes"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                                    <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between text-white">
                                      <div>
                                        <div className="flex items-center gap-1 text-[9.5px] text-white/90">
                                          <MapPin className="w-3 h-3 fill-white text-[#141318]" />
                                          <span>Hotel and Resort</span>
                                        </div>
                                        <h4 className="text-[16px] font-extrabold leading-tight mt-0.5">
                                          Green Homes
                                        </h4>
                                        <p className="text-[10.5px] text-white/85 mt-0.5">
                                          Upper Kandoli
                                        </p>
                                      </div>

                                      {/* Center Pagination Dots */}
                                      <div className="flex items-center gap-1 mb-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                        <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                                        <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                                      </div>

                                      <div className="text-right leading-none">
                                        <span className="text-[13px] font-extrabold">
                                          ₹8500/
                                        </span>
                                        <span className="text-[9.5px] text-white/90">
                                          night
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Visit By Category + Sort + Amenity Pills */}
                                <div className="space-y-2.5">
                                  <div className="flex items-center justify-between">
                                    <h3 className="text-[15px] font-bold text-[#141318]">
                                      Visit By Category
                                    </h3>

                                    <select
                                      value={viewTripStaySort}
                                      onChange={(e) => setViewTripStaySort(e.target.value)}
                                      aria-label="Sort Rishikesh stays"
                                      className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-[11px] font-medium text-[#6E717A] focus:outline-none cursor-pointer"
                                    >
                                      <option value="Newest First">Newest First</option>
                                      <option value="Price: Low to High">
                                        Price: Low to High
                                      </option>
                                      <option value="Top Rated">Top Rated</option>
                                    </select>
                                  </div>

                                  <div className="flex flex-wrap gap-1.5">
                                    {stayAmenities.map((am) => {
                                      const active = viewTripStayAmenity === am;
                                      return (
                                        <button
                                          key={am}
                                          type="button"
                                          onClick={() =>
                                            setViewTripStayAmenity(active ? null : am)
                                          }
                                          className={`px-3 py-1 rounded-full border text-[10.5px] font-medium transition-colors ${
                                            active
                                              ? 'bg-[#F58220] border-[#F58220] text-white font-semibold'
                                              : 'border-gray-200 bg-white text-[#555761] hover:border-[#F58220]'
                                          }`}
                                        >
                                          {am}
                                        </button>
                                      );
                                    })}
                                  </div>

                                  {/* Stay Cards List ("Rishikesh Guest House" + Second Stay Card) */}
                                  <div className="space-y-3 pt-1">
                                    {rishikeshStayCards.map((stay) => {
                                      const isSelected = !!viewTripSelectedStays[stay.id];
                                      return (
                                        <div
                                          key={stay.id}
                                          className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-2xs"
                                        >
                                          <div className="h-[158px] w-full overflow-hidden">
                                            <img
                                              src={stay.image}
                                              alt={stay.name}
                                              className="w-full h-full object-cover"
                                            />
                                          </div>

                                          <div className="p-3.5">
                                            <div className="flex items-start justify-between gap-2">
                                              <div>
                                                <h4 className="text-[13.5px] font-bold text-[#141318]">
                                                  {stay.name}
                                                </h4>
                                                <p className="text-[10.5px] text-[#6E717A] mt-0.5">
                                                  {stay.address}
                                                </p>
                                              </div>

                                              <div className="text-right">
                                                <div className="flex items-center justify-end gap-0.5">
                                                  {[1, 2, 3, 4, 5].map((s) => (
                                                    <Star
                                                      key={s}
                                                      className={`w-3.5 h-3.5 ${
                                                        s <= stay.rating
                                                          ? 'fill-[#FBBF24] text-[#FBBF24]'
                                                          : 'fill-gray-300 text-gray-300'
                                                      }`}
                                                    />
                                                  ))}
                                                </div>
                                                <div className="text-[9.5px] text-gray-400 line-through mt-1">
                                                  {stay.oldPrice}
                                                </div>
                                                <div className="leading-none">
                                                  <span className="text-[13.5px] font-extrabold text-[#141318]">
                                                    {stay.price}
                                                  </span>
                                                  <span className="text-[9.5px] text-[#6E717A]">
                                                    {stay.unit}
                                                  </span>
                                                </div>
                                              </div>
                                            </div>

                                            <div className="flex items-end justify-between gap-2 mt-2.5">
                                              <div className="flex flex-wrap gap-1.5 max-w-[54%]">
                                                {stay.tags.map((t) => (
                                                  <span
                                                    key={t}
                                                    className="px-2 py-0.5 rounded border border-gray-200 text-[9.5px] font-medium text-[#3B3C42]"
                                                  >
                                                    {t}
                                                  </span>
                                                ))}
                                              </div>

                                              <div className="flex items-center gap-1.5 shrink-0">
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    setViewTripSubTab('reviews')
                                                  }
                                                  className="px-3.5 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-[#141318]"
                                                >
                                                  Reviews
                                                </button>
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    setViewTripSelectedStays((prev) => ({
                                                      ...prev,
                                                      [stay.id]: !prev[stay.id]
                                                    }));
                                                    showToast(
                                                      isSelected
                                                        ? `Removed ${stay.name}`
                                                        : `Selected ${stay.name}!`
                                                    );
                                                  }}
                                                  className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                                    isSelected
                                                      ? 'bg-[#F27D24] text-white'
                                                      : 'bg-[#D1D5DB] text-[#141318] hover:bg-[#F27D24] hover:text-white'
                                                  }`}
                                                >
                                                  {isSelected ? 'Selected ✓' : 'Select'}
                                                </button>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>

                                {/* Primary Bottom CTA */}
                                <div className="pt-1">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSummaryTripTitle('Trip to Rishikesh');
                                      setSummaryViewMode('list');
                                      setSummaryDayTab(0);
                                      setScreen('tripSummary');
                                    }}
                                    style={{
                                      background:
                                        'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                                    }}
                                    className="w-full py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                                  >
                                    Plan your Rishikesh trip now
                                  </button>
                                </div>
                              </div>
                            );
                          })()}

                        {/* SUB-TAB 5: REVIEWS ("Reviews • Newest First") (Star Icon) */}
                        {viewTripSubTab === 'reviews' && (
                          <div className="space-y-4">
                            {/* Header Row */}
                            <div className="flex items-center justify-between">
                              <h3 className="text-[15.5px] font-bold text-[#141318]">
                                Reviews
                              </h3>

                              <select
                                value={viewTripReviewSort}
                                onChange={(e) => setViewTripReviewSort(e.target.value)}
                                aria-label="Sort Rishikesh reviews"
                                className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-[11px] font-medium text-[#6E717A] focus:outline-none cursor-pointer"
                              >
                                <option value="Newest First">Newest First</option>
                                <option value="Highest Rated">Highest Rated</option>
                              </select>
                            </div>

                            {/* Review Card 1: Rajesh Kumar with 2x2 Photo Grid (+5 Overlay) */}
                            <article className="pb-3.5 border-b border-gray-200 space-y-2.5">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                  <img
                                    src={profileData.avatarUrl}
                                    alt="Rajesh Kumar"
                                    className="w-10 h-10 rounded-full object-cover"
                                  />
                                  <div>
                                    <h4 className="text-[13.5px] font-semibold text-[#141318] leading-tight">
                                      Rajesh Kumar
                                    </h4>
                                    <p className="text-[11px] text-[#6E717A]">
                                      @RajeshPhotography
                                    </p>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => showToast('Review options')}
                                  className="p-1 text-gray-500 hover:text-[#141318]"
                                >
                                  <MoreVertical className="w-4 h-4" />
                                </button>
                              </div>

                              <div className="flex items-center justify-between gap-2">
                                <h5 className="text-[15px] font-bold text-[#141318]">
                                  Rishikesh, Uttarakhand
                                </h5>

                                <div className="flex items-center gap-0.5 shrink-0">
                                  {[1, 2, 3, 4].map((s) => (
                                    <Star
                                      key={s}
                                      className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]"
                                    />
                                  ))}
                                  <Star className="w-3.5 h-3.5 fill-gray-300 text-gray-300" />
                                </div>
                              </div>

                              <div className="text-[10.5px] text-[#6E717A] -mt-1.5">
                                14th Sept 2025
                              </div>

                              <p className="text-[12px] text-[#3B3C42] leading-snug">
                                This has become my new favorite place in the world.
                                Amazing mountain views
                              </p>

                              {/* 2x2 Photo Grid with "+5" Overlay on Bottom-Right */}
                              <div className="grid grid-cols-2 gap-0.5 rounded-xl overflow-hidden">
                                {[
                                  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80',
                                  'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=500&q=80',
                                  'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=500&q=80',
                                  'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=500&q=80'
                                ].map((photoUrl, idx) => (
                                  <div
                                    key={idx}
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: 'Rishikesh, Uttarakhand',
                                        caption:
                                          'Shared by Rajesh Kumar (@RajeshPhotography)',
                                        url: photoUrl
                                      })
                                    }
                                    className="relative h-36 cursor-pointer overflow-hidden"
                                  >
                                    <img
                                      src={photoUrl}
                                      alt={`Rishikesh review ${idx + 1}`}
                                      className="w-full h-full object-cover"
                                    />
                                    {idx === 3 && (
                                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-[18px] font-bold">
                                        +5
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>

                              {/* Like & Share Footer */}
                              <div className="flex items-center justify-between pt-1 text-[#141318]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setViewTripLikedReviews((prev) => ({
                                      ...prev,
                                      rev1: !prev.rev1
                                    }))
                                  }
                                  className="flex items-center gap-1.5 text-[12px] font-semibold"
                                >
                                  <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                                  <span>{500 + (viewTripLikedReviews.rev1 ? 1 : 0)}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => showToast('Review shared!')}
                                  className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#3B3C42] hover:text-[#F58220]"
                                >
                                  <Share2 className="w-4 h-4" />
                                  <span>Share</span>
                                </button>
                              </div>
                            </article>

                            {/* Review Card 2: Dhruv Sharma */}
                            <article className="pb-2 space-y-2.5">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                  <img
                                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
                                    alt="Dhruv Sharma"
                                    className="w-10 h-10 rounded-full object-cover"
                                  />
                                  <div>
                                    <h4 className="text-[13.5px] font-semibold text-[#141318] leading-tight">
                                      Dhruv Sharma
                                    </h4>
                                    <p className="text-[11px] text-[#6E717A]">
                                      @SDhruv
                                    </p>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => showToast('Review options')}
                                  className="p-1 text-gray-500 hover:text-[#141318]"
                                >
                                  <MoreVertical className="w-4 h-4" />
                                </button>
                              </div>

                              <div className="flex items-center justify-between gap-2">
                                <h5 className="text-[15px] font-bold text-[#141318]">
                                  Rishikesh, Uttarakhand
                                </h5>

                                <div className="flex items-center gap-0.5 shrink-0">
                                  {[1, 2, 3, 4].map((s) => (
                                    <Star
                                      key={s}
                                      className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]"
                                    />
                                  ))}
                                  <Star className="w-3.5 h-3.5 fill-gray-300 text-gray-300" />
                                </div>
                              </div>

                              <div className="text-[10.5px] text-[#6E717A] -mt-1.5">
                                14th Sept 2025
                              </div>

                              <p className="text-[12px] text-[#3B3C42] leading-snug">
                                This has become my new favorite place in the world.
                                Amazing mountain views
                              </p>

                              <div className="flex items-center justify-between pt-1 text-[#141318]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setViewTripLikedReviews((prev) => ({
                                      ...prev,
                                      rev2: !prev.rev2
                                    }))
                                  }
                                  className="flex items-center gap-1.5 text-[12px] font-semibold"
                                >
                                  <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                                  <span>{500 + (viewTripLikedReviews.rev2 ? 1 : 0)}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => showToast('Review shared!')}
                                  className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#3B3C42] hover:text-[#F58220]"
                                >
                                  <Share2 className="w-4 h-4" />
                                  <span>Share</span>
                                </button>
                              </div>
                            </article>

                            {/* Primary Bottom CTA */}
                            <div className="pt-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setSummaryTripTitle('Trip to Rishikesh');
                                  setSummaryViewMode('list');
                                  setSummaryDayTab(0);
                                  setScreen('tripSummary');
                                }}
                                style={{
                                  background:
                                    'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                                }}
                                className="w-full py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                              >
                                Plan your Rishikesh trip now
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Floating Orange "+" Create Post Button inside View Trip */}
                    <button
                      type="button"
                      onClick={() => setScreen('createPost')}
                      aria-label="Create Post"
                      style={{
                        background: 'linear-gradient(135deg, #F58220 0%, #EA5B0C 100%)'
                      }}
                      className="absolute right-4 bottom-[68px] z-30 w-11 h-11 rounded-full text-white shadow-lg flex items-center justify-center active:scale-95 transition-transform"
                    >
                      <Plus className="w-5 h-5 stroke-[2.6]" />
                    </button>

                    {/* Floating 6-Icon Pill Bottom Navigation Bar */}
                    <div className="absolute bottom-3 inset-x-3 z-30">
                      <div className="bg-white rounded-full px-4 py-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.14)] border border-gray-100 flex items-center justify-between">
                        {/* 1. Back Arrow */}
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab('trips');
                            setScreen('home');
                          }}
                          aria-label="Back to My Trips"
                          className="p-1.5 text-[#3B3C42] hover:text-[#F27D24] transition-colors"
                        >
                          <ArrowLeft className="w-5 h-5 stroke-[2]" />
                        </button>

                        {/* 2. Search-Location Pin Icon (Active Orange) */}
                        <button
                          type="button"
                          onClick={() => setViewTripSubTab('overview')}
                          aria-label="Trip Overview"
                          className={`p-1.5 transition-colors ${
                            viewTripSubTab === 'overview'
                              ? 'text-[#F27D24]'
                              : 'text-[#3B3C42] hover:text-[#F27D24]'
                          }`}
                        >
                          <svg
                            width="21"
                            height="21"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            <path d="M11 8a2.5 2.5 0 0 1 2.5 2.5c0 2-2.5 4.5-2.5 4.5S8.5 12.5 8.5 10.5A2.5 2.5 0 0 1 11 8z" />
                          </svg>
                        </button>

                        {/* 3. Checked Square Icon */}
                        <button
                          type="button"
                          onClick={() => setViewTripSubTab('checklist')}
                          aria-label="Trip Checklist"
                          className={`p-1.5 transition-colors ${
                            viewTripSubTab === 'checklist'
                              ? 'text-[#F27D24]'
                              : 'text-[#3B3C42] hover:text-[#F27D24]'
                          }`}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="9 11 12 14 22 4" />
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                          </svg>
                        </button>

                        {/* 4. Round Lollipop Map Pin Icon */}
                        <button
                          type="button"
                          onClick={() => setViewTripSubTab('map')}
                          aria-label="Trip Waypoints"
                          className={`p-1.5 transition-colors ${
                            viewTripSubTab === 'map'
                              ? 'text-[#F27D24]'
                              : 'text-[#3B3C42] hover:text-[#F27D24]'
                          }`}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="12" cy="9" r="5" />
                            <line x1="12" y1="14" x2="12" y2="21" />
                          </svg>
                        </button>

                        {/* 5. Home-Person Icon */}
                        <button
                          type="button"
                          onClick={() => setViewTripSubTab('stays')}
                          aria-label="Trip Stays"
                          className={`p-1.5 transition-colors ${
                            viewTripSubTab === 'stays'
                              ? 'text-[#F27D24]'
                              : 'text-[#3B3C42] hover:text-[#F27D24]'
                          }`}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
                            <circle cx="12" cy="12" r="2.2" />
                            <path d="M8.5 19a3.5 3.5 0 0 1 7 0" />
                          </svg>
                        </button>

                        {/* 6. Star Icon */}
                        <button
                          type="button"
                          onClick={() => setViewTripSubTab('reviews')}
                          aria-label="Trip Reviews"
                          className={`p-1.5 transition-colors ${
                            viewTripSubTab === 'reviews'
                              ? 'text-[#F27D24]'
                              : 'text-[#3B3C42] hover:text-[#F27D24]'
                          }`}
                        >
                          <Star className="w-5 h-5 stroke-[2]" />
                        </button>
                      </div>
                    </div>

                    {/* Fullscreen Photo Lightbox inside View Trip */}
                    {lightboxPhoto && (
                      <div
                        onClick={() => setLightboxPhoto(null)}
                        className="absolute inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 pt-12"
                      >
                        <div className="flex items-center justify-between text-white">
                          <span className="text-xs font-bold">{lightboxPhoto.city}</span>
                          <button
                            type="button"
                            onClick={() => setLightboxPhoto(null)}
                            className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <img
                          src={lightboxPhoto.url}
                          alt={lightboxPhoto.caption}
                          className="w-full max-h-[65%] object-contain rounded-xl"
                        />
                        <p className="text-white/90 text-xs text-center pb-4">
                          {lightboxPhoto.caption}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}

            {/* ============================================================
                SCREEN 5B: CREATE POST SCREEN ("+ Icon / Add Story")
            ============================================================ */}
            {screen === 'createPost' && (
              <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                {/* Royal Purple Gradient Header */}
                <div
                  style={{
                    background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                  }}
                  className="relative pt-11 pb-4 px-4 text-white flex items-center justify-between overflow-hidden shrink-0"
                >
                  <svg
                    className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
                    viewBox="0 0 380 96"
                    fill="none"
                  >
                    <rect
                      x="-8"
                      y="64"
                      width="96"
                      height="32"
                      rx="10"
                      transform="rotate(14 -8 64)"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M312 12L356 4L340 42"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>

                  <button
                    type="button"
                    onClick={() => setScreen('home')}
                    aria-label="Back to Home"
                    className="relative z-10 p-1 -ml-1 text-white hover:opacity-80"
                  >
                    <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                  </button>

                  <h1 className="relative z-10 text-[16.5px] font-bold tracking-tight">
                    Create Post
                  </h1>

                  <div className="w-6" />
                </div>

                {/* Form Content */}
                <div className="flex-1 flex flex-col justify-between px-3.5 pt-4 pb-6 overflow-y-auto scrollbar-none">
                  <div>
                    {/* Author Row */}
                    <div className="flex items-center gap-3 px-1 mb-4">
                      <img
                        src={profileData.avatarUrl}
                        alt={profileData.name}
                        className="w-12 h-12 rounded-full object-cover shrink-0"
                      />
                      <div>
                        <h2 className="text-[14.5px] font-semibold text-[#141318] leading-tight">
                          {profileData.name}
                        </h2>
                        <p className="text-[11.5px] text-[#6E717A] mt-0.5">
                          {profileData.handle}
                        </p>
                      </div>
                    </div>

                    {/* Combined Title + Caption + Photo Strip Card */}
                    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
                      <div className="px-3.5 py-3 border-b border-gray-200">
                        <input
                          type="text"
                          value={newPostTitle}
                          onChange={(e) => setNewPostTitle(e.target.value)}
                          placeholder="Title"
                          className="w-full bg-transparent text-[13.5px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                        />
                      </div>

                      <div className="p-3.5 flex flex-col justify-between min-h-[268px]">
                        <div className="flex items-start justify-between gap-2">
                          <textarea
                            rows={6}
                            value={newPostCaption}
                            onChange={(e) => setNewPostCaption(e.target.value)}
                            placeholder="What's on your mind?"
                            className="w-full bg-transparent text-[13.5px] text-[#141318] placeholder-[#8E9099] resize-none focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const samplePool = [
                                'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80',
                                'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
                                'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=400&q=80'
                              ];
                              const nextUrl =
                                samplePool[createPostPhotos.length % samplePool.length];
                              setCreatePostPhotos((prev) => [
                                ...prev,
                                { id: `cp-${Date.now()}`, url: nextUrl }
                              ]);
                              showToast('Photo attached');
                            }}
                            aria-label="Add photo"
                            className="p-1 text-[#8E9099] hover:text-[#F58220] shrink-0"
                          >
                            <Camera className="w-5 h-5 stroke-[1.75]" />
                          </button>
                        </div>

                        {createPostPhotos.length > 0 && (
                          <div className="flex items-center gap-2 overflow-x-auto pt-3 scrollbar-none">
                            {createPostPhotos.map((photo) => (
                              <div
                                key={photo.id}
                                className="relative w-[92px] h-[92px] rounded-xl overflow-hidden shrink-0 group"
                              >
                                <img
                                  src={photo.url}
                                  alt="Attachment preview"
                                  className="w-full h-full object-cover"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    setCreatePostPhotos((prev) =>
                                      prev.filter((p) => p.id !== photo.id)
                                    )
                                  }
                                  aria-label="Remove photo"
                                  className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/70"
                                >
                                  <X className="w-3 h-3 stroke-[2.5]" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 2-Row Category Tag Pills */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {[
                        'Adventure',
                        'Culture',
                        'Food',
                        'Nature',
                        'Photography',
                        'Shopping',
                        'History',
                        'Wildlife'
                      ].map((cat) => {
                        const isSelected = selectedPostCategories.includes(cat);
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() =>
                              setSelectedPostCategories((prev) =>
                                prev.includes(cat)
                                  ? prev.filter((c) => c !== cat)
                                  : [...prev, cat]
                              )
                            }
                            className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-medium transition-colors ${
                              isSelected
                                ? 'bg-[#F58220] text-white border border-[#F58220]'
                                : 'bg-white text-[#555761] border border-gray-200 hover:border-[#F58220]'
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Primary Full-Width "Post" CTA */}
                  <button
                    type="button"
                    onClick={() => {
                      const titleVal = newPostTitle.trim() || 'Himalayan Sunrise Trail';
                      const captionVal =
                        newPostCaption.trim() ||
                        'Exploring hidden trails with my Khojo squad!';
                      const chosenImg =
                        createPostPhotos[0]?.url ||
                        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80';
                      const ecoLabel =
                        selectedPostCategories.length > 0
                          ? `${selectedPostCategories[0]} • +45 Eco Pts`
                          : 'Verified Travel Story • +45 Eco Pts';

                      setFeedPosts((prev) => [
                        {
                          id: `p-${Date.now()}`,
                          author: profileData.name,
                          handle: profileData.handle,
                          avatar: profileData.avatarUrl,
                          location: profileData.location || 'Jaipur, India',
                          time: 'Just now',
                          title: titleVal,
                          caption: captionVal,
                          image: chosenImg,
                          likes: 1,
                          ecoTag: ecoLabel
                        },
                        ...prev
                      ]);
                      setNewPostTitle('');
                      setNewPostCaption('');
                      setSelectedPostCategories([]);
                      setActiveTab('home');
                      setScreen('home');
                      showToast('Post published to your Khojo feed!');
                    }}
                    style={{
                      background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                    }}
                    className="w-full py-3 mt-5 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                  >
                    Post
                  </button>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 5C: LOCAL BUSINESS PROFILE PAGE ("Sky Paragliding")
            ============================================================ */}
            {screen === 'businessProfile' && (
              <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                <div className="flex-1 overflow-y-auto pb-8 scrollbar-none">
                  {/* Top Paragliding Cover Photo */}
                  <div className="relative h-44 w-full">
                    <img
                      src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=900&q=80"
                      alt="Sky Paragliding Cover"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/25" />

                    <button
                      onClick={() => setScreen('home')}
                      aria-label="Back to Home"
                      className="absolute top-11 left-3.5 w-8 h-8 rounded-full bg-black/35 text-white flex items-center justify-center backdrop-blur-sm"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-black/60 text-white text-[9.5px] font-semibold">
                      3/11
                    </span>
                  </div>

                  {/* Overlapping Brand Logo + Business Identity */}
                  <div className="px-4 -mt-10 relative z-10">
                    <div className="flex items-end gap-3">
                      <div className="w-[88px] h-[88px] rounded-full bg-white border-[3px] border-[#F58220] shadow-md flex items-center justify-center p-1.5 shrink-0">
                        <svg viewBox="0 0 48 48" className="w-full h-full">
                          <path
                            d="M6 22C12 10 34 10 42 22C34 17 16 17 6 22Z"
                            fill="#DC2626"
                          />
                          <path
                            d="M12 22C18 14 30 14 36 22C29 19 19 19 12 22Z"
                            fill="#141318"
                          />
                          <text
                            x="24"
                            y="33"
                            textAnchor="middle"
                            fontSize="10"
                            fontWeight="900"
                            fill="#DC2626"
                          >
                            XSKY
                          </text>
                          <text
                            x="24"
                            y="40"
                            textAnchor="middle"
                            fontSize="4.2"
                            fontWeight="700"
                            fill="#141318"
                            letterSpacing="1"
                          >
                            PARAGLIDING
                          </text>
                        </svg>
                      </div>

                      <div className="pb-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h1 className="text-[18.5px] font-extrabold text-[#141318] truncate">
                            Sky Paragliding
                          </h1>
                          <CheckCircle2 className="w-4 h-4 fill-emerald-500 text-white shrink-0" />
                        </div>
                        <p className="text-[11.5px] text-[#6E717A]">@SkyParagliding</p>
                      </div>
                    </div>

                    <div className="mt-2.5 space-y-1">
                      <div className="flex items-center gap-1 text-[11.5px] font-medium text-[#555761]">
                        <MapPin className="w-3.5 h-3.5 text-[#6E717A] shrink-0" />
                        <span>Gandhi Nagar, Chandigarh</span>
                      </div>
                      <p className="text-[11.5px] text-[#3B3C42] leading-snug">
                        Touch the clouds. Your Himalayan flight adventure starts here.
                        Ready for lift-off?
                      </p>
                    </div>

                    {/* 4-Column Business Stats Row */}
                    <div className="grid grid-cols-4 text-center py-4">
                      <div>
                        <div className="text-[16px] font-extrabold text-[#141318]">48</div>
                        <div className="text-[11px] text-[#6E717A]">Activities</div>
                      </div>
                      <div>
                        <div className="text-[16px] font-extrabold text-[#141318]">19</div>
                        <div className="text-[11px] text-[#6E717A]">Trips</div>
                      </div>
                      <div>
                        <div className="text-[16px] font-extrabold text-[#141318]">
                          4.2
                        </div>
                        <div className="flex justify-center mt-0.5">
                          <Star className="w-3.5 h-3.5 fill-[#6E717A] text-[#6E717A]" />
                        </div>
                      </div>
                      <div>
                        <div className="text-[16px] font-extrabold text-[#141318]">
                          150
                        </div>
                        <div className="text-[11px] text-[#6E717A]">Followers</div>
                      </div>
                    </div>

                    {/* Action Buttons Row: Message | Following v | Share */}
                    <div className="flex items-center gap-2 mb-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveChatId('c1');
                          setScreen('chatThread');
                        }}
                        className="flex-1 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[12px] font-medium text-[#7A7C85]"
                      >
                        Message
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsFollowingBusiness(!isFollowingBusiness)}
                        className="flex-1 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[12px] font-medium text-[#7A7C85] flex items-center justify-center gap-1"
                      >
                        <span>{isFollowingBusiness ? 'Following' : 'Follow'}</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => showToast('Business link copied!')}
                        aria-label="Share business"
                        className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[#7A7C85]"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* 4-Icon Business Sub-Tab Bar */}
                  <div className="grid grid-cols-4 border-t border-b border-gray-200 py-2.5">
                    {[
                      { id: 'activities', icon: Compass, label: 'Activities' },
                      { id: 'reviews', icon: Star, label: 'Reviews' },
                      { id: 'gallery', icon: Grid, label: 'Gallery' },
                      { id: 'contact', icon: PhoneSvgIcon, label: 'Contact' }
                    ].map((bt) => {
                      const IconComp = bt.icon;
                      const active = businessSubTab === bt.id;
                      return (
                        <button
                          key={bt.id}
                          type="button"
                          onClick={() => setBusinessSubTab(bt.id)}
                          aria-label={bt.label}
                          className="flex items-center justify-center"
                        >
                          <div
                            className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors ${
                              active
                                ? 'bg-[#F27D24] text-white'
                                : 'bg-gray-400 text-white'
                            }`}
                          >
                            <IconComp className="w-4 h-4" />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* BUSINESS TAB 1: ACTIVITIES LIST */}
                  {businessSubTab === 'activities' && (
                    <div className="bg-[#F6F6F8] p-3.5 space-y-3.5">
                      <div className="bg-white rounded-full px-3.5 py-2.5 border border-gray-200 flex items-center gap-2.5">
                        <Search className="w-4 h-4 text-[#555761]" />
                        <input
                          type="text"
                          value={businessActivityQuery}
                          onChange={(e) => setBusinessActivityQuery(e.target.value)}
                          placeholder="Search Activities"
                          className="w-full bg-transparent text-[12.5px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                        />
                      </div>

                      {[
                        {
                          id: 'act-adult',
                          title: 'Paragliding - Adult',
                          price: '₹1200/',
                          duration: 'Duration: 2Hr',
                          limitedOffer: true
                        },
                        {
                          id: 'act-kids',
                          title: 'Paragliding - Kids [8-15 years]',
                          price: '₹600/',
                          duration: 'Duration: 2Hr',
                          limitedOffer: false
                        }
                      ]
                        .filter((a) =>
                          a.title
                            .toLowerCase()
                            .includes(businessActivityQuery.trim().toLowerCase())
                        )
                        .map((act) => {
                          const isPicked = !!selectedActivities[act.id];
                          return (
                            <div
                              key={act.id}
                              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                            >
                              <div className="relative h-40">
                                <img
                                  src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=900&q=80"
                                  alt={act.title}
                                  className="w-full h-full object-cover"
                                />
                                {act.limitedOffer && (
                                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#C8E6C9]/95 text-[#1B5E20] text-[10px] font-semibold">
                                    Limited Time Offer
                                  </span>
                                )}
                              </div>

                              <div className="p-3.5">
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <h3 className="text-[13.5px] font-bold text-[#141318]">
                                      {act.title}
                                    </h3>
                                    <p className="text-[11px] text-[#6E717A]">
                                      Sky Paragliding
                                    </p>
                                  </div>

                                  <div className="text-right">
                                    <div className="flex items-center justify-end gap-0.5">
                                      {[1, 2, 3, 4].map((s) => (
                                        <Star
                                          key={s}
                                          className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]"
                                        />
                                      ))}
                                      <Star className="w-3.5 h-3.5 fill-gray-300 text-gray-300" />
                                    </div>
                                    <div className="mt-1 leading-none">
                                      <span className="text-[14px] font-extrabold text-[#141318]">
                                        {act.price}
                                      </span>
                                      <span className="block text-[9.5px] text-[#6E717A]">
                                        person
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center justify-between mt-3">
                                  <span className="text-[11.5px] font-medium text-[#2D2E33]">
                                    {act.duration}
                                  </span>

                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setBusinessSubTab('reviews')}
                                      className="px-4 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-[#141318]"
                                    >
                                      Reviews
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedActivities((prev) => ({
                                          ...prev,
                                          [act.id]: !prev[act.id]
                                        }));
                                        showToast(
                                          isPicked
                                            ? 'Removed from trip plan'
                                            : `Selected ${act.title}!`
                                        );
                                      }}
                                      className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                                        isPicked
                                          ? 'bg-[#F58220] text-white'
                                          : 'bg-[#D1D5DB] text-[#141318] hover:bg-[#F58220] hover:text-white'
                                      }`}
                                    >
                                      {isPicked ? 'Selected ✓' : 'Select'}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  )}

                  {/* BUSINESS TAB 2: REVIEWS ("Add Review" + Reviewer Cards) */}
                  {businessSubTab === 'reviews' && (
                    <div className="bg-[#F6F6F8] p-3.5 space-y-3">
                      <button
                        type="button"
                        onClick={() => {
                          setReviewRating(4);
                          setReviewTitle('');
                          setReviewActivity('');
                          setReviewBody('');
                          setScreen('createReview');
                        }}
                        style={{
                          background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                        }}
                        className="w-full py-2.5 rounded-xl text-white text-[13px] font-bold shadow-sm active:scale-[0.99] transition-transform"
                      >
                        Add Review
                      </button>

                      {businessReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={rev.avatar}
                                alt={rev.author}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                              <div>
                                <h4 className="text-[13px] font-semibold text-[#141318]">
                                  {rev.author}
                                </h4>
                                <p className="text-[10.5px] text-[#6E717A]">
                                  {rev.handle}
                                </p>
                              </div>
                            </div>
                            <MoreVertical className="w-4 h-4 text-gray-400" />
                          </div>

                          <div className="flex items-center justify-between">
                            <h3 className="text-[14.5px] font-bold text-[#141318]">
                              {rev.activity}
                            </h3>
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((starIdx) => (
                                <Star
                                  key={starIdx}
                                  className={`w-3.5 h-3.5 ${
                                    starIdx <= rev.rating
                                      ? 'fill-[#FBBF24] text-[#FBBF24]'
                                      : 'fill-gray-300 text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <span className="text-[10px] text-[#8E9099] block mt-0.5">
                            {rev.date}
                          </span>

                          <p className="text-[12px] text-[#2D2E33] leading-snug mt-1.5">
                            {rev.text}
                          </p>

                          {rev.photos && rev.photos.length > 0 && (
                            <div className="grid grid-cols-2 gap-1 rounded-xl overflow-hidden mt-2.5">
                              {rev.photos.slice(0, 4).map((pUrl, pIdx) => (
                                <div
                                  key={pIdx}
                                  onClick={() =>
                                    setLightboxPhoto({
                                      city: rev.activity,
                                      caption: rev.text,
                                      url: pUrl
                                    })
                                  }
                                  className="relative h-28 cursor-pointer overflow-hidden"
                                >
                                  <img
                                    src={pUrl}
                                    alt="Review attachment"
                                    className="w-full h-full object-cover"
                                  />
                                  {pIdx === 3 && rev.extraPhotosCount > 0 && (
                                    <div className="absolute inset-0 bg-black/55 flex items-center justify-center text-white text-[18px] font-bold">
                                      +{rev.extraPhotosCount}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-gray-100 text-[12px] font-semibold text-[#141318]">
                            <button
                              type="button"
                              onClick={() => showToast('Helpful vote recorded!')}
                              className="flex items-center gap-1.5"
                            >
                              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                              <span>{rev.likes}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => showToast('Review link shared!')}
                              className="flex items-center gap-1.5 text-[#555761]"
                            >
                              <Share2 className="w-3.5 h-3.5" />
                              <span>Share</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* BUSINESS TAB 3: GALLERY MOSAIC */}
                  {businessSubTab === 'gallery' && (
                    <div className="p-3.5">
                      <h2 className="text-[15px] font-bold text-[#141318] mb-3">
                        Gallery
                      </h2>

                      <div className="grid grid-cols-3 gap-1.5 mb-1.5">
                        <div
                          onClick={() =>
                            setLightboxPhoto({
                              city: 'Sky Paragliding',
                              caption: 'Captured by Rajesh Kumar (@RajeshPhotography)',
                              url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80'
                            })
                          }
                          className="col-span-2 row-span-2 relative h-52 rounded-xl overflow-hidden cursor-pointer"
                        >
                          <img
                            src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=700&q=80"
                            alt="Featured Gallery"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          <div className="absolute bottom-2.5 left-2.5 flex items-center gap-2 text-white">
                            <img
                              src={profileData.avatarUrl}
                              alt={profileData.name}
                              className="w-7 h-7 rounded-full object-cover border border-white/70"
                            />
                            <div>
                              <div className="text-[11px] font-bold leading-tight">
                                Rajesh Kumar
                              </div>
                              <div className="text-[9px] text-white/80">
                                @RajeshPhotography
                              </div>
                            </div>
                          </div>
                        </div>

                        <div
                          onClick={() =>
                            setLightboxPhoto({
                              city: 'Sky Paragliding',
                              caption: 'Sunset river view',
                              url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'
                            })
                          }
                          className="h-[101px] rounded-xl overflow-hidden cursor-pointer"
                        >
                          <img
                            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80"
                            alt="Gallery 2"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div
                          onClick={() =>
                            setLightboxPhoto({
                              city: 'Sky Paragliding',
                              caption: 'Evening lights',
                              url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80'
                            })
                          }
                          className="h-[101px] rounded-xl overflow-hidden cursor-pointer"
                        >
                          <img
                            src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=400&q=80"
                            alt="Gallery 3"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5 mb-1.5">
                        {[
                          'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=400&q=80',
                          'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=400&q=80',
                          'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=400&q=80'
                        ].map((src, i) => (
                          <div
                            key={i}
                            onClick={() =>
                              setLightboxPhoto({
                                city: 'Sky Paragliding',
                                caption: `Gallery photo #${i + 4}`,
                                url: src
                              })
                            }
                            className="h-24 rounded-xl overflow-hidden cursor-pointer"
                          >
                            <img
                              src={src}
                              alt={`Gallery ${i + 4}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* BUSINESS TAB 4: CONTACT DETAILS & LOCATION MAP */}
                  {businessSubTab === 'contact' && (
                    <div>
                      <div className="p-4 space-y-4">
                        <div>
                          <div className="flex items-center gap-1 text-[11px] text-[#8E9099]">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>Address</span>
                          </div>
                          <p className="text-[12.5px] font-medium text-[#141318] mt-0.5 leading-snug">
                            xyz street, abc city
                            <br />
                            Pin - 123 456
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <div className="text-[11px] text-[#8E9099]">📞 Phone No</div>
                            <div className="text-[12.5px] font-medium text-[#141318] mt-0.5">
                              +91 9876543210
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-[#8E9099]">📞 Phone No</div>
                            <div className="text-[12.5px] font-medium text-[#141318] mt-0.5">
                              +91 9876543210
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <div className="text-[11px] text-[#8E9099]">✉️ Email</div>
                            <div className="text-[12.5px] font-medium text-[#141318] mt-0.5">
                              Sky@email.com
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-[#8E9099]">🌐 Website</div>
                            <div className="text-[12.5px] font-medium text-[#141318] mt-0.5">
                              SkyParagliding.com
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="relative h-56 w-full bg-[#EAE7DF] overflow-hidden border-t border-gray-200">
                        <svg viewBox="0 0 380 220" className="w-full h-full">
                          <rect width="380" height="220" fill="#EFECE4" />
                          <path d="M180 0H380V130L260 110L180 0Z" fill="#D5E8C8" />
                          <path d="M0 150L190 220H0V150Z" fill="#B5D8F2" />
                          <path
                            d="M120 0L145 95L110 175L220 220"
                            stroke="#FFFFFF"
                            strokeWidth="7"
                            fill="none"
                          />
                          <path
                            d="M275 0L250 115L295 220"
                            stroke="#60A5FA"
                            strokeWidth="6"
                            fill="none"
                          />
                          <text x="16" y="24" fontSize="11" fill="#4B5563" fontWeight="600">
                            Shiv Mandir
                          </text>
                          <text x="200" y="22" fontSize="11" fill="#15803D" fontWeight="600">
                            Herbal Garden
                          </text>
                        </svg>

                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                          <div className="w-16 h-16 rounded-full border-[3px] border-[#4B4D54] overflow-hidden shadow-lg bg-white">
                            <img
                              src="https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=200&q=80"
                              alt="Sky Paragliding Pin"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="mt-1 px-2 py-0.5 rounded bg-white/90 text-[10.5px] font-bold text-[#141318] shadow-sm text-center leading-tight">
                            Sky
                            <br />
                            Paragliding
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {lightboxPhoto && (
                  <div
                    onClick={() => setLightboxPhoto(null)}
                    className="absolute inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 pt-12"
                  >
                    <div className="flex items-center justify-between text-white">
                      <span className="text-xs font-bold">{lightboxPhoto.city}</span>
                      <button
                        onClick={() => setLightboxPhoto(null)}
                        className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <img
                      src={lightboxPhoto.url}
                      alt={lightboxPhoto.caption}
                      className="w-full max-h-[65%] object-contain rounded-xl"
                    />
                    <p className="text-white/90 text-xs text-center pb-4">
                      {lightboxPhoto.caption}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================
                SCREEN 5D: CREATE REVIEW SCREEN ("Add Review")
            ============================================================ */}
            {screen === 'createReview' && (
              <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                <div
                  style={{
                    background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                  }}
                  className="relative pt-11 pb-4 px-4 text-white flex items-center justify-between overflow-hidden shrink-0"
                >
                  <button
                    onClick={() => setScreen('businessProfile')}
                    aria-label="Back to Business Profile"
                    className="relative z-10 p-1 -ml-1 text-white hover:opacity-80"
                  >
                    <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                  </button>
                  <h1 className="relative z-10 text-[16.5px] font-bold tracking-tight">
                    Create Review
                  </h1>
                  <div className="w-6" />
                </div>

                <div className="flex-1 flex flex-col justify-between px-3.5 pt-4 pb-6 overflow-y-auto scrollbar-none">
                  <div>
                    <div className="flex items-center gap-3 px-1 mb-4">
                      <img
                        src={profileData.avatarUrl}
                        alt={profileData.name}
                        className="w-12 h-12 rounded-full object-cover shrink-0"
                      />
                      <div>
                        <h2 className="text-[14.5px] font-semibold text-[#141318]">
                          {profileData.name}
                        </h2>
                        <p className="text-[11.5px] text-[#6E717A]">{profileData.handle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 px-1 mb-4">
                      <span className="text-[13.5px] text-[#6E717A]">Rating:</span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((starNum) => (
                          <button
                            key={starNum}
                            type="button"
                            onClick={() => setReviewRating(starNum)}
                            aria-label={`Rate ${starNum} stars`}
                          >
                            <Star
                              className={`w-6 h-6 transition-colors ${
                                starNum <= reviewRating
                                  ? 'fill-[#FBBF24] text-[#FBBF24]'
                                  : 'fill-gray-400 text-gray-400'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
                      <div className="px-3.5 py-3 border-b border-gray-200">
                        <input
                          type="text"
                          value={reviewTitle}
                          onChange={(e) => setReviewTitle(e.target.value)}
                          placeholder="Title"
                          className="w-full bg-transparent text-[13.5px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                        />
                      </div>

                      <div className="px-3.5 py-3 border-b border-gray-200">
                        <select
                          value={reviewActivity}
                          onChange={(e) => setReviewActivity(e.target.value)}
                          className="w-full bg-transparent text-[13.5px] text-[#6E717A] focus:outline-none cursor-pointer"
                        >
                          <option value="">Select Activity</option>
                          <option value="Paragliding - Adult">Paragliding - Adult</option>
                          <option value="Paragliding - Kids [8-15 years]">
                            Paragliding - Kids [8-15 years]
                          </option>
                        </select>
                      </div>

                      <div className="p-3.5 flex flex-col justify-between min-h-[245px]">
                        <div className="flex items-start justify-between gap-2">
                          <textarea
                            rows={5}
                            value={reviewBody}
                            onChange={(e) => setReviewBody(e.target.value)}
                            placeholder="What's on your mind?"
                            className="w-full bg-transparent text-[13.5px] text-[#141318] placeholder-[#8E9099] resize-none focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setReviewPhotos((prev) => [
                                ...prev,
                                {
                                  id: `rp-${Date.now()}`,
                                  url: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=400&q=80'
                                }
                              ]);
                              showToast('Photo added to review');
                            }}
                            aria-label="Add review photo"
                            className="text-[#8E9099] hover:text-[#F58220] shrink-0"
                          >
                            <Camera className="w-5 h-5 stroke-[1.75]" />
                          </button>
                        </div>

                        {reviewPhotos.length > 0 && (
                          <div className="flex items-center gap-2 overflow-x-auto pt-3 scrollbar-none">
                            {reviewPhotos.map((ph) => (
                              <div
                                key={ph.id}
                                className="relative w-[92px] h-[92px] rounded-xl overflow-hidden shrink-0"
                              >
                                <img
                                  src={ph.url}
                                  alt="Review preview"
                                  className="w-full h-full object-cover"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    setReviewPhotos((prev) =>
                                      prev.filter((item) => item.id !== ph.id)
                                    )
                                  }
                                  className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-black/40 text-white flex items-center justify-center"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setBusinessReviews((prev) => [
                        {
                          id: `br-${Date.now()}`,
                          author: profileData.name,
                          handle: profileData.handle,
                          avatar: profileData.avatarUrl,
                          activity:
                            reviewActivity ||
                            reviewTitle.trim() ||
                            'Paragliding - Adult',
                          rating: reviewRating,
                          date: 'Just now',
                          text:
                            reviewBody.trim() ||
                            'Incredible flight over Chandigarh hills with super friendly pilots!',
                          photos: reviewPhotos.map((p) => p.url),
                          extraPhotosCount: 0,
                          likes: 1
                        },
                        ...prev
                      ]);
                      setBusinessSubTab('reviews');
                      setScreen('businessProfile');
                      showToast('Review posted!');
                    }}
                    style={{
                      background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                    }}
                    className="w-full py-3 mt-5 rounded-xl text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
                  >
                    Post
                  </button>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 5F: CREATE SQUAD FULL-SCREEN FLOW
            ============================================================ */}
            {screen === 'createSquad' && (
              <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                <div className="flex-1 overflow-y-auto pb-8 scrollbar-none">
                  <div
                    onClick={() => {
                      setNewSquadBannerUploaded(!newSquadBannerUploaded);
                      showToast(
                        newSquadBannerUploaded
                          ? 'Banner reset'
                          : 'Squad cover banner selected!'
                      );
                    }}
                    className="relative h-52 w-full bg-gradient-to-b from-[#55565B] via-[#34353A] to-[#0D0D0F] flex flex-col items-center justify-center text-white cursor-pointer overflow-hidden"
                  >
                    {newSquadBannerUploaded && (
                      <img
                        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"
                        alt="Uploaded Squad Banner"
                        className="absolute inset-0 w-full h-full object-cover opacity-55"
                      />
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTab('match');
                        setScreen('home');
                      }}
                      aria-label="Back to Squads"
                      className="absolute top-11 left-3.5 w-8 h-8 rounded-full flex items-center justify-center text-white hover:bg-white/10"
                    >
                      <ChevronLeft className="w-5 h-5 stroke-[2.4]" />
                    </button>

                    <div className="relative z-10 flex items-center gap-3 -mt-4">
                      <div className="w-11 h-12 rounded-lg bg-white text-[#232428] flex items-center justify-center shadow-md">
                        <ImageIcon className="w-7 h-7 stroke-[2]" />
                      </div>
                      <div className="text-[14px] font-medium leading-tight text-white/95">
                        Upload Banner
                        <br />
                        Image
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-center -mt-16 mb-5">
                    <button
                      type="button"
                      onClick={() => {
                        setNewSquadAvatarUploaded(!newSquadAvatarUploaded);
                        showToast(
                          newSquadAvatarUploaded
                            ? 'Emblem reset'
                            : 'Squad profile emblem uploaded!'
                        );
                      }}
                      className="relative w-32 h-32 rounded-full bg-gradient-to-b from-[#66676D] via-[#38393E] to-[#111215] shadow-xl flex flex-col items-center justify-center text-white p-3 overflow-hidden"
                    >
                      {newSquadAvatarUploaded && (
                        <img
                          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=300&q=80"
                          alt="Squad Emblem"
                          className="absolute inset-0 w-full h-full object-cover opacity-45"
                        />
                      )}
                      <User className="relative z-10 w-10 h-10 fill-white text-white mb-1" />
                      <span className="relative z-10 text-[11px] font-medium leading-tight text-center text-white/95">
                        Upload Profile
                        <br />
                        Picture
                      </span>
                    </button>
                  </div>

                  <div className="px-4 space-y-5">
                    <div>
                      <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                        Details
                      </h2>
                      <div className="space-y-2.5">
                        <input
                          type="text"
                          value={newSquadName}
                          onChange={(e) => setNewSquadName(e.target.value)}
                          placeholder="Enter Squad Name"
                          className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none focus:border-[#F58220]"
                        />
                        <textarea
                          rows={3}
                          value={newSquadDescription}
                          onChange={(e) => setNewSquadDescription(e.target.value)}
                          placeholder="Enter Squad Description"
                          className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] resize-none focus:outline-none focus:border-[#F58220]"
                        />
                      </div>
                    </div>

                    <div>
                      <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                        Tags
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'Adventure',
                          'Culture',
                          'Food',
                          'Nature',
                          'Photography',
                          'Shopping',
                          'History',
                          'Wildlife'
                        ].map((tag) => {
                          const selected = newSquadTags.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() =>
                                setNewSquadTags((prev) =>
                                  prev.includes(tag)
                                    ? prev.filter((t) => t !== tag)
                                    : [...prev, tag]
                                )
                              }
                              className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-medium transition-colors ${
                                selected
                                  ? 'bg-[#F58220] text-white border border-[#F58220]'
                                  : 'bg-white text-[#555761] border border-gray-200 hover:border-[#F58220]'
                              }`}
                            >
                              {tag}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                        Members
                      </h2>

                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <div className="grid grid-cols-2 bg-[#F4F4F6] p-1 rounded-full flex-1">
                          {['Invite Only', 'Open To All'].map((opt) => {
                            const active = newSquadPrivacy === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setNewSquadPrivacy(opt)}
                                className={`py-2 px-2.5 rounded-full text-[11.5px] font-medium transition-all ${
                                  active
                                    ? 'bg-white text-[#141318] font-semibold shadow-xs'
                                    : 'text-[#3B3C42] hover:text-[#141318]'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => showToast('Squad invite link copied!')}
                          className="px-3.5 py-2.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center gap-1.5 text-[11.5px] font-medium text-[#141318] shrink-0"
                        >
                          <Share2 className="w-3.5 h-3.5 text-[#141318]" />
                          <span>Copy Invite</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                        {createSquadMembers.map((member) => {
                          const isConnected = !!squadMemberConnected[member.id];
                          return (
                            <div
                              key={member.id}
                              className="relative w-[114px] h-[168px] rounded-2xl overflow-hidden shrink-0 shadow-xs bg-gray-900"
                            >
                              <img
                                src={member.avatar}
                                alt={member.name}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                              <button
                                type="button"
                                onClick={() =>
                                  setCreateSquadMembers((prev) =>
                                    prev.filter((m) => m.id !== member.id)
                                  )
                                }
                                aria-label="Remove member"
                                className="absolute top-2 right-2 text-white/90 hover:text-white"
                              >
                                <X className="w-3.5 h-3.5 stroke-[2.4]" />
                              </button>

                              <div className="absolute inset-x-2 bottom-2 text-white">
                                <div className="flex items-end justify-between gap-1 mb-1.5">
                                  <div className="min-w-0">
                                    <div className="text-[11px] font-bold leading-tight truncate">
                                      {member.name}
                                    </div>
                                    <div className="text-[8.5px] text-white/80 truncate">
                                      {member.handle}
                                    </div>
                                  </div>

                                  {member.isLeader && (
                                    <svg
                                      width="18"
                                      height="14"
                                      viewBox="0 0 20 16"
                                      fill="none"
                                      className="shrink-0 mb-0.5"
                                    >
                                      <path
                                        d="M2 13L1 4L6 8L10 2L14 8L19 4L18 13H2ZM2 15H18V16H2V15Z"
                                        fill="#FFFFFF"
                                      />
                                    </svg>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setSquadMemberConnected((prev) => ({
                                      ...prev,
                                      [member.id]: !prev[member.id]
                                    }));
                                    showToast(
                                      isConnected
                                        ? 'Disconnected'
                                        : `Connected with ${member.name}!`
                                    );
                                  }}
                                  className={`w-full py-1 rounded-full text-[10px] font-semibold transition-colors ${
                                    isConnected
                                      ? 'bg-[#F58220] text-white'
                                      : 'bg-white text-[#141318] hover:bg-orange-50'
                                  }`}
                                >
                                  {isConnected ? 'Connected' : 'Connect'}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-2 flex justify-center">
                      <button
                        type="button"
                        onClick={() => {
                          const titleVal = newSquadName.trim() || 'Himalayan Nomads';
                          setSquadTripPosts((prev) => [
                            {
                              id: `sqtrip-${Date.now()}`,
                              squadId: 'himalayan-nomads',
                              squadName: titleVal,
                              handle: profileData.handle,
                              subtitle:
                                newSquadDescription.trim() ||
                                `${newSquadPrivacy} • Your Squad planning a trip`,
                              destination: 'Spiti Valley',
                              duration: '5D/4N',
                              image:
                                'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80'
                            },
                            ...prev
                          ]);
                          setActiveTab('match');
                          setScreen('home');
                          showToast(`"${titleVal}" squad created!`);
                        }}
                        style={{
                          background:
                            'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                        }}
                        className="w-[225px] py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                      >
                        Create Squad
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 5H: CREATE POLL FULL-SCREEN FLOW
            ============================================================ */}
            {screen === 'createPoll' && (
              <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                <div
                  style={{
                    background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                  }}
                  className="relative pt-11 pb-4 px-4 text-white flex items-center justify-between overflow-hidden shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSquadDetailTab('analytics');
                      setScreen('squadProfile');
                    }}
                    aria-label="Back to Polls"
                    className="relative z-10 p-1 -ml-1 text-white hover:opacity-80"
                  >
                    <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                  </button>

                  <h1 className="relative z-10 text-[16.5px] font-bold tracking-tight">
                    Create Poll
                  </h1>

                  <div className="w-6" />
                </div>

                <div className="flex-1 overflow-y-auto px-4 pt-5 pb-8 flex flex-col justify-between scrollbar-none">
                  <div className="space-y-5">
                    <div>
                      <label className="block text-[15px] font-extrabold text-[#141318] mb-2.5">
                        Question
                      </label>
                      <textarea
                        rows={4}
                        value={pollQuestionInput}
                        onChange={(e) => setPollQuestionInput(e.target.value)}
                        placeholder="Enter Your Question"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] resize-none focus:outline-none focus:border-[#F58220]"
                      />
                    </div>

                    <div>
                      <label className="block text-[15px] font-extrabold text-[#141318] mb-2.5">
                        Options
                      </label>

                      <div className="space-y-2.5">
                        {pollOptionsInput.map((optVal, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-gray-200 bg-white focus-within:border-[#F58220]"
                          >
                            <input
                              type="text"
                              value={optVal}
                              onChange={(e) => {
                                const updated = [...pollOptionsInput];
                                updated[idx] = e.target.value;
                                setPollOptionsInput(updated);
                              }}
                              placeholder={`Option ${idx + 1}`}
                              className="flex-1 bg-transparent text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                            />
                            {(optVal.length > 0 || pollOptionsInput.length > 2) && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (pollOptionsInput.length > 2) {
                                    setPollOptionsInput((prev) =>
                                      prev.filter((_, i) => i !== idx)
                                    );
                                  } else {
                                    const updated = [...pollOptionsInput];
                                    updated[idx] = '';
                                    setPollOptionsInput(updated);
                                  }
                                }}
                                aria-label="Remove option"
                                className="text-gray-400 hover:text-gray-600 ml-2 shrink-0"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}

                        <div className="flex items-center px-3.5 py-3 rounded-xl border border-gray-200 bg-white focus-within:border-[#F58220]">
                          <input
                            type="text"
                            value={newPollOptionDraft}
                            onChange={(e) => setNewPollOptionDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && newPollOptionDraft.trim()) {
                                e.preventDefault();
                                setPollOptionsInput((prev) => [
                                  ...prev,
                                  newPollOptionDraft.trim()
                                ]);
                                setNewPollOptionDraft('');
                              }
                            }}
                            onBlur={() => {
                              if (newPollOptionDraft.trim()) {
                                setPollOptionsInput((prev) => [
                                  ...prev,
                                  newPollOptionDraft.trim()
                                ]);
                                setNewPollOptionDraft('');
                              }
                            }}
                            placeholder="Add another option..."
                            className="w-full bg-transparent text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 pt-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[13px] font-medium text-[#141318]">
                          Allow Multiple Votes?
                        </span>
                        <div className="grid grid-cols-2 bg-[#F4F4F6] p-1 rounded-full w-32 shrink-0">
                          {['Yes', 'No'].map((choice) => {
                            const active = pollAllowMultiple === choice;
                            return (
                              <button
                                key={choice}
                                type="button"
                                onClick={() => setPollAllowMultiple(choice)}
                                className={`py-1.5 rounded-full text-[12px] font-medium transition-all ${
                                  active
                                    ? 'bg-white text-[#141318] font-semibold shadow-xs'
                                    : 'text-[#3B3C42] hover:text-[#141318]'
                                }`}
                              >
                                {choice}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[13px] font-medium text-[#141318]">
                          Anonymous Voting?
                        </span>
                        <div className="grid grid-cols-2 bg-[#F4F4F6] p-1 rounded-full w-32 shrink-0">
                          {['Yes', 'No'].map((choice) => {
                            const active = pollAnonymousVoting === choice;
                            return (
                              <button
                                key={choice}
                                type="button"
                                onClick={() => setPollAnonymousVoting(choice)}
                                className={`py-1.5 rounded-full text-[12px] font-medium transition-all ${
                                  active
                                    ? 'bg-white text-[#141318] font-semibold shadow-xs'
                                    : 'text-[#3B3C42] hover:text-[#141318]'
                                }`}
                              >
                                {choice}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 pb-1 flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        const collectedOptions = [
                          ...pollOptionsInput.map((o) => o.trim()).filter(Boolean),
                          ...(newPollOptionDraft.trim()
                            ? [newPollOptionDraft.trim()]
                            : [])
                        ];
                        const finalOptions =
                          collectedOptions.length >= 2
                            ? collectedOptions
                            : ['North Indian Food', 'South Indian Thali'];
                        setCustomSquadPolls((prev) => [
                          {
                            id: `cp-${Date.now()}`,
                            question:
                              pollQuestionInput.trim() ||
                              'What should we order for dinner tonight?',
                            options: finalOptions,
                            allowMultipleVotes: pollAllowMultiple,
                            anonymousVoting: pollAnonymousVoting
                          },
                          ...prev
                        ]);
                        setSquadDetailTab('analytics');
                        setScreen('squadProfile');
                        showToast('Poll created and shared with squad!');
                      }}
                      style={{
                        background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                      }}
                      className="w-[225px] py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                    >
                      Create Poll
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 5J: CREATE CHALLENGE FULL-SCREEN FLOW
            ============================================================ */}
            {screen === 'createChallenge' && (
              <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                <div
                  style={{
                    background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                  }}
                  className="relative pt-11 pb-4 px-4 text-white flex items-center justify-between overflow-hidden shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('eco');
                      setScreen('home');
                    }}
                    aria-label="Back to Challenges"
                    className="relative z-10 p-1 -ml-1 text-white hover:opacity-80"
                  >
                    <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                  </button>

                  <h1 className="relative z-10 text-[16.5px] font-bold tracking-tight">
                    Create Challenge
                  </h1>

                  <div className="w-6" />
                </div>

                <div className="flex-1 overflow-y-auto px-4 pt-5 pb-8 space-y-5 scrollbar-none">
                  <div className="flex flex-col items-center text-center">
                    <ChallengeSingleShield variant={newChallengeShield} size="xl" />
                    <h2 className="text-[19px] font-semibold text-[#141318] mt-3">
                      {newChallengeName.trim() || 'Challenge Name'}
                    </h2>

                    <div className="flex items-center justify-center gap-2 mt-4">
                      {[
                        { id: 'red', ring: '#EF4444', fill: '#FEE2E2' },
                        { id: 'green', ring: '#9CA3AF', fill: '#D1D5DB' },
                        { id: 'blue', ring: '#3B82F6', fill: '#DBEAFE' },
                        { id: 'gold', ring: '#D99B26', fill: '#FEF3C7' },
                        { id: 'pink', ring: '#EC4899', fill: '#FCE7F3' },
                        { id: 'purple', ring: '#8B5CF6', fill: '#EDE9FE' }
                      ].map((swatch) => {
                        const isPicked = newChallengeShield === swatch.id;
                        return (
                          <button
                            key={swatch.id}
                            type="button"
                            onClick={() => setNewChallengeShield(swatch.id)}
                            aria-label={`Select ${swatch.id} shield badge`}
                            style={{
                              backgroundColor: isPicked ? swatch.fill : '#FFFFFF',
                              borderColor: isPicked ? swatch.ring : '#D1D5DB'
                            }}
                            className="w-11 h-11 rounded-full border transition-transform active:scale-95 shrink-0"
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-bold text-[#141318] mb-2.5">
                      Details
                    </h3>
                    <div className="space-y-2.5">
                      <input
                        type="text"
                        value={newChallengeName}
                        onChange={(e) => setNewChallengeName(e.target.value)}
                        placeholder="Enter Challenge Name"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none focus:border-[#F58220]"
                      />
                      <textarea
                        rows={3}
                        value={newChallengeDesc}
                        onChange={(e) => setNewChallengeDesc(e.target.value)}
                        placeholder="Enter Challenge Description"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] resize-none focus:outline-none focus:border-[#F58220]"
                      />
                      <input
                        type="text"
                        value={newChallengeMilestone}
                        onChange={(e) => setNewChallengeMilestone(e.target.value)}
                        placeholder="Milestone Amount"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none focus:border-[#F58220]"
                      />
                      <input
                        type="text"
                        value={newChallengePoints}
                        onChange={(e) => setNewChallengePoints(e.target.value)}
                        placeholder="Reward Points Amount"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-200 bg-white text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none focus:border-[#F58220]"
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-bold text-[#141318] mb-2.5">
                      Time Frame
                    </h3>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-gray-200 bg-white focus-within:border-[#F58220]">
                        <input
                          type="text"
                          value={newChallengeStartDate}
                          onChange={(e) => setNewChallengeStartDate(e.target.value)}
                          placeholder="Start Date"
                          className="w-full bg-transparent text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                        />
                        <Calendar className="w-4 h-4 text-[#6E717A] shrink-0" />
                      </div>

                      <div className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-gray-200 bg-white focus-within:border-[#F58220]">
                        <input
                          type="text"
                          value={newChallengeEndDate}
                          onChange={(e) => setNewChallengeEndDate(e.target.value)}
                          placeholder="End Date"
                          className="w-full bg-transparent text-[13px] text-[#141318] placeholder-[#8E9099] focus:outline-none"
                        />
                        <Calendar className="w-4 h-4 text-[#6E717A] shrink-0" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-bold text-[#141318] mb-2.5">
                      Tags
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Adventure',
                        'Culture',
                        'Food',
                        'Nature',
                        'Photography',
                        'Shopping',
                        'History',
                        'Wildlife'
                      ].map((tag) => {
                        const active = newChallengeTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() =>
                              setNewChallengeTags((prev) =>
                                prev.includes(tag)
                                  ? prev.filter((t) => t !== tag)
                                  : [...prev, tag]
                              )
                            }
                            className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-medium transition-colors ${
                              active
                                ? 'bg-[#F58220] text-white border border-[#F58220]'
                                : 'bg-white text-[#555761] border border-gray-200 hover:border-[#F58220]'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        const cleanTitle =
                          newChallengeName.trim() || 'Zero Plastic Trail';
                        const ptsNum = parseInt(newChallengePoints, 10) || 250;
                        const milestoneNum = parseInt(newChallengeMilestone, 10) || 5;
                        setEcoChallengesList((prev) => [
                          {
                            id: `eco-${Date.now()}`,
                            title: cleanTitle,
                            cardTitle: cleanTitle,
                            squad: 'Weekend Warriors',
                            shield: newChallengeShield,
                            global: true,
                            trending: true,
                            points: ptsNum,
                            goalText:
                              newChallengeDesc.trim() ||
                              `Complete ${milestoneNum} eco-verified stops with your squad`,
                            placesVisited: 1,
                            placesTotal: milestoneNum,
                            completionPct: 20,
                            dateRange:
                              newChallengeStartDate && newChallengeEndDate
                                ? `${newChallengeStartDate} - ${newChallengeEndDate}`
                                : '15 Jan - 21 Jan',
                            participantsCount: 15,
                            progressPct: 25,
                            progressText: '3/12 People Completed',
                            image:
                              'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80'
                          },
                          ...prev
                        ]);
                        setActiveTab('eco');
                        setScreen('home');
                        showToast(`"${cleanTitle}" challenge created!`);
                      }}
                      style={{
                        background:
                          'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                      }}
                      className="w-[225px] py-3 rounded-xl text-white text-[13.5px] font-bold shadow-md active:scale-[0.99] transition-transform"
                    >
                      Create Challenge
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 5K: LOCAL LOVE EXPLORER CHALLENGE DETAIL PAGE
            ============================================================ */}
            {screen === 'challengeDetail' &&
              (() => {
                const ch = selectedChallengeDetail || ecoChallengesList[0];
                const isJoined = !!joinedChallengeCards[ch.id];
                const visitedCount = isJoined
                  ? Math.min(ch.placesTotal, ch.placesVisited + 1)
                  : ch.placesVisited;
                const pctDisplay = isJoined
                  ? Math.min(100, Math.round((visitedCount / ch.placesTotal) * 100))
                  : ch.completionPct;

                return (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                    <div className="flex-1 overflow-y-auto pb-8 scrollbar-none">
                      <div className="relative h-52 w-full">
                        <img
                          src={ch.image}
                          alt={ch.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/30" />

                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab('eco');
                            setScreen('home');
                          }}
                          aria-label="Back to Challenges"
                          className="absolute top-11 left-3.5 w-8 h-8 rounded-full bg-black/35 text-white flex items-center justify-center backdrop-blur-sm"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="relative z-10 px-4 -mt-12 flex items-end justify-between gap-2">
                        <ChallengeSingleShield variant={ch.shield} size="lg" />

                        <div className="flex items-center gap-1.5 pb-1">
                          {ch.trending && (
                            <span className="px-3 py-1 rounded-full bg-[#F27D24] text-white text-[10.5px] font-semibold flex items-center gap-1 shadow-xs">
                              <span>🔥</span>
                              <span>Trending</span>
                            </span>
                          )}
                          {ch.global && (
                            <span className="px-3 py-1 rounded-full bg-[#3B126E] text-white text-[10.5px] font-semibold flex items-center gap-1 shadow-xs">
                              <span>🌐</span>
                              <span>Global</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="px-4 pt-3 pb-4 border-b border-gray-200 flex items-start justify-between gap-2">
                        <div>
                          <h1 className="text-[22px] font-extrabold text-[#141318] leading-[1.15]">
                            {ch.cardTitle.split('\n').map((line, i) => (
                              <span key={i} className="block">
                                {line}
                              </span>
                            ))}
                          </h1>

                          <div className="flex items-center gap-1.5 mt-2">
                            <div className="w-6 h-6 rounded-md border border-gray-200 bg-white flex items-center justify-center shrink-0">
                              <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
                                <path
                                  d="M4 8L10 24L16 14L22 24L28 8L21 12L16 6L11 12L4 8Z"
                                  fill="#C81E1E"
                                />
                              </svg>
                            </div>
                            <span className="text-[12.5px] text-[#555761] font-medium">
                              {ch.squad}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col items-end shrink-0">
                          <div className="flex items-baseline gap-1 mb-2">
                            <span className="text-[15.5px] font-extrabold text-[#4B1D8C]">
                              {ch.points}
                            </span>
                            <span className="text-[11px] font-semibold text-[#4B1D8C]">
                              Points
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setJoinedChallengeCards((prev) => ({
                                ...prev,
                                [ch.id]: !prev[ch.id]
                              }));
                              showToast(
                                isJoined
                                  ? `Left ${ch.title}`
                                  : `Joined ${ch.title}! +${ch.points} pts goal active`
                              );
                            }}
                            style={
                              !isJoined
                                ? {
                                    background:
                                      'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                                  }
                                : undefined
                            }
                            className={`px-5 py-2 rounded-xl text-[12px] font-bold transition-all shadow-sm ${
                              isJoined
                                ? 'bg-emerald-600 text-white'
                                : 'text-white active:scale-[0.98]'
                            }`}
                          >
                            {isJoined ? 'Joined ✓' : 'Join Challenge'}
                          </button>
                        </div>
                      </div>

                      <div className="px-4 py-3.5 border-b border-gray-200">
                        <p className="text-[12.5px] font-medium text-[#3B3C42] mb-2.5">
                          {ch.goalText}
                        </p>

                        <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                          <div
                            style={{ width: `${pctDisplay}%` }}
                            className="h-full rounded-full bg-[#EF5350] transition-all duration-300"
                          />
                        </div>

                        <div className="flex items-center justify-between text-[10px] text-[#6E717A] mt-1.5">
                          <span>
                            {visitedCount}/{ch.placesTotal} Places visited
                          </span>
                          <span>{pctDisplay}% Completion</span>
                        </div>
                      </div>

                      <div className="px-4 py-3 border-b border-gray-200">
                        <button
                          type="button"
                          onClick={() =>
                            setShowChallengeMoreDetails(!showChallengeMoreDetails)
                          }
                          className="w-full flex items-center justify-between text-left"
                        >
                          <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#3B3C42]">
                            <Calendar className="w-4 h-4 text-[#555761]" />
                            <span>{ch.dateRange}</span>
                          </div>

                          <div className="flex items-center gap-1 text-[11px] text-[#6E717A]">
                            <span>More Details</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${
                                showChallengeMoreDetails ? 'rotate-180' : ''
                              }`}
                            />
                          </div>
                        </button>

                        {showChallengeMoreDetails && (
                          <div className="mt-2.5 pt-2.5 border-t border-gray-100 text-[11px] text-[#555761] space-y-1">
                            <div>
                              • Check in at verified local homestays, eateries, or
                              artisans on Khojo.
                            </div>
                            <div>
                              • Earn +{ch.points} Khojo Points &amp; Eco-Conduct boost
                              upon completion.
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="pt-4">
                        <div className="px-4 flex items-center justify-between mb-2.5">
                          <div className="flex items-baseline gap-1.5">
                            <h2 className="text-[14.5px] font-bold text-[#141318]">
                              Top Participants
                            </h2>
                            <span className="text-[11px] text-[#6E717A]">
                              ({ch.participantsCount} total)
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setActiveSquadProfileId('weekend-warriors');
                              setSquadDetailTab('leaderboard');
                              setScreen('squadProfile');
                            }}
                            className="text-[10.5px] text-[#6E717A] hover:text-[#141318]"
                          >
                            View All
                          </button>
                        </div>

                        <div className="flex items-center gap-3 overflow-x-auto px-4 pb-1 scrollbar-none">
                          {squadAiBuddies.map((buddy) => (
                            <div
                              key={buddy.id}
                              onClick={() => {
                                setSelectedBuddyProfile(buddy);
                                setProfileViewMode('visitor');
                                setScreen('profile');
                              }}
                              className="relative w-[166px] h-[222px] rounded-2xl overflow-hidden shrink-0 shadow-sm cursor-pointer group bg-[#D1D5DB]"
                            >
                              {buddy.cardBg ? (
                                <img
                                  src={buddy.cardBg}
                                  alt={buddy.name}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-b from-[#E5E7EB] via-[#9CA3AF] to-[#27272A] flex items-center justify-center">
                                  <svg
                                    viewBox="0 0 160 200"
                                    className="w-36 h-44 text-[#6B7280] opacity-75 mt-4"
                                    fill="currentColor"
                                  >
                                    <circle cx="80" cy="64" r="32" />
                                    <path d="M24 185C24 142 48 118 80 118C112 118 136 142 136 185H24Z" />
                                  </svg>
                                </div>
                              )}

                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                              <span
                                style={{
                                  backgroundColor: buddy.statusBg,
                                  color: buddy.statusText
                                }}
                                className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md text-[10px] font-bold shadow-sm"
                              >
                                {buddy.statusLabel}
                              </span>

                              <div className="absolute inset-x-2.5 bottom-2.5 text-white">
                                <h3 className="text-[13.5px] font-bold leading-tight truncate">
                                  {buddy.name}
                                </h3>
                                <p className="text-[9.5px] text-white/80 truncate">
                                  {buddy.handle}
                                </p>

                                {buddy.mutualText && (
                                  <div className="flex items-center gap-1.5 mt-1.5">
                                    <img
                                      src={profileData.avatarUrl}
                                      alt="Mutual"
                                      className="w-4 h-4 rounded-full object-cover border border-white/60 shrink-0"
                                    />
                                    <span className="text-[8.5px] text-white/85 truncate">
                                      {buddy.mutualText}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="px-4 pt-4">
                        <h2 className="text-[14.5px] font-bold text-[#141318] mb-2.5">
                          Gallery
                        </h2>

                        <div className="grid grid-cols-3 gap-0.5 rounded-xl overflow-hidden">
                          {profileGridPhotos.map((photo) => (
                            <div
                              key={photo.id}
                              onClick={() => setLightboxPhoto(photo)}
                              className="aspect-square bg-gray-100 cursor-pointer overflow-hidden group"
                            >
                              <img
                                src={photo.url}
                                alt={photo.caption}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {lightboxPhoto && (
                      <div
                        onClick={() => setLightboxPhoto(null)}
                        className="absolute inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 pt-12"
                      >
                        <div className="flex items-center justify-between text-white">
                          <span className="text-xs font-bold">{lightboxPhoto.city}</span>
                          <button
                            type="button"
                            onClick={() => setLightboxPhoto(null)}
                            className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <img
                          src={lightboxPhoto.url}
                          alt={lightboxPhoto.caption}
                          className="w-full max-h-[65%] object-contain rounded-xl"
                        />
                        <p className="text-white/90 text-xs text-center pb-4">
                          {lightboxPhoto.caption}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}

            {/* ============================================================
                SCREEN 5G & 5H: DEDICATED SQUAD PAGES ("Weekend Warriors" & "Himalayan Nomads")
            ============================================================ */}
            {screen === 'squadProfile' &&
              (() => {
                const sq =
                  squadProfilesData[activeSquadProfileId] ||
                  squadProfilesData['weekend-warriors'];
                const isMember = !!joinedSquadMembership[sq.id];
                const isPlannedTripJoined = !!joinedSquadTrips[sq.plannedTrip.id];

                return (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                    <div className="flex-1 overflow-y-auto pb-24 scrollbar-none">
                      {squadDetailTab === 'overview' && (
                        <>
                          <div className="relative h-52 w-full">
                            <img
                              src={sq.coverUrl}
                              alt={sq.name}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/25" />

                            <div className="absolute top-11 inset-x-3.5 flex items-center justify-between">
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveTab('match');
                                  setScreen('home');
                                }}
                                aria-label="Back to Explore Squads"
                                className="w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center backdrop-blur-sm"
                              >
                                <ChevronLeft className="w-5 h-5" />
                              </button>

                              <div className="flex items-center gap-1 bg-black/50 backdrop-blur-md p-1 rounded-full border border-white/20">
                                {[
                                  { id: 'weekend-warriors', label: 'Weekend Warriors' },
                                  { id: 'himalayan-nomads', label: 'Himalayan Nomads' }
                                ].map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => {
                                      setActiveSquadProfileId(opt.id);
                                      setSquadDetailTab('overview');
                                    }}
                                    className={`px-2.5 py-0.5 rounded-full text-[9.5px] font-bold transition-all ${
                                      activeSquadProfileId === opt.id
                                        ? 'bg-[#F58220] text-white'
                                        : 'text-white/80 hover:text-white'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-black/60 text-white text-[9.5px] font-semibold">
                              {sq.coverPhotoCount}
                            </span>
                          </div>

                          <div className="relative z-10 flex flex-col items-center px-4 -mt-14">
                            <div className="w-[108px] h-[108px] rounded-none bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-gray-100 flex items-center justify-center p-4">
                              {sq.emblemType === 'warriors' ? (
                                <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
                                  <path
                                    d="M6 16L18 50L32 28L46 50L58 16L43 24L32 12L21 24L6 16Z"
                                    fill="#C81E1E"
                                  />
                                  <polygon
                                    points="32,25 34.8,31.5 41.8,32.1 36.4,36.7 38.1,43.5 32,39.8 25.9,43.5 27.6,36.7 22.2,32.1 29.2,31.5"
                                    fill="#FFFFFF"
                                  />
                                </svg>
                              ) : (
                                <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
                                  <circle cx="32" cy="32" r="28" fill="#F3E8FF" />
                                  <path
                                    d="M12 46L26 22L35 36L42 26L52 46H12Z"
                                    fill="#4B1D8C"
                                  />
                                  <path
                                    d="M26 22L31 30L26 32L22 29L26 22Z"
                                    fill="#FFFFFF"
                                  />
                                  <circle cx="45" cy="18" r="4.5" fill="#F58220" />
                                </svg>
                              )}
                            </div>

                            <h1 className="text-[22px] font-extrabold text-[#141318] text-center tracking-tight mt-3">
                              {sq.name}
                            </h1>
                            <p className="text-[11.5px] text-[#6E717A] text-center mt-1 max-w-[290px]">
                              {sq.tagline}
                            </p>

                            <div className="w-full flex items-center justify-between gap-2.5 mt-4 pb-4 border-b border-gray-200">
                              <div className="flex items-center gap-4 shrink-0">
                                <div className="text-center">
                                  <div className="text-[16px] font-extrabold text-[#141318] leading-tight">
                                    {sq.membersCount + (isMember ? 1 : 0)}
                                  </div>
                                  <div className="text-[10.5px] text-[#6E717A]">Members</div>
                                </div>

                                <div className="text-center">
                                  <div className="text-[16px] font-extrabold text-[#141318] leading-tight">
                                    {sq.rating}
                                  </div>
                                  <div className="flex justify-center mt-0.5">
                                    <Star className="w-3.5 h-3.5 fill-[#6E717A] text-[#6E717A]" />
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 flex-1 justify-end">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setJoinedSquadMembership((prev) => ({
                                      ...prev,
                                      [sq.id]: !prev[sq.id]
                                    }));
                                    showToast(
                                      isMember
                                        ? `Left ${sq.name}`
                                        : `Welcome to ${sq.name}!`
                                    );
                                  }}
                                  style={
                                    !isMember
                                      ? {
                                          background:
                                            'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                                        }
                                      : undefined
                                  }
                                  className={`flex-1 max-w-[175px] py-2.5 rounded-xl text-[13px] font-bold transition-all shadow-sm ${
                                    isMember
                                      ? 'bg-emerald-600 text-white'
                                      : 'text-white active:scale-[0.99]'
                                  }`}
                                >
                                  {isMember ? 'Joined Squad ✓' : 'Join Squad'}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => showToast(`${sq.name} invite link copied!`)}
                                  aria-label="Share squad"
                                  className="w-10 h-10 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-[#7A7C85] shrink-0"
                                >
                                  <Share2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 space-y-5">
                            {/* Challenges Card */}
                            <section className="px-4">
                              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-xs bg-white">
                                <div
                                  style={{
                                    background:
                                      'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                                  }}
                                  className="px-4 py-2.5 flex items-center justify-between text-white"
                                >
                                  <h2 className="text-[14.5px] font-bold">Challenges</h2>
                                  <button
                                    type="button"
                                    onClick={() => setSquadDetailTab('challenges')}
                                    className="text-[10.5px] text-white/85 hover:text-white"
                                  >
                                    View All
                                  </button>
                                </div>

                                <div className="grid grid-cols-4 gap-1.5 px-2.5 py-3.5 text-center">
                                  {sq.challenges.map((ch) => (
                                    <div
                                      key={ch.id}
                                      onClick={() => setSquadDetailTab('challenges')}
                                      className="flex flex-col items-center gap-1.5 cursor-pointer"
                                    >
                                      <ChallengeSingleShield variant={ch.variant} />
                                      <span className="text-[10.5px] font-semibold text-[#141318] leading-tight whitespace-pre-line">
                                        {ch.label}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </section>

                            {/* Top Members Leaderboard */}
                            <section className="px-4">
                              <div className="flex items-center justify-between mb-2.5">
                                <h2 className="text-[15px] font-bold text-[#141318]">
                                  Top Members
                                </h2>
                                <button
                                  type="button"
                                  onClick={() => setSquadDetailTab('leaderboard')}
                                  className="text-[10.5px] text-[#6E717A] hover:text-[#141318]"
                                >
                                  View All
                                </button>
                              </div>

                              <div className="space-y-2.5">
                                {sq.topMembers.map((member) => (
                                  <div
                                    key={member.rank}
                                    className="relative bg-white rounded-2xl border border-gray-200/80 px-3.5 py-2.5 flex items-center justify-between overflow-hidden shadow-2xs"
                                  >
                                    <div className="relative z-10 flex items-center gap-3 min-w-0">
                                      <div className="relative w-12 h-14 flex items-center justify-center shrink-0">
                                        <svg
                                          width="24"
                                          height="20"
                                          viewBox="0 0 24 20"
                                          className="absolute -bottom-0.5 left-1/2 -translate-x-1/2"
                                        >
                                          <path
                                            d="M2 0H22V19L12 13L2 19V0Z"
                                            fill="#7F1D1D"
                                          />
                                        </svg>

                                        <div
                                          style={{
                                            clipPath:
                                              'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
                                            backgroundColor: member.ribbonColor
                                          }}
                                          className="w-11 h-12 p-[2.5px] flex items-center justify-center"
                                        >
                                          <img
                                            src={member.avatar}
                                            alt={member.name}
                                            style={{
                                              clipPath:
                                                'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)'
                                            }}
                                            className="w-full h-full object-cover"
                                          />
                                        </div>

                                        <span
                                          style={{ backgroundColor: member.ribbonColor }}
                                          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full text-white text-[9px] font-black flex items-center justify-center shadow"
                                        >
                                          {member.rank}
                                        </span>
                                      </div>

                                      <div className="min-w-0">
                                        <h3 className="text-[13.5px] font-bold text-[#141318] truncate">
                                          {member.name}
                                        </h3>
                                        <p className="text-[10.5px] text-[#6E717A] truncate">
                                          {member.handle}
                                        </p>
                                      </div>
                                    </div>

                                    <div className="relative z-10 text-right shrink-0">
                                      <div className="text-[15px] font-extrabold text-[#4B1D8C] leading-none">
                                        {member.points}
                                      </div>
                                      <div className="text-[10px] font-semibold text-[#4B1D8C] mt-0.5">
                                        Points
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </section>

                            {/* Previous Trips Timeline */}
                            <section>
                              <div className="px-4 flex items-baseline gap-1.5 mb-2.5">
                                <h2 className="text-[15px] font-bold text-[#141318]">
                                  Previous Trips
                                </h2>
                                <span className="text-[11px] text-[#6E717A]">
                                  {sq.totalTripsLabel}
                                </span>
                              </div>

                              <div className="flex items-start gap-3 overflow-x-auto px-4 pb-1 scrollbar-none">
                                {sq.previousTrips.map((pt) => (
                                  <div key={pt.id} className="w-[218px] shrink-0">
                                    <div className="flex items-center gap-1.5 mb-2">
                                      <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                                      <span className="text-[15px] font-extrabold text-[#141318]">
                                        {pt.dateNum}
                                      </span>
                                      <span className="text-[11px] text-[#6E717A]">
                                        {pt.month}
                                      </span>
                                      <div className="flex-1 border-t border-dashed border-gray-300 ml-1" />
                                    </div>

                                    <div className="bg-white rounded-2xl border border-gray-200/80 p-2 flex items-center gap-2.5 shadow-2xs">
                                      <img
                                        src={pt.image}
                                        alt={pt.title}
                                        className="w-20 h-20 rounded-xl object-cover shrink-0"
                                      />
                                      <div className="min-w-0">
                                        <span className="text-[10px] font-semibold text-[#16A34A]">
                                          Trip
                                        </span>
                                        <h3 className="text-[14.5px] font-bold text-[#141318] leading-tight truncate">
                                          {pt.title}
                                        </h3>
                                        <div className="text-[10.5px] text-[#6E717A] mt-0.5">
                                          {pt.members}
                                        </div>
                                        <div className="text-[10.5px] text-[#6E717A]">
                                          {pt.duration}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </section>

                            {/* Squad Gallery Strip */}
                            <section className="px-4">
                              <div className="flex items-center justify-between mb-2">
                                <h2 className="text-[15px] font-bold text-[#141318]">
                                  Gallery
                                </h2>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setLightboxPhoto({
                                      city: sq.name,
                                      caption: 'Squad Expedition Gallery',
                                      url: sq.gallery[0]
                                    })
                                  }
                                  className="text-[10.5px] text-[#6E717A] hover:text-[#141318]"
                                >
                                  View All
                                </button>
                              </div>

                              <div className="grid grid-cols-3 gap-1">
                                {sq.gallery.map((gUrl, i) => (
                                  <div
                                    key={i}
                                    onClick={() =>
                                      setLightboxPhoto({
                                        city: sq.name,
                                        caption: `Squad highlight #${i + 1}`,
                                        url: gUrl
                                      })
                                    }
                                    className="aspect-square bg-gray-100 cursor-pointer overflow-hidden"
                                  >
                                    <img
                                      src={gUrl}
                                      alt={`${sq.name} ${i + 1}`}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                ))}
                              </div>
                            </section>

                            {/* Squad Posts Section */}
                            <section className="space-y-3">
                              <h2 className="px-4 text-[15px] font-bold text-[#141318]">
                                Posts
                              </h2>

                              <div className="relative h-[205px] w-full overflow-hidden">
                                <img
                                  src={sq.plannedTrip.image}
                                  alt={sq.plannedTrip.destination}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-[#0B1736]/35 to-[#0B1736]/55" />

                                <div className="absolute top-3 inset-x-4 flex items-center justify-between text-white">
                                  <div className="flex items-center gap-2.5">
                                    <div className="relative w-8 h-8 rounded-md bg-white flex items-center justify-center shrink-0">
                                      <span className="text-[11px] font-black text-[#C81E1E]">
                                        {sq.emblemType === 'warriors' ? 'W' : 'H'}
                                      </span>
                                    </div>
                                    <div>
                                      <div className="text-[12px] font-bold leading-tight">
                                        {sq.name}
                                      </div>
                                      <div className="text-[9.5px] text-white/75 leading-tight">
                                        {sq.plannedTrip.handle}
                                      </div>
                                    </div>
                                  </div>
                                  <MoreVertical className="w-4 h-4 text-white/85" />
                                </div>

                                <div className="absolute bottom-3.5 inset-x-4 flex items-end justify-between gap-2 text-white">
                                  <div>
                                    <div className="text-[10.5px] text-white/85">
                                      Your Squad planning a trip
                                    </div>
                                    <h3 className="text-[18px] font-extrabold leading-tight mt-0.5">
                                      {sq.plannedTrip.destination}
                                    </h3>
                                    <div className="text-[11.5px] text-white/90 mt-0.5">
                                      {sq.plannedTrip.duration}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2.5 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setJoinedSquadTrips((prev) => ({
                                          ...prev,
                                          [sq.plannedTrip.id]: !prev[sq.plannedTrip.id]
                                        }));
                                        showToast(
                                          isPlannedTripJoined
                                            ? `Left ${sq.plannedTrip.destination} trip`
                                            : `Joined ${sq.name} trip to ${sq.plannedTrip.destination}!`
                                        );
                                      }}
                                      className={`px-9 py-2 rounded-lg border text-[12px] font-semibold transition-colors ${
                                        isPlannedTripJoined
                                          ? 'bg-[#F58220] border-[#F58220] text-white'
                                          : 'border-white/80 bg-black/25 text-white hover:bg-white/15'
                                      }`}
                                    >
                                      {isPlannedTripJoined ? 'Joined ✓' : 'Join'}
                                    </button>
                                    <Share2 className="w-4 h-4 text-white" />
                                  </div>
                                </div>
                              </div>
                            </section>
                          </div>
                        </>
                      )}

                      {squadDetailTab === 'leaderboard' && (
                        <div className="bg-[#F6F6F8] min-h-full">
                          <div
                            style={{
                              background:
                                'linear-gradient(155deg, #4B1D8C 0%, #260B4D 100%)'
                            }}
                            className="relative pt-11 px-3.5 pb-0 text-white overflow-hidden"
                          >
                            <h1 className="relative z-10 text-[22px] font-bold tracking-tight mb-9">
                              Leaderboard
                            </h1>
                            <div className="relative z-10 grid grid-cols-3 gap-2 items-end">
                              {[
                                {
                                  rank: 2,
                                  name: 'Rahul\nKumar',
                                  points: '2800',
                                  borderCol: '#9CA3AF',
                                  cardHeight: 'h-[132px]',
                                  avatar:
                                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
                                },
                                {
                                  rank: 1,
                                  name: 'Abhi\nBharadwaj',
                                  points: '3000',
                                  borderCol: '#D99B26',
                                  cardHeight: 'h-[148px]',
                                  avatar:
                                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
                                },
                                {
                                  rank: 3,
                                  name: 'Anshika\nSharma',
                                  points: '2500',
                                  borderCol: '#B45309',
                                  cardHeight: 'h-[132px]',
                                  avatar:
                                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
                                }
                              ].map((pod) => (
                                <div
                                  key={pod.rank}
                                  className={`relative bg-white rounded-t-2xl ${pod.cardHeight} pt-9 px-1.5 pb-2.5 flex flex-col items-center justify-between text-center text-[#141318] shadow-md`}
                                >
                                  <img
                                    src={pod.avatar}
                                    alt={pod.name}
                                    style={{ borderColor: pod.borderCol }}
                                    className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full object-cover border-2 bg-white"
                                  />
                                  <div className="text-[11.5px] font-bold leading-tight whitespace-pre-line text-[#141318] mt-1">
                                    {pod.name}
                                  </div>
                                  <div>
                                    <div className="text-[14.5px] font-extrabold text-[#EA5B0C] leading-none">
                                      {pod.points}
                                    </div>
                                    <div className="text-[9.5px] font-semibold text-[#EA5B0C] mt-0.5">
                                      Points
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="px-3.5 pt-3.5 pb-6 space-y-2.5">
                            {sq.topMembers.map((row, idx) => (
                              <div
                                key={row.rank}
                                className="bg-white rounded-2xl border border-gray-200/80 px-3.5 py-2.5 flex items-center justify-between shadow-2xs"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span className="w-4 text-[12px] font-semibold text-[#555761] text-center">
                                    {idx + 4}
                                  </span>
                                  <img
                                    src={row.avatar}
                                    alt={row.name}
                                    className="w-11 h-11 rounded-full object-cover"
                                  />
                                  <div className="min-w-0">
                                    <h3 className="text-[13.5px] font-bold text-[#141318] truncate">
                                      {row.name}
                                    </h3>
                                    <p className="text-[10.5px] text-[#6E717A] truncate">
                                      {row.handle}
                                    </p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-[15px] font-extrabold text-[#4B1D8C] leading-none">
                                    {row.points}
                                  </div>
                                  <div className="text-[10px] font-semibold text-[#4B1D8C] mt-0.5">
                                    Points
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {squadDetailTab === 'challenges' && (
                        <div className="bg-white min-h-full">
                          <div
                            style={{
                              background:
                                'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                            }}
                            className="relative pt-11 pb-5 px-4 text-white flex items-center justify-between overflow-hidden"
                          >
                            <h1 className="text-[22px] font-bold tracking-tight">
                              Challenges
                            </h1>
                            <span className="text-xs font-extrabold bg-white/15 px-3 py-1 rounded-full">
                              🔥 Streak 16
                            </span>
                          </div>
                          <div className="px-4 pt-3.5 pb-6 space-y-4">
                            <button
                              type="button"
                              onClick={() => setScreen('createChallenge')}
                              style={{
                                background:
                                  'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                              }}
                              className="w-full py-2.5 rounded-xl text-white text-[13.5px] font-bold shadow-sm"
                            >
                              Create Challenge
                            </button>
                            <div className="grid grid-cols-2 gap-3">
                              {ecoChallengesList.map((ch) => (
                                <div
                                  key={ch.id}
                                  onClick={() => {
                                    setSelectedChallengeDetail(ch);
                                    setScreen('challengeDetail');
                                  }}
                                  className="bg-white rounded-2xl p-2.5 shadow-sm border border-gray-100 flex flex-col items-center text-center cursor-pointer"
                                >
                                  <img
                                    src={ch.image}
                                    alt={ch.title}
                                    className="w-full h-24 object-cover rounded-xl mb-2"
                                  />
                                  <h3 className="text-[13px] font-bold text-[#141318]">
                                    {ch.title}
                                  </h3>
                                  <span className="text-[10px] text-[#6E717A] mt-0.5">
                                    {ch.squad}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {squadDetailTab === 'trips' && (
                        <div className="bg-white min-h-full">
                          <div
                            style={{
                              background:
                                'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                            }}
                            className="relative pt-11 pb-4 px-4 text-white overflow-hidden"
                          >
                            <h1 className="text-[22px] font-bold tracking-tight mb-3">
                              Timeline
                            </h1>
                            <div
                              onClick={() =>
                                setTimelineHeroIdx(
                                  (timelineHeroIdx + 1) % upcomingTrips.length
                                )
                              }
                              className="relative h-40 rounded-2xl overflow-hidden cursor-pointer"
                            >
                              <img
                                src={upcomingTrips[timelineHeroIdx].image}
                                alt={upcomingTrips[timelineHeroIdx].title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                              <div className="absolute bottom-3 left-3.5">
                                <h3 className="text-[16px] font-bold">
                                  {upcomingTrips[timelineHeroIdx].title}
                                </h3>
                                <p className="text-[11px] text-white/85">
                                  {upcomingTrips[timelineHeroIdx].subtitle}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="px-4 pt-3.5 pb-6 space-y-3">
                            <button
                              type="button"
                              onClick={() => setShowCreateTripModal(true)}
                              style={{
                                background:
                                  'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                              }}
                              className="w-full py-2.5 rounded-xl text-white text-[13.5px] font-bold shadow-sm"
                            >
                              Create Trip
                            </button>
                            <div className="flex items-center justify-between">
                              <span className="text-[14px] font-bold">Year</span>
                              <select
                                value={timelineYear}
                                onChange={(e) => setTimelineYear(e.target.value)}
                                className="px-3 py-1 rounded-xl border border-gray-200 text-xs"
                              >
                                <option value="2025">2025</option>
                                <option value="2024">2024</option>
                              </select>
                            </div>
                            {sq.previousTrips.map((item) => (
                              <div
                                key={item.id}
                                className="py-2.5 border-b border-gray-100 flex items-center justify-between"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="text-center w-8">
                                    <div className="text-sm font-extrabold">
                                      {item.dateNum}
                                    </div>
                                    <div className="text-[10px] text-gray-500">
                                      {item.month}
                                    </div>
                                  </div>
                                  <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-12 h-12 rounded-xl object-cover"
                                  />
                                  <div>
                                    <div className="text-sm font-bold">{item.title}</div>
                                    <div className="text-[11px] text-gray-500">
                                      {item.duration}
                                    </div>
                                  </div>
                                </div>
                                <span className="px-2 py-0.5 rounded bg-gray-100 text-[10px] text-gray-600">
                                  Trip
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {squadDetailTab === 'analytics' && (
                        <div className="bg-[#F6F6F8] min-h-full">
                          <div
                            style={{
                              background:
                                'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                            }}
                            className="relative pt-11 pb-5 px-4 text-white"
                          >
                            <h1 className="text-[22px] font-bold tracking-tight">Polls</h1>
                          </div>
                          <div className="px-3.5 pt-3.5 pb-6 space-y-3">
                            <button
                              type="button"
                              onClick={() => setScreen('createPoll')}
                              style={{
                                background:
                                  'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                              }}
                              className="w-full py-2.5 rounded-xl text-white text-[13.5px] font-bold shadow-sm"
                            >
                              Create Poll
                            </button>

                            <article className="bg-white rounded-2xl p-3.5 shadow-2xs border border-gray-100">
                              <h3 className="text-[15px] font-semibold text-[#141318] mb-3">
                                Where should we have breakfast tomorrow?
                              </h3>
                              <div className="space-y-2">
                                {Object.entries(breakfastPollVotes).map(
                                  ([place, votes]) => {
                                    const isSelected = breakfastPollChoice === place;
                                    return (
                                      <button
                                        key={place}
                                        type="button"
                                        onClick={() => {
                                          if (breakfastPollChoice === place) return;
                                          setBreakfastPollVotes((prev) => ({
                                            ...prev,
                                            [breakfastPollChoice]: Math.max(
                                              1,
                                              prev[breakfastPollChoice] - 1
                                            ),
                                            [place]: prev[place] + 1
                                          }));
                                          setBreakfastPollChoice(place);
                                        }}
                                        className="relative w-full h-10 rounded-lg border border-gray-200 bg-white overflow-hidden flex items-center justify-between px-3.5 text-left"
                                      >
                                        <div
                                          style={{ width: `${Math.min(82, votes * 16)}%` }}
                                          className={`absolute inset-y-0 left-0 ${
                                            isSelected
                                              ? 'bg-[#FDE6C4]'
                                              : 'bg-[#E5E7EB]/85'
                                          }`}
                                        />
                                        <span className="relative z-10 text-[12px] font-medium text-[#141318]">
                                          {place}
                                        </span>
                                        <span className="relative z-10 text-[10.5px] text-[#6E717A]">
                                          {votes} Votes
                                        </span>
                                      </button>
                                    );
                                  }
                                )}
                              </div>
                            </article>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Floating 6-Icon Pill Bottom Bar */}
                    <div className="absolute bottom-3 inset-x-3 z-30">
                      <div className="bg-white rounded-full px-4 py-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.14)] border border-gray-100 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            if (squadDetailTab !== 'overview') {
                              setSquadDetailTab('overview');
                            } else {
                              setActiveTab('match');
                              setScreen('home');
                            }
                          }}
                          aria-label="Back"
                          className="p-1.5 text-[#3B3C42] hover:text-[#F27D24]"
                        >
                          <ArrowLeft className="w-5 h-5 stroke-[2]" />
                        </button>

                        {[
                          { id: 'overview', icon: Users, label: 'Squad Overview' },
                          { id: 'leaderboard', icon: Trophy, label: 'Leaderboard' },
                          { id: 'challenges', icon: Flag, label: 'Challenges' },
                          { id: 'trips', icon: Clock, label: 'Timeline' },
                          { id: 'analytics', icon: PollsBarIcon, label: 'Polls' }
                        ].map((tab) => {
                          const IconComp = tab.icon;
                          const isActive = squadDetailTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setSquadDetailTab(tab.id)}
                              aria-label={tab.label}
                              className={`p-1.5 transition-colors ${
                                isActive
                                  ? 'text-[#F27D24]'
                                  : 'text-[#3B3C42] hover:text-[#F27D24]'
                              }`}
                            >
                              <IconComp className="w-5 h-5 stroke-[2]" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })()}

            {/* ============================================================
                SCREEN 6: USER PROFILE SCREEN ("Rajesh Kumar")
            ============================================================ */}
            {screen === 'profile' &&
              (() => {
                const activeProfile = selectedBuddyProfile
                  ? {
                      ...profileData,
                      name: selectedBuddyProfile.name,
                      handle: selectedBuddyProfile.handle,
                      ageGender: selectedBuddyProfile.ageGender || '28 Male (He/Him)',
                      bio: selectedBuddyProfile.bio || profileData.bio,
                      avatarUrl: selectedBuddyProfile.avatar
                    }
                  : profileData;

                const filteredGrid =
                  selectedCityFilter === 'All'
                    ? profileGridPhotos
                    : profileGridPhotos.filter((p) => p.city === selectedCityFilter);

                return (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                    <div className="flex-1 overflow-y-auto pb-8 scrollbar-none">
                      {/* Top Cover Banner */}
                      <div className="relative h-44 w-full">
                        <img
                          src={activeProfile.coverUrl}
                          alt="Profile Cover"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30" />

                        <button
                          onClick={() => {
                            setSelectedBuddyProfile(null);
                            setScreen('home');
                          }}
                          aria-label="Back to Home"
                          className="absolute top-11 left-3.5 w-8 h-8 rounded-full bg-black/35 text-white flex items-center justify-center backdrop-blur-sm"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>

                        <button
                          onClick={() =>
                            setProfileViewMode(
                              profileViewMode === 'own' ? 'visitor' : 'own'
                            )
                          }
                          className="absolute top-11 right-3.5 px-2.5 py-1 rounded-full bg-black/55 text-white text-[10px] font-semibold backdrop-blur-sm border border-white/25"
                        >
                          {profileViewMode === 'own' ? 'Own View' : 'Traveler View'}
                        </button>
                      </div>

                      {/* Overlapping Avatar + Identity */}
                      <div className="px-4 -mt-10 relative z-10">
                        <div className="flex items-end gap-3.5">
                          <img
                            src={activeProfile.avatarUrl}
                            alt={activeProfile.name}
                            className="w-[88px] h-[88px] rounded-full object-cover border-[3px] border-white shadow-md shrink-0"
                          />
                          <div className="pb-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <h1 className="text-[19px] font-extrabold text-[#141318] truncate">
                                {activeProfile.name}
                              </h1>
                              <CheckCircle2 className="w-4 h-4 fill-emerald-500 text-white shrink-0" />
                            </div>
                            <p className="text-[12px] text-[#6E717A]">
                              {activeProfile.handle}
                            </p>
                          </div>
                        </div>

                        <div className="mt-2.5 text-[11.5px] text-[#3B3C42] space-y-0.5">
                          <p className="font-semibold text-[#555761]">
                            {activeProfile.ageGender}
                          </p>
                          <p className="whitespace-pre-line leading-snug">
                            {activeProfile.bio}
                          </p>
                        </div>

                        {/* 4-Column Stats Row */}
                        <div className="grid grid-cols-4 text-center py-4">
                          <div>
                            <div className="text-[16px] font-extrabold text-[#141318]">
                              {activeProfile.badgesCount}
                            </div>
                            <div className="text-[11px] text-[#6E717A]">Badges</div>
                          </div>
                          <div>
                            <div className="text-[16px] font-extrabold text-[#141318]">
                              {activeProfile.tripsCount}
                            </div>
                            <div className="text-[11px] text-[#6E717A]">Trips</div>
                          </div>
                          <div>
                            <div className="text-[16px] font-extrabold text-[#141318]">
                              {activeProfile.squadsCount}
                            </div>
                            <div className="text-[11px] text-[#6E717A]">Squads</div>
                          </div>
                          <div>
                            <div className="text-[16px] font-extrabold text-[#141318]">
                              {activeProfile.followersCount}
                            </div>
                            <div className="text-[11px] text-[#6E717A]">Followers</div>
                          </div>
                        </div>

                        {/* Action Buttons Row */}
                        {profileViewMode === 'own' ? (
                          <div className="grid grid-cols-2 gap-2.5 mb-3">
                            <button
                              onClick={() => showToast('Profile link copied!')}
                              className="py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[12px] font-medium text-[#7A7C85]"
                            >
                              Share Profile
                            </button>
                            <button
                              onClick={() => {
                                setEditFieldKey(null);
                                setScreen('editProfile');
                              }}
                              className="py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[12px] font-medium text-[#7A7C85]"
                            >
                              Edit Profile
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 mb-3">
                            <button
                              onClick={() => setScreen('chatThread')}
                              className="flex-1 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[12px] font-medium text-[#7A7C85]"
                            >
                              Message
                            </button>
                            <button
                              onClick={() => setIsFollowingProfile(!isFollowingProfile)}
                              className="flex-1 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[12px] font-medium text-[#7A7C85] flex items-center justify-center gap-1"
                            >
                              <span>{isFollowingProfile ? 'Following' : 'Follow'}</span>
                              <ChevronDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => showToast('Profile link copied!')}
                              aria-label="Share profile"
                              className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[#7A7C85]"
                            >
                              <Share2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* 4-Icon Sub-Tab Bar */}
                      <div className="grid grid-cols-4 border-t border-b border-gray-200 py-2.5">
                        {[
                          { id: 'overview', icon: ProfileSquareIcon, label: 'Overview' },
                          { id: 'grid', icon: Grid, label: 'Photo Grid' },
                          { id: 'featured', icon: Star, label: 'Featured' },
                          { id: 'bucket', icon: ShoppingBag, label: 'Bucket List' }
                        ].map((st) => {
                          const IconComp = st.icon;
                          const active = profileSubTab === st.id;
                          return (
                            <button
                              key={st.id}
                              onClick={() => setProfileSubTab(st.id)}
                              aria-label={st.label}
                              className="flex items-center justify-center"
                            >
                              <div
                                className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors ${
                                  active
                                    ? 'bg-[#F27D24] text-white'
                                    : 'bg-gray-400 text-white'
                                }`}
                              >
                                <IconComp className="w-4 h-4" />
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* SUB-TAB 1: OVERVIEW (Badges + Discover Trips + Squads) */}
                      {profileSubTab === 'overview' && (
                        <div className="p-4 space-y-5">
                          <section className="pb-4 border-b border-gray-100">
                            <h2 className="text-[15px] font-bold text-[#141318] mb-3">
                              Badges
                            </h2>
                            <div className="flex items-center justify-between gap-2">
                              <ProfileShieldBadges />
                              <div className="text-left">
                                <div className="text-[12px] font-semibold text-[#141318]">
                                  41 Challenges Completed
                                </div>
                                <button
                                  onClick={() => setShowBadgesModal(true)}
                                  className="text-[10.5px] text-[#6E717A] hover:underline"
                                >
                                  View More
                                </button>
                              </div>
                            </div>
                          </section>

                          <section>
                            <div className="flex items-center justify-between mb-2.5">
                              <h2 className="text-[15px] font-bold text-[#141318]">
                                Discover Trips
                              </h2>
                              <button
                                onClick={() => setActiveTab('trips')}
                                className="flex items-center gap-1 text-[10.5px] text-[#6E717A] hover:text-[#141318]"
                              >
                                <Pencil className="w-3 h-3" />
                                <span>Edit Trips</span>
                              </button>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              {[
                                {
                                  title: 'The Doon\nDiaries',
                                  meta: '2 Travelers - 3D/2N\n2015',
                                  img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80'
                                },
                                {
                                  title: 'Go\nGoa!',
                                  meta: '2 Travelers - 3D/2N\n2015',
                                  img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=500&q=80'
                                }
                              ].map((tr, i) => (
                                <div
                                  key={i}
                                  className="rounded-xl border border-gray-200/80 bg-white overflow-hidden shadow-2xs"
                                >
                                  <div className="relative h-36">
                                    <img
                                      src={tr.img}
                                      alt={tr.title}
                                      className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                    <div className="absolute bottom-2 left-2.5 text-white text-[13.5px] font-extrabold leading-tight whitespace-pre-line">
                                      {tr.title}
                                    </div>
                                  </div>
                                  <div className="p-2.5 text-[10px] text-[#555761] whitespace-pre-line leading-snug">
                                    {tr.meta}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </section>

                          <section>
                            <h2 className="text-[15px] font-bold text-[#141318] mb-2.5">
                              Squads
                            </h2>
                            <div className="grid grid-cols-2 gap-3">
                              {[
                                {
                                  id: 'weekend-warriors',
                                  name: 'Panaroid\nPolaroid',
                                  badge: 'New Trip Soon!',
                                  img: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=500&q=80'
                                },
                                {
                                  id: 'himalayan-nomads',
                                  name: 'Sunday\nSkaters',
                                  badge: null,
                                  img: 'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=500&q=80'
                                }
                              ].map((sq, i) => (
                                <div
                                  key={i}
                                  onClick={() => {
                                    setActiveSquadProfileId(sq.id);
                                    setSquadDetailTab('overview');
                                    setScreen('squadProfile');
                                  }}
                                  className="relative h-44 rounded-2xl overflow-hidden shadow-xs cursor-pointer"
                                >
                                  <img
                                    src={sq.img}
                                    alt={sq.name}
                                    className="w-full h-full object-cover"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                                  {sq.badge && (
                                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#F27D24] text-white text-[9px] font-bold">
                                      {sq.badge}
                                    </span>
                                  )}
                                  <div className="absolute inset-x-2.5 bottom-2.5 text-white">
                                    <div className="text-[12.5px] font-extrabold leading-tight whitespace-pre-line mb-1.5">
                                      {sq.name}
                                    </div>
                                    <div className="flex items-center gap-1 text-[8.5px]">
                                      <span className="px-2 py-0.5 rounded-full border border-white/55">
                                        Adventure
                                      </span>
                                      <span className="px-2 py-0.5 rounded-full border border-white/55">
                                        + 3 More
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </section>
                        </div>
                      )}

                      {/* SUB-TAB 2: PHOTO GRID & CITY HIGHLIGHTS */}
                      {profileSubTab === 'grid' && (
                        <div>
                          <div className="grid grid-cols-4 gap-2 px-4 py-3.5 text-center">
                            {cityHighlights.map((ch) => {
                              const active = selectedCityFilter === ch.city;
                              return (
                                <button
                                  key={ch.city}
                                  onClick={() =>
                                    setSelectedCityFilter(active ? 'All' : ch.city)
                                  }
                                  className="flex flex-col items-center gap-1.5"
                                >
                                  <div
                                    className={`p-0.5 rounded-full ${
                                      active ? 'ring-2 ring-[#F27D24]' : ''
                                    }`}
                                  >
                                    <img
                                      src={ch.thumb}
                                      alt={ch.city}
                                      className="w-14 h-14 rounded-full object-cover"
                                    />
                                  </div>
                                  <span className="text-[10.5px] font-medium text-[#141318]">
                                    {ch.city}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          <div className="grid grid-cols-3 gap-0.5">
                            {filteredGrid.map((photo) => (
                              <div
                                key={photo.id}
                                onClick={() => setLightboxPhoto(photo)}
                                className="aspect-square bg-gray-100 cursor-pointer overflow-hidden"
                              >
                                <img
                                  src={photo.url}
                                  alt={photo.caption}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* SUB-TAB 3: FEATURED POST ("Dehradun") */}
                      {profileSubTab === 'featured' && (
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2.5">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={activeProfile.avatarUrl}
                                alt={activeProfile.name}
                                className="w-10 h-10 rounded-full object-cover ring-2 ring-[#F59E0B]"
                              />
                              <div>
                                <h4 className="text-[13px] font-bold text-[#141318]">
                                  {activeProfile.name}
                                </h4>
                                <p className="text-[10.5px] text-[#6E717A]">
                                  {activeProfile.handle}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center justify-end gap-1 text-[10.5px] font-semibold">
                                <span>Chennai</span>
                                <MapPin className="w-3 h-3 text-[#6E717A]" />
                              </div>
                              <span className="text-[9.5px] text-gray-400">
                                Sept 14, 03:44PM
                              </span>
                            </div>
                          </div>

                          <h3 className="text-[16px] font-extrabold text-[#141318] mb-1">
                            Dehradun
                          </h3>
                          <p className="text-[12px] text-[#3B3C42] mb-3">
                            This has become my new favorite place in the world. Amazing
                            mountain views
                          </p>

                          <div
                            onClick={() =>
                              setLightboxPhoto({
                                city: 'Dehradun',
                                caption: 'Long-eared owl spotted near Mussoorie ridge',
                                url: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=800&q=80'
                              })
                            }
                            className="relative rounded-2xl overflow-hidden cursor-pointer"
                          >
                            <img
                              src="https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=800&q=80"
                              alt="Dehradun Wildlife"
                              className="w-full h-80 object-cover"
                            />
                            <button
                              aria-label="Expand image"
                              className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#141318] flex items-center justify-center shadow"
                            >
                              <Maximize2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* SUB-TAB 4: INTERACTIVE BUCKET LIST */}
                      {profileSubTab === 'bucket' && (
                        <div className="bg-[#F6F6F8] min-h-[360px] p-4 space-y-2.5">
                          <h2 className="text-[15px] font-bold text-[#141318] mb-2">
                            Bucket list
                          </h2>

                          {bucketList.map((item) => (
                            <button
                              key={item.id}
                              onClick={() =>
                                setBucketList((prev) =>
                                  prev.map((b) =>
                                    b.id === item.id ? { ...b, done: !b.done } : b
                                  )
                                )
                              }
                              className="w-full bg-white rounded-xl px-4 py-3.5 border border-gray-200/80 shadow-2xs flex items-center gap-3 text-left"
                            >
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                                  item.done
                                    ? 'bg-[#EA5B0C] text-white'
                                    : 'border border-gray-300 bg-white'
                                }`}
                              >
                                {item.done && <Check className="w-3 h-3 stroke-[3]" />}
                              </span>
                              <span className="text-[13px] font-medium text-[#141318]">
                                {item.text}
                              </span>
                            </button>
                          ))}

                          {isAddingBucket ? (
                            <div className="bg-white rounded-xl p-2.5 border border-[#F58220] flex items-center gap-2">
                              <input
                                type="text"
                                autoFocus
                                value={newBucketText}
                                onChange={(e) => setNewBucketText(e.target.value)}
                                placeholder="Add dream adventure..."
                                className="flex-1 text-xs px-2 py-1 focus:outline-none"
                              />
                              <button
                                onClick={() => {
                                  if (!newBucketText.trim()) return;
                                  setBucketList((prev) => [
                                    ...prev,
                                    {
                                      id: `bl-${Date.now()}`,
                                      text: newBucketText.trim(),
                                      done: false
                                    }
                                  ]);
                                  setNewBucketText('');
                                  setIsAddingBucket(false);
                                }}
                                className="px-3 py-1 rounded-lg bg-[#F58220] text-white text-xs font-bold"
                              >
                                Add
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setIsAddingBucket(true)}
                              aria-label="Add bucket list goal"
                              className="w-full bg-white hover:bg-gray-50 rounded-xl py-3.5 border border-gray-200/80 shadow-2xs flex items-center justify-center text-[#555761]"
                            >
                              <Plus className="w-5 h-5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Badges & Eco-Conduct Score Modal */}
                    {showBadgesModal && (
                      <div
                        onClick={() => setShowBadgesModal(false)}
                        className="absolute inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end"
                      >
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="w-full bg-white rounded-t-3xl p-5 space-y-4"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-extrabold uppercase">
                                IDENTITY &amp; TIERS
                              </span>
                              <h3 className="text-base font-extrabold text-[#141318] mt-1">
                                Eco-Conduct Score: {profileData.ecoScore}/100
                              </h3>
                            </div>
                            <button
                              onClick={() => setShowBadgesModal(false)}
                              className="p-1.5 rounded-full bg-gray-100"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <ProfileShieldBadges />
                          <p className="text-xs text-[#555761] leading-relaxed">
                            <strong>Green Traveller Tier</strong> unlocked — priority squad
                            matching and exclusive access to verified eco-stays across
                            India.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Fullscreen Photo Lightbox */}
                    {lightboxPhoto && (
                      <div
                        onClick={() => setLightboxPhoto(null)}
                        className="absolute inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 pt-12"
                      >
                        <div className="flex items-center justify-between text-white">
                          <span className="text-xs font-bold">{lightboxPhoto.city}</span>
                          <button
                            onClick={() => setLightboxPhoto(null)}
                            className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <img
                          src={lightboxPhoto.url}
                          alt={lightboxPhoto.caption}
                          className="w-full max-h-[65%] object-contain rounded-xl"
                        />
                        <p className="text-white/90 text-xs text-center pb-4">
                          {lightboxPhoto.caption}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}

            {/* ============================================================
                SCREEN 6B: EDIT PROFILE ("Your Information" + Pacing + Settings)
            ============================================================ */}
            {screen === 'editProfile' && (
              <div
                className={`relative flex-1 flex flex-col overflow-hidden -mt-10 transition-colors ${
                  appThemeMode === 'Dark'
                    ? 'bg-[#141318] text-white'
                    : 'bg-white text-[#141318]'
                }`}
              >
                <div className="flex-1 overflow-y-auto pb-8 scrollbar-none">
                  <div className="relative h-32 w-full">
                    <img
                      src={profileData.coverUrl}
                      alt="Cover"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/25" />

                    <button
                      onClick={() => setScreen('profile')}
                      aria-label="Back to Profile"
                      className="absolute top-11 left-3.5 w-8 h-8 rounded-full bg-[#4B4D54]/85 text-white flex items-center justify-center backdrop-blur-sm shadow"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => showToast('Cover photo updated!')}
                      aria-label="Edit cover photo"
                      className="absolute top-11 right-3.5 w-8 h-8 rounded-full bg-[#4B4D54]/90 text-white flex items-center justify-center shadow"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="px-4 -mt-12 relative z-10">
                    <div className="relative w-[96px] h-[96px]">
                      <img
                        src={profileData.avatarUrl}
                        alt={profileData.name}
                        className="w-[96px] h-[96px] rounded-full object-cover border-[3px] border-white shadow-md"
                      />
                      <button
                        onClick={() => showToast('Profile photo updated!')}
                        aria-label="Edit avatar"
                        className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#4B4D54] text-white flex items-center justify-center shadow border border-white/40"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h1 className="text-[18px] font-extrabold mt-3 pb-2.5 border-b border-gray-200">
                      Your Information
                    </h1>
                  </div>

                  <div className="px-4 pt-3 space-y-3.5">
                    {/* Full Name */}
                    <div>
                      <div className="text-[11px] text-[#8E9099]">Full Name</div>
                      {editFieldKey === 'fullName' ? (
                        <div className="flex items-center gap-2 mt-1">
                          <input
                            type="text"
                            autoFocus
                            value={editFieldDraft}
                            onChange={(e) => setEditFieldDraft(e.target.value)}
                            className="flex-1 px-2.5 py-1 rounded-lg border border-[#F58220] text-[13px] text-[#141318] focus:outline-none"
                          />
                          <button
                            onClick={() => {
                              const val = editFieldDraft.trim() || 'Not Added';
                              setProfileData((p) => ({
                                ...p,
                                editFullName: val,
                                name: val !== 'Not Added' ? val : p.name
                              }));
                              setEditFieldKey(null);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#F58220] text-white text-[11px] font-bold"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between mt-0.5">
                          <span className="text-[13.5px] font-medium">
                            {profileData.editFullName}
                          </span>
                          <button
                            onClick={() => {
                              setEditFieldKey('fullName');
                              setEditFieldDraft(
                                profileData.editFullName === 'Not Added'
                                  ? ''
                                  : profileData.editFullName
                              );
                            }}
                            className="flex items-center gap-1 text-[10.5px] text-[#8E9099] hover:text-[#F58220]"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Username */}
                    <div>
                      <div className="text-[11px] text-[#8E9099]">Username</div>
                      {editFieldKey === 'username' ? (
                        <div className="flex items-center gap-2 mt-1">
                          <input
                            type="text"
                            autoFocus
                            value={editFieldDraft}
                            onChange={(e) => setEditFieldDraft(e.target.value)}
                            className="flex-1 px-2.5 py-1 rounded-lg border border-[#F58220] text-[13px] text-[#141318] focus:outline-none"
                          />
                          <button
                            onClick={() => {
                              if (editFieldDraft.trim()) {
                                setProfileData((p) => ({
                                  ...p,
                                  editUsername: editFieldDraft.trim(),
                                  handle: `@${editFieldDraft.trim().replace(/^@/, '')}`
                                }));
                              }
                              setEditFieldKey(null);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#F58220] text-white text-[11px] font-bold"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between mt-0.5">
                          <span className="text-[13.5px] font-medium">
                            {profileData.editUsername}
                          </span>
                          <button
                            onClick={() => {
                              setEditFieldKey('username');
                              setEditFieldDraft(profileData.editUsername);
                            }}
                            className="flex items-center gap-1 text-[10.5px] text-[#8E9099] hover:text-[#F58220]"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Gender & Pronouns */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-[11px] text-[#8E9099]">Gender</div>
                        <div className="flex items-center justify-between mt-0.5 pr-2">
                          <span className="text-[13.5px] font-medium">
                            {profileData.gender}
                          </span>
                          <button
                            onClick={() => {
                              const next =
                                profileData.gender === 'Male'
                                  ? 'Female'
                                  : profileData.gender === 'Female'
                                  ? 'Non-Binary'
                                  : 'Male';
                              setProfileData((p) => ({ ...p, gender: next }));
                            }}
                            className="flex items-center gap-1 text-[10.5px] text-[#8E9099] hover:text-[#F58220]"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] text-[#8E9099]">Pronouns</div>
                        <div className="flex items-center justify-between mt-0.5">
                          <span className="text-[13.5px] font-medium">
                            {profileData.pronouns}
                          </span>
                          <button
                            onClick={() => {
                              const next =
                                profileData.pronouns === 'He/Him'
                                  ? 'She/Her'
                                  : profileData.pronouns === 'She/Her'
                                  ? 'They/Them'
                                  : 'He/Him';
                              setProfileData((p) => ({ ...p, pronouns: next }));
                            }}
                            className="flex items-center gap-1 text-[10.5px] text-[#8E9099] hover:text-[#F58220]"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Bio */}
                    <div className="pb-3.5 border-b border-gray-200">
                      <div className="text-[11px] text-[#8E9099]">Bio</div>
                      {editFieldKey === 'bio' ? (
                        <div className="mt-1 space-y-1.5">
                          <textarea
                            rows={2}
                            autoFocus
                            value={editFieldDraft}
                            onChange={(e) => setEditFieldDraft(e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-[#F58220] text-[12px] text-[#141318] focus:outline-none"
                          />
                          <button
                            onClick={() => {
                              if (editFieldDraft.trim()) {
                                setProfileData((p) => ({
                                  ...p,
                                  editBio: editFieldDraft.trim(),
                                  bio: editFieldDraft.trim()
                                }));
                              }
                              setEditFieldKey(null);
                            }}
                            className="px-3 py-1 rounded-lg bg-[#F58220] text-white text-[11px] font-bold"
                          >
                            Save Bio
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-end justify-between gap-2 mt-0.5">
                          <p className="text-[12.5px] leading-snug">
                            {profileData.editBio}
                          </p>
                          <button
                            onClick={() => {
                              setEditFieldKey('bio');
                              setEditFieldDraft(profileData.editBio);
                            }}
                            className="flex items-center gap-1 text-[10.5px] text-[#8E9099] hover:text-[#F58220] shrink-0"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Pacing preference */}
                    <div>
                      <div className="text-[11.5px] text-[#8E9099] mb-2">
                        Pacing preference
                      </div>
                      <div className="grid grid-cols-3 bg-[#F4F4F6] p-1 rounded-full">
                        {['Slow', 'Balanced', 'Fast'].map((pace) => {
                          const active = profileData.pacing === pace;
                          return (
                            <button
                              key={pace}
                              type="button"
                              onClick={() =>
                                setProfileData((p) => ({ ...p, pacing: pace }))
                              }
                              className={`py-1.5 rounded-full text-[12px] font-medium transition-all ${
                                active
                                  ? 'bg-white text-[#141318] font-semibold shadow-sm'
                                  : 'text-[#555761] hover:text-[#141318]'
                              }`}
                            >
                              {pace}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Interests */}
                    <div className="pb-4 border-b border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11.5px] text-[#8E9099]">Interests</span>
                        <button
                          onClick={() =>
                            setEditFieldKey(
                              editFieldKey === 'interests' ? null : 'interests'
                            )
                          }
                          className="flex items-center gap-1 text-[10.5px] text-[#8E9099] hover:text-[#F58220]"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {profileData.interests.map((tag) => (
                          <span
                            key={tag}
                            onClick={() => {
                              if (editFieldKey === 'interests') {
                                setProfileData((p) => ({
                                  ...p,
                                  interests: p.interests.filter((t) => t !== tag)
                                }));
                              }
                            }}
                            className={`px-4 py-1 rounded-full border border-gray-200 text-[12px] font-medium ${
                              appThemeMode === 'Dark'
                                ? 'bg-[#1F1E26] text-white border-gray-700'
                                : 'bg-white text-[#141318]'
                            }`}
                          >
                            {tag} {editFieldKey === 'interests' ? '×' : ''}
                          </span>
                        ))}
                      </div>

                      {editFieldKey === 'interests' && (
                        <div className="flex items-center gap-2 mt-2.5">
                          <input
                            type="text"
                            value={newInterestDraft}
                            onChange={(e) => setNewInterestDraft(e.target.value)}
                            placeholder="Add interest (e.g. Wildlife)"
                            className="flex-1 px-3 py-1.5 rounded-full border border-gray-200 text-[11.5px] text-[#141318] focus:outline-none focus:border-[#F58220]"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!newInterestDraft.trim()) return;
                              setProfileData((p) => ({
                                ...p,
                                interests: [...p.interests, newInterestDraft.trim()]
                              }));
                              setNewInterestDraft('');
                            }}
                            className="px-3 py-1.5 rounded-full bg-[#F58220] text-white text-[11px] font-bold"
                          >
                            Add
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Settings Button */}
                    <button
                      type="button"
                      onClick={() => setScreen('profileSettings')}
                      className={`w-full py-2.5 rounded-lg border text-[13px] font-medium transition-colors ${
                        appThemeMode === 'Dark'
                          ? 'border-gray-700 bg-[#1F1E26] text-gray-300 hover:bg-gray-800'
                          : 'border-gray-200 bg-white text-[#8E9099] hover:bg-gray-50'
                      }`}
                    >
                      Settings
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 6C: SETTINGS (Credits 1500k, App Theme Light/Dark, Logout, Account Settings)
            ============================================================ */}
            {screen === 'profileSettings' && (
              <div
                className={`relative flex-1 flex flex-col overflow-hidden -mt-10 transition-colors ${
                  appThemeMode === 'Dark'
                    ? 'bg-[#141318] text-white'
                    : 'bg-white text-[#141318]'
                }`}
              >
                <div className="flex-1 overflow-y-auto pb-8 scrollbar-none">
                  <div className="relative h-32 w-full">
                    <img
                      src={profileData.coverUrl}
                      alt="Cover"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/25" />

                    <button
                      onClick={() => setScreen('editProfile')}
                      aria-label="Back to Edit Profile"
                      className="absolute top-11 left-3.5 w-8 h-8 rounded-full bg-[#4B4D54]/85 text-white flex items-center justify-center backdrop-blur-sm shadow"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="px-4 -mt-12 relative z-10">
                    <div className="relative w-[96px] h-[96px]">
                      <img
                        src={profileData.avatarUrl}
                        alt={profileData.name}
                        className="w-[96px] h-[96px] rounded-full object-cover border-[3px] border-white shadow-md"
                      />
                    </div>

                    <h1 className="text-[18px] font-extrabold mt-3 pb-2.5 border-b border-gray-200">
                      Your Information
                    </h1>
                  </div>

                  <div className="px-4 pt-5 space-y-6">
                    <button
                      type="button"
                      onClick={() => setScreen('khojoCoins')}
                      className="w-full flex items-center justify-between text-left group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-[#141318] text-white text-[11px] font-black flex items-center justify-center">
                          k
                        </span>
                        <span className="text-[14px] font-bold group-hover:text-[#F58220] transition-colors">
                          Credits
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <span className="text-[13.5px] font-medium text-[#6E717A]">
                          {settingsCredits}
                        </span>
                        <span className="w-4 h-4 rounded-full bg-[#F58220] text-white text-[9.5px] font-black flex items-center justify-center">
                          k
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[13.5px] text-[#555761]">App Theme</span>
                      <div className="grid grid-cols-2 bg-[#F4F4F6] p-1 rounded-full w-48">
                        {['Light', 'Dark'].map((mode) => {
                          const active = appThemeMode === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => {
                                setAppThemeMode(mode);
                                showToast(`App Theme: ${mode} Mode`);
                              }}
                              className={`py-1.5 rounded-full text-[12px] font-medium transition-all ${
                                active
                                  ? 'bg-white text-[#141318] font-semibold shadow-sm'
                                  : 'text-[#555761] hover:text-[#141318]'
                              }`}
                            >
                              {mode}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setScreen('welcome');
                          showToast('Logged out of Khojo');
                        }}
                        className={`py-2.5 rounded-lg border text-[12.5px] font-medium transition-colors ${
                          appThemeMode === 'Dark'
                            ? 'border-gray-700 bg-[#1F1E26] text-gray-300 hover:bg-gray-800'
                            : 'border-gray-200 bg-white text-[#8E9099] hover:bg-gray-50'
                        }`}
                      >
                        Logout
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditFieldKey(null);
                          setScreen('accountSettings');
                        }}
                        className={`py-2.5 rounded-lg border text-[12.5px] font-medium transition-colors ${
                          appThemeMode === 'Dark'
                            ? 'border-gray-700 bg-[#1F1E26] text-gray-300 hover:bg-gray-800'
                            : 'border-gray-200 bg-white text-[#8E9099] hover:bg-gray-50'
                        }`}
                      >
                        Account Settings
                      </button>
                    </div>

                    <p className="text-center text-[10.5px] text-gray-400 pt-1">
                      Click here to see{' '}
                      <span className="underline cursor-pointer">
                        Terms &amp; Conditions
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 6D: ACCOUNT SETTINGS + CHANGE PASSWORD & DELETE ACCOUNT MODALS
            ============================================================ */}
            {screen === 'accountSettings' && (
              <div
                className={`relative flex-1 flex flex-col overflow-hidden -mt-10 transition-colors ${
                  appThemeMode === 'Dark'
                    ? 'bg-[#141318] text-white'
                    : 'bg-white text-[#141318]'
                }`}
              >
                <div className="flex-1 overflow-y-auto pb-8 scrollbar-none">
                  <div className="relative h-32 w-full">
                    <img
                      src={profileData.coverUrl}
                      alt="Cover"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/25" />

                    <button
                      onClick={() => setScreen('profileSettings')}
                      aria-label="Back to Settings"
                      className="absolute top-11 left-3.5 w-8 h-8 rounded-full bg-[#4B4D54]/85 text-white flex items-center justify-center backdrop-blur-sm shadow"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="px-4 -mt-12 relative z-10">
                    <div className="relative w-[96px] h-[96px]">
                      <img
                        src={profileData.avatarUrl}
                        alt={profileData.name}
                        className="w-[96px] h-[96px] rounded-full object-cover border-[3px] border-white shadow-md"
                      />
                    </div>

                    <h1 className="text-[18px] font-extrabold mt-3 pb-2.5 border-b border-gray-200">
                      Your Information
                    </h1>
                  </div>

                  <div className="px-4 pt-4 space-y-4">
                    <div>
                      <div className="text-[11px] text-[#8E9099]">Email</div>
                      {editFieldKey === 'email' ? (
                        <div className="flex items-center gap-2 mt-1">
                          <input
                            type="email"
                            autoFocus
                            value={editFieldDraft}
                            onChange={(e) => setEditFieldDraft(e.target.value)}
                            className="flex-1 px-2.5 py-1 rounded-lg border border-[#F58220] text-[13px] text-[#141318] focus:outline-none"
                          />
                          <button
                            onClick={() => {
                              if (editFieldDraft.trim()) {
                                setProfileData((p) => ({
                                  ...p,
                                  email: editFieldDraft.trim(),
                                  emailVerified: false
                                }));
                              }
                              setEditFieldKey(null);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#F58220] text-white text-[11px] font-bold"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between mt-0.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-[13.5px] font-medium truncate">
                              {profileData.email}
                            </span>
                            {profileData.emailVerified ? (
                              <span className="flex items-center gap-1 text-[10.5px] text-emerald-600 font-semibold shrink-0">
                                Verified
                                <CheckCircle2 className="w-3.5 h-3.5 fill-emerald-500 text-white" />
                              </span>
                            ) : (
                              <button
                                onClick={() => {
                                  setProfileData((p) => ({ ...p, emailVerified: true }));
                                  showToast('Verification email sent & confirmed!');
                                }}
                                className="text-[10.5px] text-[#8E9099] underline hover:text-[#F58220] shrink-0"
                              >
                                Verify Now
                              </button>
                            )}
                          </div>

                          <button
                            onClick={() => {
                              setEditFieldKey('email');
                              setEditFieldDraft(profileData.email);
                            }}
                            className="flex items-center gap-1 text-[10.5px] text-[#8E9099] hover:text-[#F58220] shrink-0"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="pb-3.5 border-b border-gray-200">
                      <div className="text-[11px] text-[#8E9099]">Phone</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[13.5px] font-medium">
                          {profileData.phone}
                        </span>
                        <span className="flex items-center gap-1 text-[10.5px] text-[#8E9099]">
                          Verified
                          <CheckCircle2 className="w-3.5 h-3.5 fill-emerald-500 text-white" />
                        </span>
                      </div>
                    </div>

                    <div className="pb-3.5 border-b border-gray-200">
                      <div className="text-[11px] text-[#8E9099]">Location</div>
                      {editFieldKey === 'location' ? (
                        <div className="flex items-center gap-2 mt-1">
                          <input
                            type="text"
                            autoFocus
                            value={editFieldDraft}
                            onChange={(e) => setEditFieldDraft(e.target.value)}
                            className="flex-1 px-2.5 py-1 rounded-lg border border-[#F58220] text-[13px] text-[#141318] focus:outline-none"
                          />
                          <button
                            onClick={() => {
                              if (editFieldDraft.trim()) {
                                setProfileData((p) => ({
                                  ...p,
                                  location: editFieldDraft.trim()
                                }));
                              }
                              setEditFieldKey(null);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#F58220] text-white text-[11px] font-bold"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between mt-0.5">
                          <span className="text-[13.5px] font-medium">
                            {profileData.location}
                          </span>
                          <button
                            onClick={() => {
                              setEditFieldKey('location');
                              setEditFieldDraft(profileData.location);
                            }}
                            className="flex items-center gap-1 text-[10.5px] text-[#8E9099] hover:text-[#F58220]"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setShowChangePasswordModal(true)}
                        className={`py-2.5 rounded-lg border text-[12.5px] font-medium transition-colors ${
                          appThemeMode === 'Dark'
                            ? 'border-gray-700 bg-[#1F1E26] text-gray-300 hover:bg-gray-800'
                            : 'border-gray-200 bg-white text-[#8E9099] hover:bg-gray-50'
                        }`}
                      >
                        Change Password
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowDeleteAccountModal(true)}
                        className={`py-2.5 rounded-lg border text-[12.5px] font-medium transition-colors ${
                          appThemeMode === 'Dark'
                            ? 'border-gray-700 bg-[#1F1E26] text-gray-300 hover:bg-gray-800'
                            : 'border-gray-200 bg-white text-[#8E9099] hover:bg-red-50 hover:text-red-600'
                        }`}
                      >
                        Delete Account
                      </button>
                    </div>

                    <p className="text-center text-[10.5px] text-gray-400 pt-1">
                      Click here to see{' '}
                      <span className="underline cursor-pointer">
                        Terms &amp; Conditions
                      </span>
                    </p>
                  </div>
                </div>

                {/* Modal: Change Password */}
                {showChangePasswordModal && (
                  <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center px-4">
                    <div className="w-full bg-white rounded-2xl px-5 pt-6 pb-6 shadow-2xl text-[#141318]">
                      <label className="block text-[14.5px] font-extrabold mb-1.5">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showCurrentPwd ? 'text' : 'password'}
                          value={currentPasswordInput}
                          onChange={(e) => setCurrentPasswordInput(e.target.value)}
                          className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-gray-200 text-[13px] focus:outline-none focus:border-[#F58220]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPwd(!showCurrentPwd)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                        >
                          {showCurrentPwd ? (
                            <Eye className="w-4 h-4" />
                          ) : (
                            <EyeOff className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <label className="block text-[14.5px] font-extrabold mt-4 mb-1.5">
                        New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showNewPwd ? 'text' : 'password'}
                          value={newPasswordInput}
                          onChange={(e) => setNewPasswordInput(e.target.value)}
                          className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-gray-200 text-[13px] focus:outline-none focus:border-[#F58220]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPwd(!showNewPwd)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                        >
                          {showNewPwd ? (
                            <Eye className="w-4 h-4" />
                          ) : (
                            <EyeOff className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setShowChangePasswordModal(false);
                          showToast('Password updated successfully!');
                        }}
                        style={{
                          background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                        }}
                        className="w-44 mx-auto block mt-6 py-2.5 rounded-xl text-white text-[13px] font-bold shadow-md"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}

                {/* Modal: Delete Account */}
                {showDeleteAccountModal && (
                  <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center px-4">
                    <div className="w-full bg-white rounded-2xl px-5 pt-6 pb-6 shadow-2xl text-[#141318]">
                      <h3 className="text-[17px] font-bold text-center leading-snug mb-4">
                        Are you sure you want to
                        <br />
                        <span className="text-[#EA5B0C]">Delete</span> your account?
                      </h3>

                      <label className="block text-[11px] font-medium text-[#555761] mb-1.5">
                        Enter your password to delete your account
                      </label>
                      <div className="relative">
                        <input
                          type={showDeletePwd ? 'text' : 'password'}
                          value={deleteAccountPwd}
                          onChange={(e) => setDeleteAccountPwd(e.target.value)}
                          className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-gray-200 text-[13px] focus:outline-none focus:border-[#EA5B0C]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowDeletePwd(!showDeletePwd)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                        >
                          {showDeletePwd ? (
                            <Eye className="w-4 h-4" />
                          ) : (
                            <EyeOff className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-center gap-1.5 mt-3 mb-5 text-[11px] font-medium text-[#555761]">
                        <AlertCircle className="w-4 h-4 fill-[#555761] text-white" />
                        <span>This action cannot be undone</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setShowDeleteAccountModal(false)}
                          style={{
                            background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                          }}
                          className="py-2.5 rounded-xl text-white text-[13px] font-bold shadow-sm"
                        >
                          Go Back
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowDeleteAccountModal(false);
                            setScreen('welcome');
                            showToast('Account permanently deleted');
                          }}
                          className="py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-red-50 text-[13px] font-medium text-[#8E9099] hover:text-red-600"
                        >
                          Delete Account
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================
                SCREEN 6E: KHOJO COINS / ADD CREDITS WALLET SCREEN
            ============================================================ */}
            {screen === 'khojoCoins' && (
              <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                <div
                  style={{
                    background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                  }}
                  className="relative pt-11 pb-4 px-4 text-white flex items-center justify-between overflow-hidden shrink-0"
                >
                  <button
                    onClick={() => setScreen('profileSettings')}
                    aria-label="Back to Settings"
                    className="relative z-10 p-1 -ml-1 text-white hover:opacity-80"
                  >
                    <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                  </button>
                  <h1 className="relative z-10 text-[16px] font-bold tracking-tight">
                    Khojo Coins
                  </h1>
                  <div className="w-6" />
                </div>

                <div className="bg-white px-4 py-3 flex items-center gap-2 border-b border-gray-100">
                  <Wallet className="w-5 h-5 text-[#4B4D54] fill-[#4B4D54]" />
                  <span className="text-[16px] font-medium text-[#6E717A]">
                    {walletCoinsBalance.toLocaleString()}
                  </span>
                  <span className="w-4 h-4 rounded-full bg-[#F58220] text-white text-[9.5px] font-black flex items-center justify-center">
                    k
                  </span>
                </div>

                <div className="flex-1 bg-white px-4 pt-5 pb-6 flex flex-col justify-between">
                  <div>
                    <h2 className="text-[15px] font-extrabold text-[#141318] mb-3.5">
                      Add Credits
                    </h2>

                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { coins: 500, price: '₹480', discount: null },
                        { coins: 1000, price: '₹900', discount: '10%\noff' },
                        { coins: 2000, price: '₹1750', discount: '15%\noff' },
                        { coins: 5000, price: '₹4000', discount: '20%\noff' }
                      ].map((pack) => {
                        const isSelected = selectedCoinPack === pack.coins;
                        return (
                          <button
                            key={pack.coins}
                            type="button"
                            onClick={() => setSelectedCoinPack(pack.coins)}
                            style={
                              isSelected
                                ? {
                                    background:
                                      'linear-gradient(135deg, #9C5A1E 0%, #EA7D24 55%, #C9762B 100%)'
                                  }
                                : undefined
                            }
                            className={`relative rounded-xl py-4 px-3 border text-center transition-all ${
                              isSelected
                                ? 'border-[#EA5B0C] text-white shadow-md scale-[1.01]'
                                : 'border-gray-200 bg-white text-[#EA5B0C] hover:border-[#F58220]'
                            }`}
                          >
                            {pack.discount && (
                              <span className="absolute -top-2 -right-1.5 w-8 h-8 rounded-full bg-[#22C55E] text-white text-[8.5px] font-extrabold leading-[1.05] flex items-center justify-center whitespace-pre-line shadow-sm">
                                {pack.discount}
                              </span>
                            )}
                            <div className="text-[22px] font-black tracking-tight">
                              {pack.coins}k
                            </div>
                            <div
                              className={`text-[13px] font-medium mt-0.5 ${
                                isSelected ? 'text-white/95' : 'text-[#6E717A]'
                              }`}
                            >
                              {pack.price}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setWalletCoinsBalance((b) => b + selectedCoinPack);
                      setSettingsCredits((c) => c + selectedCoinPack);
                      showToast(`Added ${selectedCoinPack.toLocaleString()} Khojo Coins!`);
                    }}
                    style={{
                      background: 'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                    }}
                    className="w-full py-3 rounded-xl text-white text-[14px] font-bold shadow-md"
                  >
                    Buy Now!
                  </button>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 7: NOTIFICATIONS SCREEN
            ============================================================ */}
            {screen === 'notifications' && (
              <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                <div
                  style={{
                    background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                  }}
                  className="relative pt-11 pb-4 px-4 text-white flex items-center gap-2 overflow-hidden shrink-0"
                >
                  <button
                    onClick={() => setScreen('home')}
                    aria-label="Back to Home"
                    className="relative z-10 p-1 -ml-1 text-white hover:opacity-80"
                  >
                    <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                  </button>
                  <h1 className="relative z-10 text-[19px] font-bold tracking-tight">
                    Notifications
                  </h1>
                </div>

                <div className="flex-1 overflow-y-auto px-4 pt-4 pb-8 space-y-5 scrollbar-none">
                  <section>
                    <h2 className="text-[14.5px] font-bold text-[#141318] mb-2.5">
                      Upcoming Trip
                    </h2>
                    <div
                      onClick={() => {
                        setActiveTab('trips');
                        setScreen('home');
                      }}
                      className="relative h-[160px] rounded-2xl overflow-hidden shadow-sm cursor-pointer group"
                    >
                      <img
                        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
                        alt="Manali Moments"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                      <div className="absolute bottom-3 left-3.5 text-white">
                        <h3 className="text-[17px] font-extrabold leading-tight">
                          Manali Moments
                        </h3>
                        <p className="text-[11px] text-white/90 mt-0.5">
                          2 Travelers - 3D/2N
                        </p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h2 className="text-[14.5px] font-bold text-[#141318] mb-1">Today</h2>
                    <div className="divide-y divide-gray-100">
                      <div
                        onClick={() => {
                          setProfileViewMode('visitor');
                          setScreen('profile');
                        }}
                        className="py-3 flex items-center justify-between gap-2.5 cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
                            alt="@AmitP"
                            className="w-11 h-11 rounded-full object-cover shrink-0"
                          />
                          <p className="text-[12.5px] text-[#6E717A] leading-snug">
                            <span className="font-semibold text-[#141318]">@AmitP</span>{' '}
                            started Following you
                          </p>
                        </div>
                        <span className="text-[10px] text-gray-400 shrink-0">
                          03:00PM
                        </span>
                      </div>

                      <div
                        onClick={() => {
                          setShowBadgesModal(true);
                          setScreen('profile');
                        }}
                        className="py-3 flex items-center justify-between gap-2.5 cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-full bg-[#6D28D9] text-white flex items-center justify-center shrink-0 shadow-xs">
                            <Trophy className="w-5 h-5 fill-white" />
                          </div>
                          <p className="text-[12.5px] text-[#6E717A] leading-snug">
                            You have unlocked a New Reward!{' '}
                            <span className="font-semibold text-[#141318]">
                              Tree Doctor
                            </span>
                          </p>
                        </div>
                        <span className="text-[10px] text-gray-400 shrink-0">
                          02:00PM
                        </span>
                      </div>

                      <div
                        onClick={() => {
                          setActiveTab('eco');
                          setScreen('home');
                        }}
                        className="py-3 flex items-center justify-between gap-2.5 cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-full border border-gray-200 bg-amber-50 flex items-center justify-center shrink-0 overflow-hidden">
                            <Compass className="w-5 h-5 text-[#3B126E]" />
                          </div>
                          <p className="text-[12.5px] text-[#6E717A] leading-snug">
                            New challenge available in your Squad -{' '}
                            <span className="font-semibold text-[#141318]">
                              The PeaceKeepers
                            </span>
                          </p>
                        </div>
                        <span className="text-[10px] text-gray-400 shrink-0">
                          11:00AM
                        </span>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h2 className="text-[14.5px] font-bold text-[#141318] mb-1">
                      Last 7 Days
                    </h2>
                    <div className="divide-y divide-gray-100">
                      <div className="py-3 flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
                            alt="@RohanNotFound"
                            className="w-11 h-11 rounded-full object-cover shrink-0"
                          />
                          <p className="text-[12.5px] text-[#6E717A] leading-snug">
                            <span className="font-semibold text-[#141318]">
                              @RohanNotFound
                            </span>{' '}
                            posted a new picture
                          </p>
                        </div>
                        <span className="text-[10px] text-gray-400 shrink-0">
                          07:00PM
                        </span>
                      </div>

                      <div className="py-3 flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-full bg-[#6D28D9] text-white flex items-center justify-center shrink-0">
                            <Heart className="w-5 h-5 fill-white" />
                          </div>
                          <p className="text-[12.5px] text-[#6E717A] leading-snug">
                            <span className="font-semibold text-[#141318]">300</span>{' '}
                            people have liked your post
                          </p>
                        </div>
                        <span className="text-[10px] text-gray-400 shrink-0">
                          09:00AM
                        </span>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            )}

            {/* ============================================================
                SCREEN 8: CHATS LIST, REQUESTS & CONTACT SELECTION
            ============================================================ */}
            {screen === 'chats' &&
              (() => {
                const filteredChats = chatThreads.filter((c) =>
                  c.name.toLowerCase().includes(chatSearchQuery.toLowerCase())
                );
                const isSelectionMode = selectedContactIds.length > 0;

                return (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                      }}
                      className="relative pt-11 pb-4 px-4 text-white overflow-hidden shrink-0"
                    >
                      {isSelectionMode ? (
                        <div className="relative z-10 flex items-center justify-between mb-3.5">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedContactIds([])}
                              aria-label="Clear contact selection"
                              className="p-1 -ml-1"
                            >
                              <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                            </button>
                            <span className="text-[15.5px] font-bold">
                              {selectedContactIds.length} Contact Selected
                            </span>
                          </div>
                          <div className="flex items-center gap-3.5">
                            <button
                              onClick={() => {
                                setChatThreads((prev) =>
                                  prev.map((c) =>
                                    selectedContactIds.includes(c.id)
                                      ? { ...c, pinned: !c.pinned }
                                      : c
                                  )
                                );
                                setSelectedContactIds([]);
                              }}
                              aria-label="Pin chat"
                            >
                              <Pin className="w-4 h-4 fill-white" />
                            </button>
                            <button
                              onClick={() => {
                                setChatThreads((prev) =>
                                  prev.map((c) =>
                                    selectedContactIds.includes(c.id)
                                      ? { ...c, muted: !c.muted }
                                      : c
                                  )
                                );
                                setSelectedContactIds([]);
                              }}
                              aria-label="Mute chat"
                            >
                              <BellOff className="w-4 h-4 fill-white" />
                            </button>
                            <button
                              onClick={() => {
                                setChatThreads((prev) =>
                                  prev.filter((c) => !selectedContactIds.includes(c.id))
                                );
                                setSelectedContactIds([]);
                              }}
                              aria-label="Delete chat"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="relative z-10 flex items-center gap-2 mb-3.5">
                          <button
                            onClick={() => {
                              if (chatsViewMode === 'requests') {
                                setChatsViewMode('messages');
                              } else {
                                setScreen('home');
                              }
                            }}
                            aria-label="Back"
                            className="p-1 -ml-1 text-white hover:opacity-80"
                          >
                            <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                          </button>
                          <h1 className="text-[19px] font-bold tracking-tight">Chats</h1>
                        </div>
                      )}

                      <div className="relative z-10 bg-white rounded-full px-3.5 py-2 flex items-center gap-2.5 shadow-sm">
                        <Search className="w-4 h-4 text-[#F27D24] stroke-[2.5]" />
                        <input
                          type="text"
                          value={chatSearchQuery}
                          onChange={(e) => setChatSearchQuery(e.target.value)}
                          placeholder="Find Person"
                          className="w-full bg-transparent text-[12.5px] text-[#141318] placeholder-gray-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 pt-3.5 pb-6 scrollbar-none">
                      {chatsViewMode === 'messages' ? (
                        <>
                          <div className="flex items-center justify-between mb-2">
                            <h2 className="text-[14.5px] font-bold text-[#141318]">
                              Messages
                            </h2>
                            <button
                              onClick={() => setChatsViewMode('requests')}
                              className="text-[11.5px] font-semibold text-[#555761] hover:text-[#F27D24]"
                            >
                              {chatRequests.length} Requests
                            </button>
                          </div>

                          <div className="divide-y divide-gray-100">
                            {filteredChats.map((chat) => {
                              const isSelected = selectedContactIds.includes(chat.id);
                              return (
                                <div
                                  key={chat.id}
                                  onClick={() => {
                                    if (isSelectionMode) {
                                      setSelectedContactIds((prev) =>
                                        prev.includes(chat.id)
                                          ? prev.filter((id) => id !== chat.id)
                                          : [...prev, chat.id]
                                      );
                                    } else {
                                      setActiveChatId(chat.id);
                                      setSelectedMessageIds([]);
                                      setScreen('chatThread');
                                    }
                                  }}
                                  onContextMenu={(e) => {
                                    e.preventDefault();
                                    setSelectedContactIds([chat.id]);
                                  }}
                                  className={`py-3 px-1.5 -mx-1.5 rounded-xl flex items-center justify-between gap-2.5 cursor-pointer transition-colors ${
                                    isSelected ? 'bg-gray-200/80' : 'hover:bg-gray-50'
                                  }`}
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    {chat.isSquadLogo ? (
                                      <SquadEmblemCircle type="warriors" />
                                    ) : (
                                      <div
                                        className={`rounded-full shrink-0 ${
                                          chat.ring
                                            ? 'p-[2px] border-[2px] border-[#F27D24]'
                                            : ''
                                        }`}
                                      >
                                        <img
                                          src={chat.avatar}
                                          alt={chat.name}
                                          className="w-11 h-11 rounded-full object-cover"
                                        />
                                      </div>
                                    )}

                                    <div className="min-w-0">
                                      <h3 className="text-[14px] font-bold text-[#141318] truncate">
                                        {chat.name}
                                      </h3>
                                      <div className="flex items-center gap-1 text-[11.5px] text-[#6E717A] truncate mt-0.5">
                                        {chat.tick === 'orangeDouble' && (
                                          <DoubleCheckIcon className="w-3.5 h-3.5 text-[#F27D24] shrink-0" />
                                        )}
                                        {chat.tick === 'graySingle' && (
                                          <Check className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                        )}
                                        {chat.tick === 'grayDouble' && (
                                          <DoubleCheckIcon className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                        )}
                                        {chat.msgType === 'photo' && (
                                          <ImageIcon className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                        )}
                                        {chat.msgType === 'photoBold' && (
                                          <ImageIcon className="w-3.5 h-3.5 text-[#141318] shrink-0" />
                                        )}
                                        {chat.msgType === 'plane' && (
                                          <Plane className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                        )}
                                        <span
                                          className={`truncate ${
                                            chat.unread || chat.msgType === 'photoBold'
                                              ? 'font-semibold text-[#141318]'
                                              : ''
                                          }`}
                                        >
                                          {chat.lastMsg}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex flex-col items-end gap-1 shrink-0">
                                    <span
                                      className={`text-[10px] font-medium ${
                                        chat.timeOrange
                                          ? 'text-[#F27D24]'
                                          : 'text-gray-400'
                                      }`}
                                    >
                                      {chat.time}
                                    </span>

                                    <div className="flex items-center gap-1">
                                      {chat.pinned && (
                                        <Pin className="w-3 h-3 text-gray-400 fill-gray-400 rotate-45" />
                                      )}
                                      {chat.muted && (
                                        <BellOff className="w-3 h-3 text-gray-400" />
                                      )}
                                      {chat.unread && (
                                        <span className="px-1.5 min-w-[18px] h-[18px] rounded-full bg-[#F27D24] text-white text-[9.5px] font-bold flex items-center justify-center">
                                          {chat.unread}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </>
                      ) : (
                        <>
                          <h2 className="text-[14.5px] font-bold text-[#141318] mb-2">
                            Requests
                          </h2>
                          <div className="divide-y divide-gray-100">
                            {chatRequests.map((req) => (
                              <div
                                key={req.id}
                                className="py-3 flex items-center justify-between gap-2.5"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <img
                                    src={req.avatar}
                                    alt={req.name}
                                    className="w-11 h-11 rounded-full object-cover shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <h3 className="text-[14px] font-bold text-[#141318] truncate">
                                      {req.name}
                                    </h3>
                                    <p
                                      className={`text-[11.5px] truncate mt-0.5 ${
                                        req.unreadText
                                          ? 'font-semibold text-[#141318]'
                                          : 'text-gray-400'
                                      }`}
                                    >
                                      {req.lastMsg}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    onClick={() => {
                                      setChatRequests((prev) =>
                                        prev.filter((r) => r.id !== req.id)
                                      );
                                      setChatsViewMode('messages');
                                      setScreen('chatThread');
                                    }}
                                    className="px-2.5 py-1 rounded-lg bg-[#F58220] text-white text-[10px] font-bold"
                                  >
                                    Accept
                                  </button>
                                  <span className="text-[10px] text-gray-400">
                                    {req.time}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })()}

            {/* ============================================================
                SCREEN 9: CHAT THREAD & MESSAGE SELECTION
            ============================================================ */}
            {screen === 'chatThread' &&
              (() => {
                const currentChat =
                  chatThreads.find((c) => c.id === activeChatId) || chatThreads[0];
                const isMsgSelectMode = selectedMessageIds.length > 0;

                const toggleSelectMessage = (id) => {
                  setSelectedMessageIds((prev) =>
                    prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                  );
                };

                return (
                  <div className="relative flex-1 flex flex-col bg-[#F5F5F7] overflow-hidden -mt-10">
                    {/* Top Purple Header */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                      }}
                      className="relative z-20 pt-11 pb-3.5 px-4 text-white flex items-center justify-between shadow-sm shrink-0"
                    >
                      {isMsgSelectMode ? (
                        <>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedMessageIds([])}
                              aria-label="Clear selection"
                              className="p-1 -ml-1"
                            >
                              <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                            </button>
                            <span className="text-[15px] font-semibold">
                              {selectedMessageIds.length} Message Selected
                            </span>
                          </div>

                          <div className="flex items-center gap-3.5">
                            <button
                              onClick={() => {
                                showToast('Saved to gallery');
                                setSelectedMessageIds([]);
                              }}
                              aria-label="Download"
                            >
                              <Download className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                showToast('Message copied');
                                setSelectedMessageIds([]);
                              }}
                              aria-label="Copy"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                const target = threadMessages.find(
                                  (m) => m.id === selectedMessageIds[0]
                                );
                                if (target) setReplyingToMessage(target);
                                setSelectedMessageIds([]);
                              }}
                              aria-label="Reply"
                            >
                              <Reply className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setShowDeleteMsgModal(true)}
                              aria-label="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                showToast('Forwarded to squad');
                                setSelectedMessageIds([]);
                              }}
                              aria-label="Forward"
                            >
                              <Forward className="w-4 h-4" />
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-2.5 min-w-0">
                            <button
                              onClick={() => setScreen('chats')}
                              aria-label="Back to Chats"
                              className="p-1 -ml-1"
                            >
                              <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                            </button>
                            <div
                              onClick={() => setScreen('chatInfo')}
                              className="flex items-center gap-2.5 cursor-pointer min-w-0"
                            >
                              <img
                                src={
                                  currentChat.avatar ||
                                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
                                }
                                alt={currentChat.name}
                                className="w-10 h-10 rounded-full object-cover border border-white/30 shrink-0"
                              />
                              <div className="min-w-0">
                                <h1 className="text-[15px] font-bold leading-tight truncate">
                                  {currentChat.name}
                                </h1>
                                <p className="text-[10.5px] text-white/80 truncate">
                                  {currentChat.handle}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="relative">
                            <button
                              onClick={() => setShowThreadMenu(!showThreadMenu)}
                              aria-label="Chat options"
                              className="p-1.5 rounded-full hover:bg-white/10"
                            >
                              <MoreVertical className="w-5 h-5" />
                            </button>

                            {showThreadMenu && (
                              <div
                                onClick={() => setShowThreadMenu(false)}
                                className="absolute right-0 top-9 w-44 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 text-[#141318] text-xs font-medium z-30"
                              >
                                <button
                                  onClick={() => setScreen('chatInfo')}
                                  className="w-full px-3.5 py-2 text-left hover:bg-gray-50"
                                >
                                  Contact Info &amp; Media
                                </button>
                                <button
                                  onClick={() => setSelectedMessageIds(['m4'])}
                                  className="w-full px-3.5 py-2 text-left hover:bg-gray-50"
                                >
                                  Select Messages
                                </button>
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Travel Doodle Wallpaper + Scrollable Messages */}
                    <div className="relative flex-1 overflow-y-auto px-3.5 py-3 space-y-2.5 scrollbar-none">
                      <TravelDoodleWallpaper />

                      {threadMessages.map((msg) => {
                        if (msg.type === 'date') {
                          return (
                            <div
                              key={msg.id}
                              className="relative z-10 flex justify-center my-2"
                            >
                              <span className="px-3.5 py-1 rounded-lg bg-white text-[11px] font-medium text-[#555761] shadow-2xs">
                                {msg.label}
                              </span>
                            </div>
                          );
                        }

                        const isMe = msg.sender === 'me';
                        const isSelected = selectedMessageIds.includes(msg.id);

                        return (
                          <div
                            key={msg.id}
                            onClick={() => toggleSelectMessage(msg.id)}
                            className={`relative z-10 -mx-3.5 px-3.5 py-0.5 flex ${
                              isMe ? 'justify-end' : 'justify-start'
                            } ${isSelected ? 'bg-black/15' : ''} cursor-pointer`}
                          >
                            {msg.type === 'image' ? (
                              <div className="relative w-52 h-36 rounded-2xl overflow-hidden shadow-sm">
                                <img
                                  src={msg.imageUrl}
                                  alt="Shared media"
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-black/75 to-transparent flex items-center justify-between text-[9.5px] text-white">
                                  <span>{msg.duration || ''}</span>
                                  <span>{msg.time}</span>
                                </div>
                              </div>
                            ) : msg.type === 'trip' ? (
                              <div className="relative w-64 h-36 rounded-2xl overflow-hidden shadow-sm">
                                <img
                                  src={msg.imageUrl}
                                  alt={msg.title}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-3 flex flex-col justify-end text-white">
                                  <div className="flex items-center gap-1 text-[9.5px] text-white/90">
                                    <MapPin className="w-3 h-3" />
                                    <span>{msg.location}</span>
                                  </div>
                                  <div className="text-[14.5px] font-extrabold leading-tight">
                                    {msg.title}
                                  </div>
                                  <div className="flex items-center gap-1 mt-1">
                                    {msg.tags.map((t) => (
                                      <span
                                        key={t}
                                        className="px-2 py-0.5 rounded-full border border-white/60 text-[8.5px]"
                                      >
                                        {t}
                                      </span>
                                    ))}
                                  </div>
                                  <div className="flex items-center justify-between text-[9.5px] text-white/85 mt-1">
                                    <span>{msg.duration}</span>
                                    <span className="flex items-center gap-0.5">
                                      {msg.time}
                                      <DoubleCheckIcon className="w-3 h-3" />
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div
                                className={`max-w-[78%] rounded-2xl px-3.5 py-2 shadow-2xs ${
                                  isMe
                                    ? 'bg-[#F28C28] text-white rounded-br-sm'
                                    : 'bg-white text-[#141318] rounded-bl-sm'
                                }`}
                              >
                                {msg.quote && (
                                  <div className="mb-1.5 rounded-lg bg-[#F3F4F6] border-l-[3px] border-[#F27D24] px-2.5 py-1.5 text-[10.5px] text-[#6E717A] leading-snug">
                                    {msg.quote}
                                  </div>
                                )}

                                <p className="text-[12.5px] leading-snug">
                                  {msg.senderLabel && isMsgSelectMode && (
                                    <span
                                      style={{ color: msg.senderColor }}
                                      className="font-bold mr-1"
                                    >
                                      {msg.senderLabel}:
                                    </span>
                                  )}
                                  {msg.readMore && !expandedLongMsg
                                    ? `${msg.text.slice(0, 195)}...`
                                    : msg.text}
                                </p>

                                <div
                                  className={`flex items-center justify-between gap-2 mt-1 text-[9.5px] ${
                                    isMe ? 'text-white/85' : 'text-gray-400'
                                  }`}
                                >
                                  {msg.readMore ? (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setExpandedLongMsg(!expandedLongMsg);
                                      }}
                                      className="font-semibold underline"
                                    >
                                      {expandedLongMsg ? 'Show Less' : 'Read More...'}
                                    </button>
                                  ) : (
                                    <span />
                                  )}
                                  <span className="flex items-center gap-0.5 ml-auto">
                                    {msg.time}
                                    {isMe && <DoubleCheckIcon className="w-3 h-3" />}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Message Composer Bar */}
                    <div className="relative z-20 bg-white border-t border-gray-200 px-3 py-2">
                      {replyingToMessage && (
                        <div className="mb-1.5 px-3 py-1.5 rounded-lg bg-gray-100 border-l-[3px] border-[#F27D24] flex items-center justify-between text-[11px] text-[#555761]">
                          <span className="truncate">
                            Replying to: {replyingToMessage.text || 'Media'}
                          </span>
                          <button onClick={() => setReplyingToMessage(null)}>
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!newMessageText.trim()) return;
                          setThreadMessages((prev) => [
                            ...prev,
                            {
                              id: `m-${Date.now()}`,
                              sender: 'me',
                              type: 'text',
                              quote: replyingToMessage
                                ? replyingToMessage.text || 'Shared photo'
                                : null,
                              text: newMessageText.trim(),
                              time: '03:01PM'
                            }
                          ]);
                          setNewMessageText('');
                          setReplyingToMessage(null);
                        }}
                        className="flex items-center gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setThreadMessages((prev) => [
                              ...prev,
                              {
                                id: `m-trip-${Date.now()}`,
                                sender: 'me',
                                type: 'trip',
                                location: 'Manali, Himachal Pradesh',
                                title: 'Manali Moments',
                                tags: ['Adventure', 'Nature'],
                                duration: '3D/2N',
                                imageUrl:
                                  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80',
                                time: '03:02PM'
                              }
                            ]);
                          }}
                          aria-label="Share trip card"
                          className="p-2 rounded-full bg-[#F6F6F8] text-[#555761] hover:text-[#F27D24]"
                        >
                          <Paperclip className="w-4 h-4" />
                        </button>
                        <input
                          type="text"
                          value={newMessageText}
                          onChange={(e) => setNewMessageText(e.target.value)}
                          placeholder="Type a message..."
                          className="flex-1 bg-[#F6F6F8] rounded-full px-3.5 py-2 text-xs text-[#141318] focus:outline-none"
                        />
                        <button
                          type="submit"
                          aria-label="Send message"
                          className="w-9 h-9 rounded-full bg-[#F27D24] text-white flex items-center justify-center shadow-sm"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </form>
                    </div>

                    {/* Delete Messages Confirmation Modal */}
                    {showDeleteMsgModal && (
                      <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center px-5">
                        <div className="w-full bg-white rounded-2xl p-5 shadow-2xl text-center">
                          <h3 className="text-[16px] font-bold text-[#141318] mb-4">
                            <span className="text-[#EA5B0C]">Delete</span>{' '}
                            {selectedMessageIds.length === 1
                              ? '3 Messages?'
                              : `${selectedMessageIds.length} Messages?`}
                          </h3>

                          <div className="space-y-2.5">
                            <button
                              onClick={() => {
                                setThreadMessages((prev) =>
                                  prev.filter((m) => !selectedMessageIds.includes(m.id))
                                );
                                setSelectedMessageIds([]);
                                setShowDeleteMsgModal(false);
                                showToast('Deleted for everyone');
                              }}
                              className="w-full py-2.5 rounded-xl border border-gray-200 text-[12.5px] font-medium text-[#7A7C85] hover:bg-gray-50"
                            >
                              Delete for All
                            </button>

                            <button
                              onClick={() => {
                                setThreadMessages((prev) =>
                                  prev.filter((m) => !selectedMessageIds.includes(m.id))
                                );
                                setSelectedMessageIds([]);
                                setShowDeleteMsgModal(false);
                                showToast('Deleted for you');
                              }}
                              className="w-full py-2.5 rounded-xl border border-gray-200 text-[12.5px] font-medium text-[#7A7C85] hover:bg-gray-50"
                            >
                              Delete for Me
                            </button>

                            <button
                              onClick={() => setShowDeleteMsgModal(false)}
                              style={{
                                background:
                                  'linear-gradient(90deg, #F58220 0%, #EA5B0C 100%)'
                              }}
                              className="w-full py-2.5 rounded-xl text-white text-[13px] font-bold shadow-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

            {/* ============================================================
                SCREEN 9B: CHAT CONTACT INFO (VIEW PROFILE, MEDIA 52 ITEMS, MUTUAL SQUADS)
            ============================================================ */}
            {screen === 'chatInfo' &&
              (() => {
                const currentChat =
                  chatThreads.find((c) => c.id === activeChatId) || chatThreads[0];
                return (
                  <div className="relative flex-1 flex flex-col bg-white overflow-hidden -mt-10">
                    <div className="flex-1 overflow-y-auto pb-8 scrollbar-none">
                      <div
                        style={{
                          background:
                            'linear-gradient(135deg, #4B1D8C 0%, #2A0D54 100%)'
                        }}
                        className="relative pt-11 pb-6 px-4 text-white flex flex-col items-center text-center overflow-hidden"
                      >
                        <button
                          onClick={() => setScreen('chatThread')}
                          aria-label="Back to Chat Thread"
                          className="absolute top-11 left-3.5 p-1 text-white hover:opacity-80"
                        >
                          <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
                        </button>

                        <img
                          src={
                            currentChat.avatar ||
                            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
                          }
                          alt={currentChat.name}
                          className="w-24 h-24 rounded-full object-cover shadow-lg border-2 border-white/25 mt-1"
                        />
                        <h1 className="text-[19px] font-bold mt-3 leading-tight">
                          {currentChat.name}
                        </h1>
                        <p className="text-[12px] text-white/80 mt-0.5">
                          {currentChat.handle}
                        </p>
                      </div>

                      <div className="px-4 py-4 space-y-2.5 border-b border-gray-200">
                        <button
                          onClick={() => setScreen('profile')}
                          className="w-full py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#7A7C85]"
                        >
                          <User className="w-4 h-4" />
                          <span>View Full Profile</span>
                        </button>

                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            onClick={() => {
                              setChatThreads((prev) =>
                                prev.map((c) =>
                                  c.id === currentChat.id
                                    ? { ...c, muted: !c.muted }
                                    : c
                                )
                              );
                              showToast(
                                currentChat.muted
                                  ? 'Notifications unmuted'
                                  : 'Notifications muted'
                              );
                            }}
                            className="py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#7A7C85]"
                          >
                            {currentChat.muted ? (
                              <Bell className="w-4 h-4" />
                            ) : (
                              <BellOff className="w-4 h-4" />
                            )}
                            <span>{currentChat.muted ? 'Unmute' : 'Mute'}</span>
                          </button>

                          <button
                            onClick={() => showToast('Profile link copied!')}
                            className="py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#7A7C85]"
                          >
                            <Forward className="w-4 h-4" />
                            <span>Share Profile</span>
                          </button>
                        </div>
                      </div>

                      <div className="px-4 py-4 border-b border-gray-200">
                        <div className="flex items-baseline gap-1.5 mb-2.5">
                          <h3 className="text-[14px] font-bold text-[#141318]">Media</h3>
                          <span className="text-[11px] text-[#6E717A]">(52 Items)</span>
                        </div>

                        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                          {profileGridPhotos.slice(0, 5).map((item) => (
                            <img
                              key={item.id}
                              src={item.url}
                              alt={item.caption}
                              onClick={() => setLightboxPhoto(item)}
                              className="w-24 h-24 rounded-xl object-cover shrink-0 cursor-pointer"
                            />
                          ))}
                        </div>
                      </div>

                      <div className="px-4 py-4 border-b border-gray-200">
                        <h3 className="text-[14px] font-bold text-[#141318] mb-3">
                          Mutual Squads
                        </h3>
                        <div className="grid grid-cols-4 gap-2 text-center">
                          {[
                            { type: 'warriors', label: 'Weekend\nWarriors' },
                            { type: 'adventure', label: 'Adventure\nSquads' },
                            { type: 'skaters', label: 'Sunday\nSkaters' },
                            { type: 'nature', label: "Nature's\nParadise" }
                          ].map((sq, i) => (
                            <div
                              key={i}
                              onClick={() => {
                                setActiveTab('match');
                                setScreen('home');
                              }}
                              className="flex flex-col items-center gap-1.5 cursor-pointer"
                            >
                              <SquadEmblemCircle type={sq.type} />
                              <span className="text-[10px] text-[#3B3C42] leading-tight whitespace-pre-line">
                                {sq.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="px-4 pt-4 space-y-2.5">
                        <button
                          onClick={() => showToast(`${currentChat.name} has been blocked`)}
                          className="w-full py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-red-50 flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#7A7C85] hover:text-red-600"
                        >
                          <Ban className="w-4 h-4" />
                          <span>Block User</span>
                        </button>

                        <button
                          onClick={() => showToast('Report submitted to Khojo Safety')}
                          className="w-full py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-amber-50 flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#7A7C85] hover:text-amber-700"
                        >
                          <Info className="w-4 h-4" />
                          <span>Report User</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}

            {/* OS Bottom Home Indicator Bar */}
            <div className="bg-transparent py-1.5 flex justify-center shrink-0">
              <div
                className={`h-1 rounded-full bg-black/80 ${
                  deviceOS === 'ios' ? 'w-32' : 'w-24'
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Footer Hint */}
      <p className="text-[11px] text-[#6E717A] mt-3 text-center">
        Khojo Light Mode Prototype • Use top pills to jump across{' '}
        <strong className="text-[#3B126E]">5. Home</strong>,{' '}
        <strong className="text-[#3B126E]">5c. Local Business</strong>,{' '}
        <strong className="text-[#3B126E]">6. Profile</strong>,{' '}
        <strong className="text-[#3B126E]">6b. Edit &amp; Settings</strong>, or{' '}
        <strong className="text-[#3B126E]">8. Chats</strong>.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <KhojoErrorBoundary>
      <KhojoAppContent />
    </KhojoErrorBoundary>
  );
}