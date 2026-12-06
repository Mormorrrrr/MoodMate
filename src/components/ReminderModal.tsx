import React from 'react';
import { Bell, X } from 'lucide-react';
import { ReminderSettings } from '../types';

interface ReminderModalProps {
  settings: ReminderSettings;
  onUpdate: (settings: ReminderSettings) => void;
  onTestReminder: () => void;
  onClose: () => void;
}

export const ReminderModal: React.FC<ReminderModalProps> = ({
  settings,
  onUpdate,
  onTestReminder,
  onClose,
}) => {
  const handleToggle = async () => {
    const nextEnabled = !settings.enabled;
    if (nextEnabled && 'Notification' in window && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        // Ignore if notification permission API isn't supported
      }
    }
    onUpdate({ ...settings, enabled: nextEnabled });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Bell size={18} />
            <h3 style={{ fontSize: 16, fontWeight: 600 }}>Daily Reminder</h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            style={{ width: 32, height: 32 }}
            onClick={onClose}
            aria-label="Close reminder modal"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: 13, color: '#586966', lineHeight: 1.6, marginBottom: 16 }}>
          Set a gentle daily reminder from MoodMate so you never miss checking in with yourself.
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#F2F7F5',
            padding: '12px 14px',
            borderRadius: 14,
            marginBottom: 12,
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 500 }}>Enable daily reminder</span>
          <button
            type="button"
            onClick={handleToggle}
            aria-pressed={settings.enabled}
            style={{
              width: 46,
              height: 26,
              borderRadius: 999,
              border: 'none',
              background: settings.enabled ? '#4AD968' : '#C7D3D0',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background 0.2s ease',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: 3,
                left: settings.enabled ? 23 : 3,
                width: 20,
                height: 20,
                borderRadius: '50%',
                background: '#FFFFFF',
                boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                transition: 'left 0.2s ease',
              }}
            />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#F2F7F5',
            padding: '12px 14px',
            borderRadius: 14,
            marginBottom: 16,
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 500 }}>Reminder time</span>
          <input
            type="time"
            value={settings.time}
            onChange={(e) => onUpdate({ ...settings, time: e.target.value })}
            style={{
              border: '1px solid #D2DFDC',
              borderRadius: 8,
              padding: '5px 8px',
              fontFamily: 'inherit',
              fontSize: 14,
              background: '#FFFFFF',
              color: '#252B2A',
            }}
          />
        </div>

        <button
          type="button"
          onClick={onTestReminder}
          style={{
            width: '100%',
            border: 'none',
            background: '#CFE6DF',
            color: '#252B2A',
            borderRadius: 12,
            padding: '11px',
            fontFamily: 'inherit',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Send Test Reminder
        </button>
      </div>
    </div>
  );
};
