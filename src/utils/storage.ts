import { DiaryEntry, ReminderSettings } from '../types';

const ENTRIES_KEY = 'moodmate_entries_v1';
const REMINDER_KEY = 'moodmate_reminder_v1';
const PASSCODE_KEY = 'moodmate_passcode_v1';

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function formatTimeLabel(date: Date = new Date()): string {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 || 12;
  if (minutes === 0) return `${hour12} ${ampm}`;
  return `${hour12}:${String(minutes).padStart(2, '0')} ${ampm}`;
}

export function formatDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatShortDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const monthShort = MONTH_NAMES[m - 1]?.slice(0, 3) ?? '';
  return `${d} ${monthShort} ${y}`;
}

export function loadEntries(): DiaryEntry[] {
  try {
    const raw = localStorage.getItem(ENTRIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveEntries(entries: DiaryEntry[]): void {
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
}

export function loadReminderSettings(): ReminderSettings {
  try {
    const raw = localStorage.getItem(REMINDER_KEY);
    if (!raw) return { enabled: false, time: '22:00' };
    return JSON.parse(raw);
  } catch {
    return { enabled: false, time: '22:00' };
  }
}

export function saveReminderSettings(settings: ReminderSettings): void {
  localStorage.setItem(REMINDER_KEY, JSON.stringify(settings));
}

export function loadPasscode(): string | null {
  try {
    const raw = localStorage.getItem(PASSCODE_KEY);
    return raw && /^\d{4}$/.test(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function savePasscode(pin: string | null): void {
  if (pin === null) {
    localStorage.removeItem(PASSCODE_KEY);
  } else {
    localStorage.setItem(PASSCODE_KEY, pin);
  }
}

export function createSampleEntries(year: number, monthIndex: number): DiaryEntry[] {
  const mm = String(monthIndex + 1).padStart(2, '0');
  const samples: Array<Omit<DiaryEntry, 'id' | 'createdAt'>> = [
    {
      mood: 'happy',
      content: 'Had my favorite iced coffee and finished everything earlier than expected. Feeling super bright today!',
      dateKey: `${year}-${mm}-01`,
      timeLabel: '9:30 PM',
      isLocked: false,
      textAlign: 'center',
      textSize: 'md',
    },
    {
      mood: 'worried',
      content: 'A bit anxious about tomorrow’s presentation, though I practiced well. Hope everything goes smoothly.',
      dateKey: `${year}-${mm}-02`,
      timeLabel: '10 PM',
      isLocked: false,
      textAlign: 'center',
      textSize: 'md',
    },
    {
      mood: 'sad',
      content: 'It rained all day and I felt a little lonely. Looking forward to resting early tonight.',
      dateKey: `${year}-${mm}-03`,
      timeLabel: '10:15 PM',
      isLocked: true,
      textAlign: 'center',
      textSize: 'md',
    },
    {
      mood: 'angry',
      content: 'Stuck in heavy traffic this evening and ran late. Felt frustrated, but cooling down now.',
      dateKey: `${year}-${mm}-04`,
      timeLabel: '8:45 PM',
      isLocked: false,
      textAlign: 'center',
      textSize: 'md',
    },
    {
      mood: 'calm',
      content: 'Took a gentle evening walk in the cool breeze, let go of the rush, and listened to soft music.',
      dateKey: `${year}-${mm}-05`,
      timeLabel: '9:10 PM',
      isLocked: false,
      textAlign: 'center',
      textSize: 'md',
    },
  ];

  return samples.map((s, idx) => ({
    ...s,
    id: `sample-${year}-${mm}-${idx + 1}-${Date.now()}`,
    createdAt: new Date(year, monthIndex, idx + 1, 21, idx * 10).toISOString(),
  }));
}

export function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
