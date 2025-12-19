// Custom unique icons for QuickTopUp
export const MobileRechargeIcon = ({ className = "h-6 w-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="mobileGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    <rect x="7" y="2" width="10" height="20" rx="2" fill="url(#mobileGrad)" stroke={color} strokeWidth="0.5"/>
    <rect x="8.5" y="4" width="7" height="12" rx="1" fill="#1F2937"/>
    <circle cx="12" cy="19" r="1" fill="#10B981"/>
    <path d="M9 6h6M9 8h4M9 10h5M9 12h3" stroke="#10B981" strokeWidth="0.8"/>
    <path d="M15 7l2 2-2 2" stroke="#F59E0B" strokeWidth="1.2" fill="none"/>
  </svg>
)

export const InstantPayIcon = ({ className = "h-6 w-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="payGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#06B6D4" />
        <stop offset="100%" stopColor="#3B82F6" />
      </linearGradient>
    </defs>
    <rect x="3" y="8" width="18" height="10" rx="2" fill="url(#payGrad)"/>
    <rect x="5" y="10" width="14" height="6" rx="1" fill="#1E293B"/>
    <circle cx="8" cy="13" r="1.5" fill="#10B981"/>
    <path d="M11 12h6M11 14h4" stroke="#F59E0B" strokeWidth="1"/>
    <path d="M12 4l3 2-3 2V4z" fill="#EC4899"/>
    <circle cx="18" cy="6" r="2" fill="#F59E0B" opacity="0.8"/>
  </svg>
)

export const SecureShieldIcon = ({ className = "h-6 w-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
    </defs>
    <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z" fill="url(#shieldGrad)"/>
    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" fill="none"/>
    <circle cx="12" cy="8" r="1" fill="white"/>
    <path d="M12 9v2" stroke="white" strokeWidth="1"/>
  </svg>
)

export const NetworkTowerIcon = ({ className = "h-6 w-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="towerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#EF4444" />
      </linearGradient>
    </defs>
    <rect x="11" y="8" width="2" height="14" fill="url(#towerGrad)"/>
    <circle cx="12" cy="6" r="2" fill="#EC4899"/>
    <path d="M8 10c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="#8B5CF6" strokeWidth="2" fill="none"/>
    <path d="M6 12c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#06B6D4" strokeWidth="1.5" fill="none"/>
    <path d="M4 14c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#10B981" strokeWidth="1" fill="none"/>
    <rect x="10" y="20" width="4" height="2" fill="url(#towerGrad)"/>
  </svg>
)

export const DataPlanIcon = ({ className = "h-6 w-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dataGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B5CF6" />
        <stop offset="50%" stopColor="#EC4899" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="16" height="16" rx="3" fill="url(#dataGrad)" opacity="0.2"/>
    <circle cx="8" cy="8" r="2" fill="#8B5CF6"/>
    <circle cx="16" cy="8" r="2" fill="#EC4899"/>
    <circle cx="8" cy="16" r="2" fill="#10B981"/>
    <circle cx="16" cy="16" r="2" fill="#F59E0B"/>
    <path d="M10 8h4M8 10v4M16 10v4M10 16h4" stroke="url(#dataGrad)" strokeWidth="2"/>
    <circle cx="12" cy="12" r="1.5" fill="#06B6D4"/>
  </svg>
)

export const PremiumCrownIcon = ({ className = "h-6 w-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="crownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#EF4444" />
      </linearGradient>
    </defs>
    <path d="M5 16h14l-2-8-3 4-2-6-2 6-3-4-2 8z" fill="url(#crownGrad)"/>
    <rect x="4" y="16" width="16" height="2" fill="#DC2626"/>
    <circle cx="7" cy="8" r="1.5" fill="#FCD34D"/>
    <circle cx="12" cy="6" r="1.5" fill="#FCD34D"/>
    <circle cx="17" cy="8" r="1.5" fill="#FCD34D"/>
    <path d="M8 12l2 1 2-1 2 1" stroke="#FCD34D" strokeWidth="1"/>
  </svg>
)

export const QuickRechargeIcon = ({ className = "h-6 w-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="quickGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#06B6D4" />
        <stop offset="50%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="10" fill="url(#quickGrad)" opacity="0.2"/>
    <path d="M8 12h3l2-4 2 8 2-4h3" stroke="url(#quickGrad)" strokeWidth="2.5" fill="none"/>
    <circle cx="12" cy="12" r="2" fill="#F59E0B"/>
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="#10B981" strokeWidth="1.5"/>
  </svg>
)