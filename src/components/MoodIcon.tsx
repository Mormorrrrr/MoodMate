import React from 'react';
import { MOODS } from '../data/moods';
import { MoodType } from '../types';

interface MoodIconProps {
  mood: MoodType;
  size?: number;
  watermark?: boolean;
  className?: string;
}

export const MoodIcon: React.FC<MoodIconProps> = ({
  mood,
  size = 44,
  watermark = false,
  className = '',
}) => {
  const { iconColor } = MOODS[mood];
  const opacity = watermark ? 0.28 : 1;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ opacity }}
      aria-label={MOODS[mood].label}
    >
      <circle cx="32" cy="32" r="30" fill={iconColor} />

      {mood === 'happy' && (
        <>
          {/* Cheerful ^ ^ eyes */}
          <path
            d="M17.5 26C19.2 21.5 24.3 21.5 26 26"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M38 26C39.7 21.5 44.8 21.5 46.5 26"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Big D-shaped happy smile */}
          <path
            d="M19.5 34.5H44.5C44.5 42.5 38.9 48.5 32 48.5C25.1 48.5 19.5 42.5 19.5 34.5Z"
            fill="#FFFFFF"
          />
        </>
      )}

      {mood === 'worried' && (
        <>
          {/* Tilted worried eyebrows */}
          <path
            d="M16 23.5L25 20.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M48 23.5L39 20.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Dot eyes */}
          <circle cx="22.5" cy="29.5" r="2.8" fill="#FFFFFF" />
          <circle cx="41.5" cy="29.5" r="2.8" fill="#FFFFFF" />
          {/* Slanted / wavy worried mouth */}
          <path
            d="M21.5 43.5C25.5 41.5 37.5 38.5 42.5 39.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      )}

      {mood === 'sad' && (
        <>
          {/* Drooping eyebrows */}
          <path
            d="M16 24.5C19 23.5 22.5 21.5 25 19.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M48 24.5C45 23.5 41.5 21.5 39 19.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Sad eyes */}
          <circle cx="22.5" cy="29.5" r="2.8" fill="#FFFFFF" />
          <circle cx="41.5" cy="29.5" r="2.8" fill="#FFFFFF" />
          {/* Teardrop on left cheek */}
          <path
            d="M19 35.5C19 35.5 14.8 41.5 14.8 44.3C14.8 46.6 16.7 48.5 19 48.5C21.3 48.5 23.2 46.6 23.2 44.3C23.2 41.5 19 35.5 19 35.5Z"
            fill="#FFFFFF"
          />
          {/* Downturned frown */}
          <path
            d="M24 44.5C27.5 39.5 36.5 39.5 40 44.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      )}

      {mood === 'angry' && (
        <>
          {/* Furrowed V-shaped eyebrows */}
          <path
            d="M17 20L27 26.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M47 20L37 26.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Sharp eyes */}
          <circle cx="22.5" cy="30" r="2.6" fill="#FFFFFF" />
          <circle cx="41.5" cy="30" r="2.6" fill="#FFFFFF" />
          {/* Tense frown */}
          <path
            d="M21.5 44.5C25.5 38 38.5 38 42.5 44.5"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </>
      )}

      {mood === 'calm' && (
        <>
          {/* Soft dot eyes */}
          <circle cx="22.5" cy="28" r="2.8" fill="#FFFFFF" />
          <circle cx="41.5" cy="28" r="2.8" fill="#FFFFFF" />
          {/* Gentle serene smile */}
          <path
            d="M23.5 38.5C26.5 43.2 37.5 43.2 40.5 38.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
};
