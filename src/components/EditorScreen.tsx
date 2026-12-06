import React, { useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Check,
  ChevronLeft,
  Image as ImageIcon,
  Lock,
  Unlock,
  X,
} from 'lucide-react';
import { MOOD_ORDER, MOODS } from '../data/moods';
import { DiaryEntry, MoodType, TextAlign, TextSize } from '../types';
import { compressImageFile, formatDateKey, formatTimeLabel } from '../utils/storage';
import { MoodIcon } from './MoodIcon';

interface EditorScreenProps {
  initialMood: MoodType;
  editingEntry?: DiaryEntry | null;
  hasPasscode: boolean;
  onRequestCreatePasscode: (onCreated: () => void) => void;
  onCancel: () => void;
  onSave: (entry: DiaryEntry) => void;
}

const ALIGN_ORDER: TextAlign[] = ['center', 'left', 'right'];
const SIZE_ORDER: TextSize[] = ['sm', 'md', 'lg'];

export const EditorScreen: React.FC<EditorScreenProps> = ({
  initialMood,
  editingEntry,
  hasPasscode,
  onRequestCreatePasscode,
  onCancel,
  onSave,
}) => {
  const [mood, setMood] = useState<MoodType>(editingEntry?.mood ?? initialMood);
  const [content, setContent] = useState<string>(editingEntry?.content ?? '');
  const [dateKey, setDateKey] = useState<string>(editingEntry?.dateKey ?? formatDateKey());
  const [timeLabel] = useState<string>(editingEntry?.timeLabel ?? formatTimeLabel());
  const [isLocked, setIsLocked] = useState<boolean>(editingEntry?.isLocked ?? false);
  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>(editingEntry?.imageDataUrl);
  const [textAlign, setTextAlign] = useState<TextAlign>(editingEntry?.textAlign ?? 'center');
  const [textSize, setTextSize] = useState<TextSize>(editingEntry?.textSize ?? 'md');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const moodConfig = MOODS[mood];

  const handleCycleAlign = () => {
    const next = ALIGN_ORDER[(ALIGN_ORDER.indexOf(textAlign) + 1) % ALIGN_ORDER.length];
    setTextAlign(next);
  };

  const handleCycleSize = () => {
    const next = SIZE_ORDER[(SIZE_ORDER.indexOf(textSize) + 1) % SIZE_ORDER.length];
    setTextSize(next);
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setImageDataUrl(compressed);
    } catch {
      // Ignore unreadable image files gracefully
    }
    e.target.value = '';
  };

  const handleToggleLock = () => {
    if (isLocked) {
      setIsLocked(false);
      return;
    }
    if (!hasPasscode) {
      onRequestCreatePasscode(() => setIsLocked(true));
      return;
    }
    setIsLocked(true);
  };

  const handleConfirmSave = () => {
    const now = new Date().toISOString();
    const entry: DiaryEntry = {
      id: editingEntry?.id ?? `entry-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      mood,
      content: content.trim(),
      createdAt: editingEntry?.createdAt ?? now,
      dateKey,
      timeLabel,
      isLocked,
      imageDataUrl,
      textAlign,
      textSize,
    };
    onSave(entry);
  };

  return (
    <div className="screen screen-editor">
      {/* Top Bar */}
      <header className="top-bar">
        <button
          type="button"
          className="icon-btn"
          onClick={onCancel}
          aria-label="Back"
        >
          <ChevronLeft size={23} strokeWidth={2} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className="icon-btn"
            onClick={handleToggleLock}
            aria-label={isLocked ? 'Private entry locked' : 'Make entry private'}
            title={isLocked ? 'Locked as private entry' : 'Mark as private entry'}
          >
            {isLocked ? <Lock size={19} strokeWidth={2} /> : <Unlock size={19} strokeWidth={1.8} />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={handleConfirmSave}
            aria-label="Save entry"
            title="Save diary entry"
          >
            <Check size={22} strokeWidth={2.2} />
          </button>
        </div>
      </header>

      {/* Main Mood Diary Card */}
      <main className="editor-body">
        <div className="editor-card" style={{ backgroundColor: moodConfig.cardBg }}>
          <div className="editor-card-header">
            <span className="editor-time">{timeLabel}</span>
            <input
              type="date"
              className="editor-date-input"
              value={dateKey}
              onChange={(e) => setDateKey(e.target.value)}
              aria-label="Entry date"
            />
          </div>

          <div className="editor-mood-hero">
            <MoodIcon mood={mood} size={46} />
            <span className="editor-mood-title">{moodConfig.label}</span>
          </div>

          <textarea
            className={`editor-textarea size-${textSize}`}
            style={{ textAlign }}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={moodConfig.promptPlaceholder}
            autoFocus
            rows={5}
          />

          {imageDataUrl && (
            <div className="editor-image-wrap">
              <img src={imageDataUrl} alt="Diary attachment" />
              <button
                type="button"
                className="editor-image-remove"
                onClick={() => setImageDataUrl(undefined)}
                aria-label="Remove attached photo"
              >
                <X size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Quick Mood Switcher */}
        <div className="editor-mood-switcher" aria-label="Switch mood">
          {MOOD_ORDER.map((m) => (
            <button
              key={m}
              type="button"
              className={`editor-mood-dot ${mood === m ? 'active' : ''}`}
              onClick={() => setMood(m)}
              title={MOODS[m].shortLabel}
            >
              <MoodIcon mood={m} size={26} />
            </button>
          ))}
        </div>
      </main>

      {/* Editor Toolbar */}
      <footer className="editor-toolbar">
        <div className="editor-toolbar-left">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleImageChange}
          />
          <button
            type="button"
            className="toolbar-btn"
            onClick={() => fileInputRef.current?.click()}
            title="Attach photo"
            aria-label="Attach photo"
          >
            <ImageIcon size={19} strokeWidth={1.9} />
          </button>

          <button
            type="button"
            className="toolbar-btn"
            onClick={handleCycleSize}
            title="Toggle font size"
            aria-label="Toggle font size"
          >
            <span>Aa</span>
            <span style={{ fontSize: 10, opacity: 0.7 }}>{textSize.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="toolbar-btn"
            onClick={handleCycleAlign}
            title="Toggle text alignment"
            aria-label="Toggle text alignment"
          >
            {textAlign === 'center' && <AlignCenter size={18} strokeWidth={2} />}
            {textAlign === 'left' && <AlignLeft size={18} strokeWidth={2} />}
            {textAlign === 'right' && <AlignRight size={18} strokeWidth={2} />}
          </button>
        </div>

        <span className="toolbar-hint">
          {isLocked ? 'Private 🔒' : `${content.length} chars`}
        </span>
      </footer>
    </div>
  );
};
