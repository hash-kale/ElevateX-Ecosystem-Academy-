import React from 'react';

export const ELEVATEX_LOGO_MARK = '/assets/aistudio/Gemini_Generated_Image__2__bd8c09c6.png';
export const ELEVATEX_FULL_LOGO = '/assets/aistudio/Gemini_Generated_Image_ilcbolilcbolilcb_8d46664e.jpeg';

interface LogoProps {
  idSuffix?: string;
  tone?: 'light' | 'dark';
  variant?: 'full' | 'mark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<
  NonNullable<LogoProps['size']>,
  { wordHeight: string; markSize: string; standaloneMark: string }
> = {
  sm: {
    wordHeight: 'h-6 w-auto',
    markSize: 'h-7 w-7',
    standaloneMark: 'h-7 w-7',
  },
  md: {
    wordHeight: 'h-7 w-auto sm:h-8',
    markSize: 'h-8 w-8 sm:h-9 sm:w-9',
    standaloneMark: 'h-9 w-9',
  },
  lg: {
    wordHeight: 'h-9 w-auto sm:h-10',
    markSize: 'h-11 w-11 sm:h-12 sm:w-12',
    standaloneMark: 'h-12 w-12',
  },
};

export const Logo: React.FC<LogoProps> = ({
  idSuffix = 'header',
  tone = 'light',
  variant = 'full',
  size = 'md',
  className = '',
}) => {
  const sizing = SIZE_CLASSES[size];
  const wordColor = tone === 'dark' ? '#FFFFFF' : '#181A2A';

  if (variant === 'mark') {
    return (
      <img
        src={ELEVATEX_LOGO_MARK}
        alt="ElevateX"
        data-logo-id={idSuffix}
        referrerPolicy="no-referrer"
        className={`${sizing.standaloneMark} shrink-0 select-none object-contain ${className}`}
      />
    );
  }

  return (
    <span
      data-logo-id={idSuffix}
      className={`inline-flex items-center gap-0.5 shrink-0 select-none ${className}`}
    >
      {/* Bespoke High-Contrast Didone Editorial "Elevate" Wordmark matching Full Brand Lockup */}
      <svg
        viewBox="0 0 162 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizing.wordHeight} shrink-0`}
        role="img"
        aria-label="ElevateX"
      >
        {/* E */}
        <path
          d="M3 8.5H24.5V14H23.2C22.8 10.7 21 9.8 16.8 9.8H9.8V21.2H16.2C18.8 21.2 20 20.3 20.3 18.2H21.4V25.5H20.3C20 23.3 18.8 22.4 16.2 22.4H9.8V34.2H17.6C22 34.2 23.8 33.1 24.4 29.2H25.7L25.4 35.5H3V34.4H5.4V9.6H3V8.5Z"
          fill={wordColor}
        />
        {/* l */}
        <path
          d="M30.5 9.6V8.5H37.8V34.4H40.5V35.5H30.5V34.4H33.5V9.6H30.5Z"
          fill={wordColor}
        />
        {/* e + flowing sweep into v */}
        <path
          d="M47.6 25.2H58.2C58.2 20.6 56.1 17.9 53.1 17.9C49.9 17.9 47.8 20.7 47.6 25.2ZM53.1 16.7C58.5 16.7 62.2 20.4 62.2 25.6V26.4H47.6C47.7 31.3 50.4 34.5 54.4 34.5C57.6 34.5 60.4 32.5 63.3 27.6L67.6 19.6L65.4 17.8V16.8H72.8V17.8H70.3L77.6 32.1L84.7 17.8H81.8V16.8H88.4V17.8H86.1L76.9 36.1H75.5L68.2 21.4L64.1 28.9C61.2 34.1 57.9 35.9 53.5 35.9C47.3 35.9 43.2 31.8 43.2 26.2C43.2 20.6 47.5 16.7 53.1 16.7Z"
          fill={wordColor}
        />
        {/* a */}
        <path
          d="M106.5 26.1C101.3 26.8 97.6 28.1 97.6 31.2C97.6 33.2 99.1 34.5 101.4 34.5C103.6 34.5 105.4 33.3 106.5 31.5V26.1ZM102.7 16.7C107.7 16.7 110.6 18.8 110.6 22.8V33.6C110.6 34.3 111.1 34.7 111.8 34.7C112.5 34.7 113.1 34.2 113.5 33.4L114.2 34.2C113.3 35.4 111.9 35.9 110.2 35.9C108.1 35.9 106.9 34.8 106.6 32.9C104.8 34.9 102.3 35.9 99.5 35.9C95.6 35.9 93.2 33.9 93.2 31.1C93.2 27.6 97.2 25.8 106.5 24.9V22.4C106.5 19.3 104.9 17.8 102.2 17.8C100.1 17.8 98.7 18.7 98.4 19.8C98.9 20.2 99.2 20.8 99.2 21.5C99.2 22.8 98.1 23.8 96.7 23.8C95.3 23.8 94.3 22.8 94.3 21.4C94.3 18.7 97.9 16.7 102.7 16.7Z"
          fill={wordColor}
        />
        {/* t */}
        <path
          d="M123.5 11.4H124.7V16.8H130.4V18H124.7V31.5C124.7 33.7 125.7 34.6 127.6 34.6C128.9 34.6 130 34 130.9 32.9L131.7 33.7C130.4 35.2 128.4 35.9 126.1 35.9C122.4 35.9 120.5 34.1 120.5 30.8V18H117V17C120.1 16.4 122.2 14.5 123.5 11.4Z"
          fill={wordColor}
        />
        {/* e */}
        <path
          d="M139.2 25.2H149.8C149.8 20.6 147.7 17.9 144.7 17.9C141.5 17.9 139.4 20.7 139.2 25.2ZM144.7 16.7C150.1 16.7 153.8 20.4 153.8 25.6V26.4H139.2C139.3 31.3 142 34.5 146 34.5C149.1 34.5 151.4 33 153.3 30.2L154.3 30.9C152.1 34.3 148.9 35.9 144.9 35.9C138.9 35.9 134.8 31.8 134.8 26.2C134.8 20.6 139.1 16.7 144.7 16.7Z"
          fill={wordColor}
        />
      </svg>

      {/* Transparent Segmented Gradient X Logo Mark Asset */}
      <img
        src={ELEVATEX_LOGO_MARK}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`${sizing.markSize} -ml-0.5 shrink-0 object-contain`}
      />
    </span>
  );
};
