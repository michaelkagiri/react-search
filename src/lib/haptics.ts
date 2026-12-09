import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { STORAGE_KEYS } from '../config/constants';
import { readStorage, writeStorage } from './storage';

export type HapticKind = 'tick' | 'light' | 'medium' | 'success' | 'error';

let enabled = readStorage(STORAGE_KEYS.haptics) !== '0';
export const hapticsEnabled = () => enabled;
export function setHapticsEnabled(value: boolean) {
  enabled = value;
  writeStorage(STORAGE_KEYS.haptics, value ? '1' : '0');
}

const native = Capacitor.isNativePlatform();
const canVibrate = typeof navigator !== 'undefined' && 'vibrate' in navigator;
const PATTERNS: Record<HapticKind, number | number[]> = {
  tick: 6, light: 10, medium: 15, success: [15, 40, 25], error: [40, 60, 80],
};

/**
 * iOS Safari (17.4+) gives a light tick when a hidden <input type="checkbox" switch> is toggled.
 * It only fires during a real touch, so it covers taps, swipes and turns, not timer events.
 */
let iosSwitch: HTMLLabelElement | null = null;
function iosTick() {
  if (!iosSwitch) {
    const label = document.createElement('label');
    label.setAttribute('aria-hidden', 'true');
    label.style.cssText = 'position:fixed;left:-9999px;opacity:0;pointer-events:none';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.setAttribute('switch', '');
    label.appendChild(input);
    document.body.appendChild(label);
    iosSwitch = label;
  }
  iosSwitch.click();
}

export function haptic(kind: HapticKind) {
  if (!enabled) return;
  try {
    if (native) {
      const ignore = () => {};
      if (kind === 'success') Haptics.notification({ type: NotificationType.Success }).catch(ignore);
      else if (kind === 'error') Haptics.notification({ type: NotificationType.Error }).catch(ignore);
      else Haptics.impact({ style: kind === 'medium' ? ImpactStyle.Medium : ImpactStyle.Light }).catch(ignore);
    } else if (canVibrate) {
      navigator.vibrate(PATTERNS[kind]);
    } else {
      iosTick();
    }
  } catch { /* haptics are best effort */ }
}
