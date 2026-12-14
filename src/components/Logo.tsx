import React from 'react';

interface LogoProps {
  idSuffix?: string;
}

export const Logo: React.FC<LogoProps> = ({ idSuffix = 'header' }) => {
  const gradId = `elevatex-x-grad-${idSuffix}`;

  return (
    <svg
      height="36"
      viewBox="0 0 194 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-9 w-auto shrink-0 select-none"
      role="img"
      aria-label="ElevateX"
    >
      <defs>
        <linearGradient id={gradId} x1="158" y1="31" x2="188" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0066FF" />
          <stop offset="100%" stopColor="#00E5FF" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="27"
        fill="#FFFFFF"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        fontWeight="800"
        fontSize="28"
        letterSpacing="-0.8"
      >
        Elevate
      </text>
      <path
        d="M156 5H165.4L172.2 14.4L179 5H188.4L177.2 18.2L189 32H179.4L172.2 22.1L165 32H155.4L167.2 18.2L156 5Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
};
