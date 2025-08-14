interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
}

export function Logo({ className = "", size = "md", showText = false }: LogoProps) {
  const sizeClasses = {
    sm: showText ? "h-8" : "h-8 w-8",
    md: showText ? "h-12" : "h-12 w-12", 
    lg: showText ? "h-16" : "h-16 w-16",
    xl: showText ? "h-20" : "h-20 w-20"
  };

  const textSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
    xl: "text-lg"
  };

  if (showText) {
    return (
      <div className={`flex items-center space-x-3 ${className}`}>
        <div className={sizeClasses[size]}>
          <svg
            viewBox="0 0 120 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            {/* Heart with helping hands */}
            <path
              d="M35 25 C30 20, 20 20, 20 30 C20 40, 35 50, 35 50 C35 50, 50 40, 50 30 C50 20, 40 20, 35 25 Z"
              fill="#FFD700"
              stroke="#333"
              strokeWidth="2"
              strokeDasharray="2,1"
            />
            
            {/* Helping hands - sketchy style */}
            <path
              d="M15 35 L10 40 L12 42 L17 37 Z"
              fill="#87CEEB"
              stroke="#333"
              strokeWidth="1.5"
            />
            <path
              d="M55 35 L60 40 L58 42 L53 37 Z"
              fill="#87CEEB"
              stroke="#333"
              strokeWidth="1.5"
            />
            
            {/* Globe in background */}
            <circle
              cx="90"
              cy="40"
              r="15"
              stroke="#333"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="2,1"
              opacity="0.6"
            />
            
            {/* Connection lines */}
            <path
              d="M50 35 Q70 30, 85 35"
              stroke="#87CEEB"
              strokeWidth="2"
              fill="none"
              strokeDasharray="3,2"
              opacity="0.7"
            />
            
            {/* Yellow "Help" sticky note */}
            <rect
              x="55"
              y="15"
              width="25"
              height="18"
              fill="#FFD700"
              stroke="#333"
              strokeWidth="1.5"
              rx="1"
              transform="rotate(-5 67.5 24)"
            />
            
            {/* Blue "Hope" block */}
            <rect
              x="85"
              y="55"
              width="30"
              height="20"
              fill="#87CEEB"
              stroke="#333"
              strokeWidth="1.5"
              rx="2"
            />
          </svg>
        </div>
        
        <div className="flex flex-col">
          <div className={`${textSizes[size]} text-gray-900 leading-tight`}>
            <span className="text-[#FFD700]">Help</span>
            <span className="text-[#87CEEB] ml-1">Hope</span>
          </div>
          <div className={`text-xs text-gray-600 ${size === 'sm' ? 'hidden' : ''}`}>
            Volunteer Platform
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Globe with sketchy lines */}
        <circle
          cx="35"
          cy="40"
          r="22"
          stroke="#333"
          strokeWidth="2"
          fill="#f9f9f9"
          strokeDasharray="3,1"
        />
        
        {/* Globe curved lines - sketchy style */}
        <path
          d="M15 40 Q35 20, 55 40 Q35 60, 15 40"
          stroke="#333"
          strokeWidth="2"
          fill="none"
          strokeDasharray="2,1"
        />
        <path
          d="M35 18 Q35 40, 35 62"
          stroke="#333"
          strokeWidth="2"
          fill="none"
          strokeDasharray="2,1"
        />
        <path
          d="M20 28 Q35 28, 50 28"
          stroke="#333"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="1,1"
        />
        <path
          d="M20 52 Q35 52, 50 52"
          stroke="#333"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="1,1"
        />
        
        {/* Pencil - sketchy style */}
        <path
          d="M60 10 L65 50 L63 50 L58 10 Z"
          fill="#f4f4f4"
          stroke="#333"
          strokeWidth="2"
        />
        <path
          d="M58 10 L65 10 L64 5 L59 5 Z"
          fill="#ffb6c1"
          stroke="#333"
          strokeWidth="2"
        />
        <circle cx="61.5" cy="53" r="2.5" fill="#333" />
        
        {/* Small yellow and blue accent elements */}
        <rect
          x="5"
          y="5"
          width="12"
          height="8"
          fill="#FFD700"
          stroke="#333"
          strokeWidth="1"
          rx="1"
          transform="rotate(-10 11 9)"
        />
        <rect
          x="65"
          y="65"
          width="12"
          height="8"
          fill="#87CEEB"
          stroke="#333"
          strokeWidth="1"
          rx="1"
          transform="rotate(15 71 69)"
        />
      </svg>
    </div>
  );
}