import React, { useMemo } from 'react';
import { MOODS } from '../data/moods';
import { MoodType } from '../types';
import { MoodIcon } from './MoodIcon';

interface EncouragementScreenProps {
  mood: MoodType;
  quoteIndex?: number;
  onDone: () => void;
}

export const EncouragementScreen: React.FC<EncouragementScreenProps> = ({
  mood,
  quoteIndex = 0,
  onDone,
}) => {
  const quote = useMemo(() => {
    const cfg = MOODS[mood];
    if (quoteIndex === 0) return cfg.encouragement;
    return cfg.bonusQuotes[quoteIndex % cfg.bonusQuotes.length];
  }, [mood, quoteIndex]);

  return (
    <div className="screen screen-encouragement">
      <div className="encouragement-wrap">
        <div className="encouragement-card">
          <div className="encouragement-watermark">
            <MoodIcon mood={mood} size={108} watermark />
          </div>
          <p className="encouragement-quote">{quote}</p>
        </div>

        <button
          type="button"
          className="good-day-btn"
          onClick={onDone}
        >
          Have a good day
        </button>
      </div>
    </div>
  );
};
