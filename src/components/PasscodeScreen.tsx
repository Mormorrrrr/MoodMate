import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, Delete, Lock, ShieldCheck } from 'lucide-react';

export type PasscodeMode = 'verify' | 'create' | 'change' | 'remove';

interface PasscodeScreenProps {
  mode: PasscodeMode;
  currentPasscode: string | null;
  titleOverride?: string;
  subtitle?: string;
  hideCancel?: boolean;
  onSuccess: (newPasscode?: string | null) => void;
  onCancel: () => void;
}

type Stage = 'verify-old' | 'enter-new' | 'confirm-new';

export const PasscodeScreen: React.FC<PasscodeScreenProps> = ({
  mode,
  currentPasscode,
  titleOverride,
  subtitle,
  hideCancel = false,
  onSuccess,
  onCancel,
}) => {
  const initialStage: Stage = mode === 'create' ? 'enter-new' : 'verify-old';

  const [stage, setStage] = useState<Stage>(initialStage);
  const [digits, setDigits] = useState<string>('');
  const [pendingNewPin, setPendingNewPin] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [shaking, setShaking] = useState<boolean>(false);

  const triggerShake = useCallback((message: string) => {
    setErrorMsg(message);
    setShaking(true);
    setTimeout(() => {
      setDigits('');
      setShaking(false);
    }, 380);
  }, []);

  const submitPin = useCallback(
    (pin: string) => {
      if (stage === 'verify-old') {
        if (pin === currentPasscode) {
          if (mode === 'verify') {
            onSuccess();
          } else if (mode === 'remove') {
            onSuccess(null);
          } else if (mode === 'change') {
            setDigits('');
            setErrorMsg('');
            setStage('enter-new');
          }
        } else {
          triggerShake('Incorrect passcode. Please try again.');
        }
        return;
      }

      if (stage === 'enter-new') {
        setPendingNewPin(pin);
        setDigits('');
        setErrorMsg('');
        setStage('confirm-new');
        return;
      }

      if (stage === 'confirm-new') {
        if (pin === pendingNewPin) {
          onSuccess(pin);
        } else {
          setPendingNewPin('');
          setStage('enter-new');
          triggerShake('Passcodes did not match. Try again.');
        }
      }
    },
    [currentPasscode, mode, onSuccess, pendingNewPin, stage, triggerShake]
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (shaking || digits.length >= 4) return;
      setErrorMsg('');
      const next = digits + digit;
      setDigits(next);
      if (next.length === 4) {
        setTimeout(() => submitPin(next), 120);
      }
    },
    [digits, shaking, submitPin]
  );

  const handleBackspace = useCallback(() => {
    if (shaking || digits.length === 0) return;
    setDigits((prev) => prev.slice(0, -1));
  }, [digits.length, shaking]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Escape' && !hideCancel) {
        e.preventDefault();
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleBackspace, handleDigit, hideCancel, onCancel]);

  const getHeaderText = (): { title: string; desc: string } => {
    if (stage === 'verify-old') {
      if (mode === 'change') {
        return {
          title: 'Current Passcode',
          desc: 'Enter your current 4-digit passcode to continue.',
        };
      }
      if (mode === 'remove') {
        return {
          title: 'Remove Passcode',
          desc: 'Enter your current 4-digit passcode to turn off lock.',
        };
      }
      return {
        title: titleOverride ?? 'Enter Passcode',
        desc: subtitle ?? 'Enter your 4-digit passcode to unlock.',
      };
    }

    if (stage === 'enter-new') {
      return {
        title: titleOverride ?? (mode === 'change' ? 'New Passcode' : 'Create Passcode'),
        desc:
          subtitle ??
          'Set a 4-digit passcode to enter MoodMate and lock private notes.',
      };
    }

    return {
      title: 'Confirm Passcode',
      desc: 'Re-enter your 4-digit passcode to confirm.',
    };
  };

  const { title, desc } = getHeaderText();
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="passcode-screen" role="dialog" aria-modal="true" aria-label={title}>
      <header className="top-bar">
        {hideCancel ? (
          <div style={{ width: 38 }} />
        ) : (
          <button
            type="button"
            className="icon-btn"
            onClick={onCancel}
            aria-label="Cancel passcode"
          >
            <ChevronLeft size={23} strokeWidth={2} />
          </button>
        )}
        <span style={{ fontSize: 12, fontWeight: 500, color: '#495A57' }}>
          MoodMate Lock
        </span>
        <div style={{ width: 38 }} />
      </header>

      <div className="passcode-content">
        <div className="passcode-header">
          <div className="passcode-badge">
            {stage === 'confirm-new' ? (
              <ShieldCheck size={24} strokeWidth={2} />
            ) : (
              <Lock size={23} strokeWidth={2} />
            )}
          </div>
          <h2 className="passcode-title">{title}</h2>
          <p className="passcode-subtitle">{desc}</p>

          <div className={`passcode-dots ${shaking ? 'shake' : ''}`}>
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className={`passcode-dot ${idx < digits.length ? 'filled' : ''}`}
              />
            ))}
          </div>
          <div className="passcode-error">{errorMsg}</div>
        </div>

        <div className="passcode-keypad">
          {keys.map((k) => (
            <button
              key={k}
              type="button"
              className="keypad-btn"
              onClick={() => handleDigit(k)}
            >
              {k}
            </button>
          ))}
          <div />
          <button
            type="button"
            className="keypad-btn"
            onClick={() => handleDigit('0')}
          >
            0
          </button>
          <button
            type="button"
            className="keypad-btn ghost"
            onClick={handleBackspace}
            aria-label="Backspace"
          >
            <Delete size={24} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </div>
  );
};
