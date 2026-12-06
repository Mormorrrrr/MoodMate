import React from 'react';
import {
  Download,
  Grid,
  KeyRound,
  List,
  Lock,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { MOOD_ORDER, MOODS } from '../data/moods';
import { DiaryEntry, MoodType, ViewMode } from '../types';
import { MONTH_NAMES } from '../utils/storage';
import { MoodIcon } from './MoodIcon';

interface MenuDrawerProps {
  entries: DiaryEntry[];
  selectedYear: number;
  selectedMonth: number;
  viewMode: ViewMode;
  hasPasscode: boolean;
  onChangeViewMode: (mode: ViewMode) => void;
  onClose: () => void;
  onSetupPasscode: () => void;
  onChangePasscode: () => void;
  onLockAppNow: () => void;
  onLoadSample: () => void;
  onExportJson: () => void;
  onClearAll: () => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  entries,
  selectedYear,
  selectedMonth,
  viewMode,
  hasPasscode,
  onChangeViewMode,
  onClose,
  onSetupPasscode,
  onChangePasscode,
  onLockAppNow,
  onLoadSample,
  onExportJson,
  onClearAll,
}) => {
  const monthEntries = entries.filter((entry) => {
    const [y, m] = entry.dateKey.split('-').map(Number);
    return y === selectedYear && m === selectedMonth + 1;
  });

  const counts: Record<MoodType, number> = {
    happy: 0,
    worried: 0,
    sad: 0,
    angry: 0,
    calm: 0,
  };
  for (const e of monthEntries) {
    counts[e.mood] += 1;
  }

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#252B2A' }}>MoodMate</h2>
            <p style={{ fontSize: 12, color: '#586966' }}>
              Capture your daily feelings
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        {/* Monthly Summary */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            padding: '14px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
          }}
        >
          <div className="drawer-section-title" style={{ marginBottom: 10 }}>
            Mood Summary • {MONTH_NAMES[selectedMonth]} {selectedYear}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {MOOD_ORDER.map((m) => {
              const count = counts[m];
              const pct = monthEntries.length > 0 ? (count / monthEntries.length) * 100 : 0;
              return (
                <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MoodIcon mood={m} size={22} />
                  <span style={{ fontSize: 12, width: 62, color: '#36413F' }}>
                    {MOODS[m].shortLabel}
                  </span>
                  <div
                    style={{
                      flex: 1,
                      height: 8,
                      borderRadius: 999,
                      background: '#EDF3F1',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        borderRadius: 999,
                        backgroundColor: MOODS[m].iconColor,
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, minWidth: 16, textAlign: 'right' }}>
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 10, fontSize: 11, color: '#637571', textAlign: 'right' }}>
            {monthEntries.length} {monthEntries.length === 1 ? 'entry' : 'entries'} this month
          </div>
        </div>

        {/* View Mode */}
        <div>
          <div className="drawer-section-title">Home View</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="drawer-action-btn"
              style={{
                justifyContent: 'center',
                background: viewMode === 'grid' ? '#CFE6DF' : '#FFFFFF',
                fontWeight: viewMode === 'grid' ? 600 : 500,
              }}
              onClick={() => onChangeViewMode('grid')}
            >
              <Grid size={15} /> Grid
            </button>
            <button
              type="button"
              className="drawer-action-btn"
              style={{
                justifyContent: 'center',
                background: viewMode === 'timeline' ? '#CFE6DF' : '#FFFFFF',
                fontWeight: viewMode === 'timeline' ? 600 : 500,
              }}
              onClick={() => onChangeViewMode('timeline')}
            >
              <List size={15} /> Timeline
            </button>
          </div>
        </div>

        {/* Security */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="drawer-section-title">Privacy Lock</div>
          {!hasPasscode ? (
            <button type="button" className="drawer-action-btn" onClick={onSetupPasscode}>
              <Lock size={16} color="#252B2A" />
              Set 4-Digit Passcode
            </button>
          ) : (
            <>
              <button type="button" className="drawer-action-btn" onClick={onChangePasscode}>
                <KeyRound size={16} color="#252B2A" />
                Change Passcode
              </button>
              <button type="button" className="drawer-action-btn" onClick={onLockAppNow}>
                <Lock size={16} color="#586966" />
                Lock App Now
              </button>
            </>
          )}
        </div>

        {/* Utilities */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="drawer-section-title">Data & Backup</div>
          <button type="button" className="drawer-action-btn" onClick={onLoadSample}>
            <Sparkles size={16} color="#E6A100" />
            Add 5 Sample Moods
          </button>
          <button type="button" className="drawer-action-btn" onClick={onExportJson}>
            <Download size={16} color="#2B8AF7" />
            Export Backup (.json)
          </button>
          {entries.length > 0 && (
            <button type="button" className="drawer-action-btn danger" onClick={onClearAll}>
              <Trash2 size={16} />
              Clear All Entries
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};
