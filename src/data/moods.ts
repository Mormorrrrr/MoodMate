import { MoodType } from '../types';

export interface MoodConfig {
  id: MoodType;
  label: string;
  shortLabel: string;
  iconColor: string;
  cardBg: string;
  softBg: string;
  promptPlaceholder: string;
  encouragement: string;
  bonusQuotes: string[];
}

export const MOODS: Record<MoodType, MoodConfig> = {
  happy: {
    id: 'happy',
    label: 'HAPPY',
    shortLabel: 'Happy',
    iconColor: '#FFD13B',
    cardBg: '#FFE89E',
    softBg: '#FFF4CC',
    promptPlaceholder: 'Feeling great today! Write down what made you smile...',
    encouragement: 'May this smile stay with you all day long.',
    bonusQuotes: [
      'May this smile stay with you all day long.',
      'Little joys today become quiet strength for tomorrow.',
      'So glad today brought brightness your way.',
    ],
  },
  worried: {
    id: 'worried',
    label: 'WORRIED',
    shortLabel: 'Worried',
    iconColor: '#E06B74',
    cardBg: '#F6DCE0',
    softBg: '#FBECEE',
    promptPlaceholder: 'Got something on your mind? Let it out here...',
    encouragement: 'Worries are just passing clouds; the sky is always there.',
    bonusQuotes: [
      'Worries are just passing clouds; the sky is always there.',
      'Take a slow, deep breath. Things will untangle step by step.',
      'It is okay to feel unsure today. Tomorrow always brings a fresh start.',
    ],
  },
  sad: {
    id: 'sad',
    label: 'SAD',
    shortLabel: 'Sad',
    iconColor: '#2B8AF7',
    cardBg: '#C5DDFC',
    softBg: '#E1EEFE',
    promptPlaceholder: "It's okay to feel down. This space is here to listen...",
    encouragement: 'May this sadness gently fade away.',
    bonusQuotes: [
      'May this sadness gently fade away.',
      'It is okay to cry and let your feelings rest for a while.',
      'Give yourself a warm hug—you have carried enough today.',
    ],
  },
  angry: {
    id: 'angry',
    label: 'ANGRY',
    shortLabel: 'Angry',
    iconColor: '#FA3E1E',
    cardBg: '#FFAC9B',
    softBg: '#FFD5CC',
    promptPlaceholder: "Things didn't go your way? Vent freely here...",
    encouragement: "It's okay to feel angry, just remember to be kind to yourself.",
    bonusQuotes: [
      "It's okay to feel angry, just remember to be kind to yourself.",
      'Pause for a moment and let the heat slowly settle.',
      'Your feelings are valid, and your peace of mind matters most.',
    ],
  },
  calm: {
    id: 'calm',
    label: 'CALM',
    shortLabel: 'Calm',
    iconColor: '#4AD968',
    cardBg: '#D1F3DA',
    softBg: '#E8F9EC',
    promptPlaceholder: 'Peaceful and unhurried today. Capture the quiet moments...',
    encouragement: 'May this calm stay with you for a long time.',
    bonusQuotes: [
      'May this calm stay with you for a long time.',
      'Simple, quiet moments are often the best gifts.',
      'Cherish this gentle pace—you deserve this peace.',
    ],
  },
};

export const MOOD_ORDER: MoodType[] = ['happy', 'worried', 'sad', 'angry', 'calm'];
