export type MoodType = 'happy' | 'worried' | 'sad' | 'angry' | 'calm';

export type TextAlign = 'center' | 'left' | 'right';
export type TextSize = 'sm' | 'md' | 'lg';

export interface DiaryEntry {
  id: string;
  mood: MoodType;
  content: string;
  createdAt: string; // ISO timestamp
  dateKey: string;   // YYYY-MM-DD
  timeLabel: string; // e.g., "10 PM" or "5:17 PM"
  isLocked: boolean;
  imageDataUrl?: string;
  textAlign: TextAlign;
  textSize: TextSize;
}

export interface ReminderSettings {
  enabled: boolean;
  time: string; // "HH:MM"
}

export type ViewMode = 'grid' | 'timeline';
