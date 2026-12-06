import { useEffect, useState } from 'react';
import { EditorScreen } from './components/EditorScreen';
import { EncouragementScreen } from './components/EncouragementScreen';
import { EntryDetailModal } from './components/EntryDetailModal';
import { HomeScreen } from './components/HomeScreen';
import { MenuDrawer } from './components/MenuDrawer';
import { PasscodeMode, PasscodeScreen } from './components/PasscodeScreen';
import { ReminderModal } from './components/ReminderModal';
import { DiaryEntry, MoodType, ReminderSettings, ViewMode } from './types';
import {
  createSampleEntries,
  loadEntries,
  loadPasscode,
  loadReminderSettings,
  saveEntries,
  savePasscode,
  saveReminderSettings,
} from './utils/storage';

type ScreenState =
  | { name: 'home' }
  | { name: 'editor'; mood: MoodType; editingEntry?: DiaryEntry | null }
  | { name: 'encouragement'; mood: MoodType; quoteIndex: number };

interface PasscodePromptState {
  mode: PasscodeMode;
  subtitle?: string;
  onDone?: () => void;
}

export function App() {
  const now = new Date();
  const [entries, setEntries] = useState<DiaryEntry[]>(() => loadEntries());
  const [selectedYear, setSelectedYear] = useState<number>(now.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(now.getMonth());
  const [screen, setScreen] = useState<ScreenState>({ name: 'home' });
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);
  const [activeEntry, setActiveEntry] = useState<DiaryEntry | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isReminderOpen, setIsReminderOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [reminder, setReminder] = useState<ReminderSettings>(() => loadReminderSettings());
  const [passcode, setPasscode] = useState<string | null>(() => loadPasscode());
  const [isAppUnlocked, setIsAppUnlocked] = useState<boolean>(false);
  const [passcodePrompt, setPasscodePrompt] = useState<PasscodePromptState | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  useEffect(() => {
    saveReminderSettings(reminder);
  }, [reminder]);

  useEffect(() => {
    savePasscode(passcode);
  }, [passcode]);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  // Daily reminder watcher
  useEffect(() => {
    if (!reminder.enabled) return;
    let lastNotifiedDate = '';
    const interval = setInterval(() => {
      const current = new Date();
      const hhmm = `${String(current.getHours()).padStart(2, '0')}:${String(current.getMinutes()).padStart(2, '0')}`;
      const todayKey = current.toISOString().slice(0, 10);
      if (hhmm === reminder.time && lastNotifiedDate !== todayKey) {
        lastNotifiedDate = todayKey;
        const msg = 'How was your day? Take a moment to log your mood today 💛';
        showToast(msg);
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('MoodMate', { body: msg });
        }
      }
    }, 20000);
    return () => clearInterval(interval);
  }, [reminder]);

  const handleChangeMonth = (delta: number) => {
    let nextMonth = selectedMonth + delta;
    let nextYear = selectedYear;
    if (nextMonth < 0) {
      nextMonth = 11;
      nextYear -= 1;
    } else if (nextMonth > 11) {
      nextMonth = 0;
      nextYear += 1;
    }
    setSelectedMonth(nextMonth);
    setSelectedYear(nextYear);
  };

  const handlePickMood = (mood: MoodType) => {
    setIsPickerOpen(false);
    setScreen({ name: 'editor', mood, editingEntry: null });
  };

  const handleSaveEntry = (saved: DiaryEntry) => {
    setEntries((prev) => {
      const exists = prev.some((item) => item.id === saved.id);
      if (exists) {
        return prev.map((item) => (item.id === saved.id ? saved : item));
      }
      return [...prev, saved];
    });

    const [y, m] = saved.dateKey.split('-').map(Number);
    if (y && m) {
      setSelectedYear(y);
      setSelectedMonth(m - 1);
    }

    const sameMoodCount = entries.filter((e) => e.mood === saved.mood).length;
    setScreen({
      name: 'encouragement',
      mood: saved.mood,
      quoteIndex: sameMoodCount,
    });
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    setActiveEntry(null);
    showToast('Entry deleted');
  };

  const handleEditFromModal = (entry: DiaryEntry) => {
    setActiveEntry(null);
    setScreen({ name: 'editor', mood: entry.mood, editingEntry: entry });
  };

  const handleLoadSample = () => {
    const samples = createSampleEntries(selectedYear, selectedMonth);
    setEntries((prev) => [...prev, ...samples]);
    setIsMenuOpen(false);
    showToast('Added 5 sample mood entries');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `moodmate-diary-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup exported (.json)');
  };

  const handleClearAll = () => {
    setEntries([]);
    setIsMenuOpen(false);
    showToast('All entries cleared');
  };

  const handleTestReminder = () => {
    const msg = 'How was your day? Come write a short diary entry today';
    showToast(msg);
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('MoodMate', { body: msg });
    }
    setIsReminderOpen(false);
  };

  const handleRequestUnlockEntry = (onUnlocked: () => void) => {
    if (!passcode) {
      setPasscodePrompt({
        mode: 'create',
        onDone: () => {
          showToast('Passcode set');
          onUnlocked();
        },
      });
      return;
    }

    setPasscodePrompt({
      mode: 'verify',
      subtitle: 'Enter your MoodMate passcode to unlock this private note.',
      onDone: onUnlocked,
    });
  };

  const handleRequestCreatePasscode = (onCreated: () => void) => {
    setPasscodePrompt({
      mode: 'create',
      onDone: () => {
        showToast('Passcode set');
        onCreated();
      },
    });
  };

  const handlePasscodeSuccess = (newPasscode?: string | null) => {
    const callback = passcodePrompt?.onDone;
    const mode = passcodePrompt?.mode;
    if (newPasscode !== undefined) {
      setPasscode(newPasscode);
      if (mode === 'change') {
        showToast('Passcode updated');
      } else if (mode === 'create' && !callback) {
        showToast('Passcode set');
      }
    }
    setPasscodePrompt(null);
    callback?.();
  };

  const handleAppGateSuccess = (newPasscode?: string | null) => {
    if (newPasscode) {
      setPasscode(newPasscode);
      showToast('Passcode created');
    }
    setIsAppUnlocked(true);
  };

  return (
    <div className="app-stage">
      <div className="phone-shell">
        {toast && <div className="toast-banner">{toast}</div>}

        {!isAppUnlocked ? (
          <PasscodeScreen
            key={passcode ? 'app-gate-verify' : 'app-gate-create'}
            mode={passcode ? 'verify' : 'create'}
            currentPasscode={passcode}
            titleOverride={passcode ? 'Welcome Back' : 'Welcome to MoodMate'}
            subtitle={
              passcode
                ? 'Enter your 4-digit passcode to open MoodMate.'
                : 'Create a 4-digit passcode to open the app and protect locked notes.'
            }
            hideCancel
            onSuccess={handleAppGateSuccess}
            onCancel={() => {}}
          />
        ) : (
          <>
            {screen.name === 'home' && (
              <HomeScreen
                entries={entries}
                selectedYear={selectedYear}
                selectedMonth={selectedMonth}
                onChangeMonth={handleChangeMonth}
                onSelectYear={setSelectedYear}
                isPickerOpen={isPickerOpen}
                onTogglePicker={setIsPickerOpen}
                onPickMood={handlePickMood}
                onOpenEntry={setActiveEntry}
                onOpenMenu={() => setIsMenuOpen(true)}
                onOpenReminder={() => setIsReminderOpen(true)}
                reminderEnabled={reminder.enabled}
                viewMode={viewMode}
              />
            )}

            {screen.name === 'editor' && (
              <EditorScreen
                initialMood={screen.mood}
                editingEntry={screen.editingEntry}
                hasPasscode={Boolean(passcode)}
                onRequestCreatePasscode={handleRequestCreatePasscode}
                onCancel={() => setScreen({ name: 'home' })}
                onSave={handleSaveEntry}
              />
            )}

            {screen.name === 'encouragement' && (
              <EncouragementScreen
                mood={screen.mood}
                quoteIndex={screen.quoteIndex}
                onDone={() => setScreen({ name: 'home' })}
              />
            )}

            {activeEntry && (
              <EntryDetailModal
                entry={activeEntry}
                onRequestUnlock={handleRequestUnlockEntry}
                onClose={() => setActiveEntry(null)}
                onEdit={handleEditFromModal}
                onDelete={handleDeleteEntry}
              />
            )}

            {isMenuOpen && (
              <MenuDrawer
                entries={entries}
                selectedYear={selectedYear}
                selectedMonth={selectedMonth}
                viewMode={viewMode}
                hasPasscode={Boolean(passcode)}
                onChangeViewMode={(mode) => {
                  setViewMode(mode);
                  setIsMenuOpen(false);
                }}
                onClose={() => setIsMenuOpen(false)}
                onSetupPasscode={() => {
                  setIsMenuOpen(false);
                  setPasscodePrompt({ mode: 'create' });
                }}
                onChangePasscode={() => {
                  setIsMenuOpen(false);
                  setPasscodePrompt({ mode: 'change' });
                }}
                onLockAppNow={() => {
                  setIsMenuOpen(false);
                  setActiveEntry(null);
                  setIsPickerOpen(false);
                  setScreen({ name: 'home' });
                  setIsAppUnlocked(false);
                }}
                onLoadSample={handleLoadSample}
                onExportJson={handleExportJson}
                onClearAll={handleClearAll}
              />
            )}

            {isReminderOpen && (
              <ReminderModal
                settings={reminder}
                onUpdate={setReminder}
                onTestReminder={handleTestReminder}
                onClose={() => setIsReminderOpen(false)}
              />
            )}

            {passcodePrompt && (
              <PasscodeScreen
                mode={passcodePrompt.mode}
                currentPasscode={passcode}
                subtitle={passcodePrompt.subtitle}
                onSuccess={handlePasscodeSuccess}
                onCancel={() => setPasscodePrompt(null)}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
