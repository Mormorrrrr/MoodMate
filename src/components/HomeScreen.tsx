import React from 'react';
import { Bell, ChevronLeft, ChevronRight, Lock, Menu, Plus, X } from 'lucide-react';
import { MOODS } from '../data/moods';
import { DiaryEntry, MoodType, ViewMode } from '../types';
import { formatShortDate, MONTH_NAMES } from '../utils/storage';
import { MoodIcon } from './MoodIcon';

interface HomeScreenProps {
  entries: DiaryEntry[];
  selectedYear: number;
  selectedMonth: number; // 0-11
  onChangeMonth: (delta: number) => void;
  onSelectYear: (year: number) => void;
  isPickerOpen: boolean;
  onTogglePicker: (open: boolean) => void;
  onPickMood: (mood: MoodType) => void;
  onOpenEntry: (entry: DiaryEntry) => void;
  onOpenMenu: () => void;
  onOpenReminder: () => void;
  reminderEnabled: boolean;
  viewMode: ViewMode;
}

const PICKER_POSITIONS: Array<{ mood: MoodType; left: string; top: string }> = [
  { mood: 'sad', left: '28%', top: '20%' },
  { mood: 'worried', left: '50%', top: '12%' },
  { mood: 'angry', left: '72%', top: '20%' },
  { mood: 'happy', left: '20%', top: '62%' },
  { mood: 'calm', left: '80%', top: '62%' },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  entries,
  selectedYear,
  selectedMonth,
  onChangeMonth,
  isPickerOpen,
  onTogglePicker,
  onPickMood,
  onOpenEntry,
  onOpenMenu,
  onOpenReminder,
  reminderEnabled,
  viewMode,
}) => {
  const monthEntries = entries
    .filter((entry) => {
      const [y, m] = entry.dateKey.split('-').map(Number);
      return y === selectedYear && m === selectedMonth + 1;
    })
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  return (
    <div className="screen screen-home">
      {/* Top Bar */}
      <header className="top-bar">
        <button
          type="button"
          className="icon-btn"
          onClick={onOpenMenu}
          aria-label="Open menu"
        >
          <Menu size={21} strokeWidth={1.8} />
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onOpenReminder}
          aria-label="Daily reminder settings"
        >
          <Bell size={20} strokeWidth={1.8} />
          {reminderEnabled && <span className="bell-dot" />}
        </button>
      </header>

      {/* Year & Month Selector */}
      <div className="month-header">
        <span className="year-label">{selectedYear}</span>
        <div className="month-nav-row">
          <button
            type="button"
            className="month-arrow-btn"
            onClick={() => onChangeMonth(-1)}
            aria-label="Previous month"
          >
            <ChevronLeft size={18} />
          </button>
          <h1 className="month-label">{MONTH_NAMES[selectedMonth]}</h1>
          <button
            type="button"
            className="month-arrow-btn"
            onClick={() => onChangeMonth(1)}
            aria-label="Next month"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Entries Area */}
      <main className="home-scroll">
        {monthEntries.length === 0 ? (
          <div className="empty-hint">
            <p>No diary entries for this month yet.</p>
            <p style={{ marginTop: 4, fontSize: 12 }}>Tap + below to write about your day</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="mood-grid">
            {monthEntries.map((entry) => {
              const dayNum = entry.dateKey.split('-')[2];
              return (
                <button
                  key={entry.id}
                  type="button"
                  className="mood-grid-item"
                  onClick={() => onOpenEntry(entry)}
                  title={`${formatShortDate(entry.dateKey)} • ${MOODS[entry.mood].label}`}
                >
                  <MoodIcon mood={entry.mood} size={46} />
                  <span className="mood-grid-day">{Number(dayNum)}</span>
                  {entry.isLocked && (
                    <span className="mood-grid-lock" aria-label="Locked entry">
                      <Lock size={9} strokeWidth={2.4} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="timeline-list">
            {[...monthEntries].reverse().map((entry) => {
              const cfg = MOODS[entry.mood];
              return (
                <button
                  key={entry.id}
                  type="button"
                  className="timeline-card"
                  style={{ backgroundColor: cfg.cardBg }}
                  onClick={() => onOpenEntry(entry)}
                >
                  <MoodIcon mood={entry.mood} size={40} />
                  <div className="timeline-card-body">
                    <div className="timeline-card-meta">
                      <span>{formatShortDate(entry.dateKey)}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        {entry.isLocked && <Lock size={11} />}
                        {entry.timeLabel}
                      </span>
                    </div>
                    <div className="timeline-card-title">{cfg.label}</div>
                    <p className={`timeline-card-text ${entry.isLocked ? 'blurred' : ''}`}>
                      {entry.content || cfg.promptPlaceholder}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>

      {/* Mood Picker Overlay */}
      {isPickerOpen && (
        <>
          <div
            className="picker-backdrop"
            onClick={() => onTogglePicker(false)}
            aria-hidden="true"
          />
          <div className="picker-container">
            <p className="picker-prompt">How was your day?</p>
            <div className="picker-cluster">
              {PICKER_POSITIONS.map(({ mood, left, top }) => (
                <button
                  key={mood}
                  type="button"
                  className="picker-mood-btn"
                  style={{ left, top }}
                  onClick={() => onPickMood(mood)}
                  aria-label={`Log ${MOODS[mood].label} mood`}
                >
                  <MoodIcon mood={mood} size={42} />
                  <span className="picker-mood-tooltip">{MOODS[mood].shortLabel}</span>
                </button>
              ))}
              <button
                type="button"
                className="picker-close-btn"
                onClick={() => onTogglePicker(false)}
                aria-label="Close mood picker"
              >
                <X size={20} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Bottom Floating + Button */}
      {!isPickerOpen && (
        <div className="fab-area">
          <button
            type="button"
            className="fab-btn"
            onClick={() => onTogglePicker(true)}
            aria-label="Add new mood diary entry"
          >
            <Plus size={22} strokeWidth={2.1} />
          </button>
        </div>
      )}
    </div>
  );
};
