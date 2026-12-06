import React, { useState } from 'react';
import { Lock, Pencil, Trash2, Unlock, X } from 'lucide-react';
import { MOODS } from '../data/moods';
import { DiaryEntry } from '../types';
import { formatShortDate } from '../utils/storage';
import { MoodIcon } from './MoodIcon';

interface EntryDetailModalProps {
  entry: DiaryEntry;
  onRequestUnlock: (onUnlocked: () => void) => void;
  onClose: () => void;
  onEdit: (entry: DiaryEntry) => void;
  onDelete: (id: string) => void;
}

export const EntryDetailModal: React.FC<EntryDetailModalProps> = ({
  entry,
  onRequestUnlock,
  onClose,
  onEdit,
  onDelete,
}) => {
  const [revealed, setRevealed] = useState(!entry.isLocked);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const moodCfg = MOODS[entry.mood];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-card"
        style={{ backgroundColor: moodCfg.cardBg, padding: '18px 20px 20px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 500, color: '#3E4C49' }}>
            {formatShortDate(entry.dateKey)} • {entry.timeLabel}
          </span>
          <button
            type="button"
            className="icon-btn"
            style={{ width: 32, height: 32 }}
            onClick={onClose}
            aria-label="Close entry"
          >
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            marginBottom: 14,
          }}
        >
          <MoodIcon mood={entry.mood} size={50} />
          <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.08em' }}>
            {moodCfg.label}
          </div>
        </div>

        {!revealed ? (
          <div
            style={{
              background: 'rgba(255,255,255,0.55)',
              borderRadius: 14,
              padding: '22px 16px',
              textAlign: 'center',
              marginBottom: 6,
            }}
          >
            <Lock size={22} style={{ margin: '0 auto 8px', color: '#455451' }} />
            <p style={{ fontSize: 13, color: '#384643', marginBottom: 12 }}>
              This entry is set to private
            </p>
            <button
              type="button"
              onClick={() => onRequestUnlock(() => setRevealed(true))}
              style={{
                border: 'none',
                background: '#252B2A',
                color: '#FFFFFF',
                borderRadius: 999,
                padding: '8px 16px',
                fontSize: 12,
                fontFamily: 'inherit',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Unlock size={13} /> Unlock & Read
            </button>
          </div>
        ) : (
          <>
            <p
              style={{
                fontSize: entry.textSize === 'sm' ? 13 : entry.textSize === 'lg' ? 17 : 15,
                textAlign: entry.textAlign || 'center',
                lineHeight: 1.7,
                color: '#252B2A',
                whiteSpace: 'pre-wrap',
                marginBottom: entry.imageDataUrl ? 12 : 16,
              }}
            >
              {entry.content || '(No note written)'}
            </p>

            {entry.imageDataUrl && (
              <div className="editor-image-wrap" style={{ marginBottom: 16 }}>
                <img src={entry.imageDataUrl} alt="Diary attachment" />
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: '1px solid rgba(0,0,0,0.08)',
                paddingTop: 12,
              }}
            >
              {confirmDelete ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 12, color: '#9E2A1F', fontWeight: 500 }}>
                    Delete this entry?
                  </span>
                  <button
                    type="button"
                    onClick={() => onDelete(entry.id)}
                    style={{
                      border: 'none',
                      background: '#D93829',
                      color: '#FFF',
                      borderRadius: 8,
                      padding: '5px 10px',
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    style={{
                      border: 'none',
                      background: 'rgba(255,255,255,0.55)',
                      color: '#252B2A',
                      borderRadius: 8,
                      padding: '5px 10px',
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  style={{
                    border: 'none',
                    background: 'rgba(255,255,255,0.5)',
                    color: '#B83227',
                    borderRadius: 10,
                    padding: '7px 12px',
                    fontSize: 12,
                    fontWeight: 500,
                    fontFamily: 'inherit',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    cursor: 'pointer',
                  }}
                >
                  <Trash2 size={14} /> Delete
                </button>
              )}

              <button
                type="button"
                onClick={() => onEdit(entry)}
                style={{
                  border: 'none',
                  background: '#252B2A',
                  color: '#FFFFFF',
                  borderRadius: 10,
                  padding: '7px 14px',
                  fontSize: 12,
                  fontWeight: 500,
                  fontFamily: 'inherit',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  cursor: 'pointer',
                }}
              >
                <Pencil size={13} /> Edit
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
