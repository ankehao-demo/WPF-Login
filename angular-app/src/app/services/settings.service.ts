import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

/**
 * Settings state interface matching the WPF config.ini structure
 * Ported from: ApplicationWindow.xaml.cs config management (lines 211-231)
 */
export interface SettingsState {
  topmost: boolean;
  minToTaskbar: boolean;
}

/**
 * Default settings matching the WPF application defaults
 */
const DEFAULT_SETTINGS: SettingsState = {
  topmost: false,
  minToTaskbar: true,
};

/**
 * Local storage key for persisting settings
 * Replaces the config.ini file used in the WPF application
 */
const SETTINGS_STORAGE_KEY = 'wpf-login-settings';

/**
 * Settings Menu State Management Service
 * 
 * Ported from: ApplicationWindow.xaml.cs toggle methods (lines 233-341)
 * 
 * This service manages the application settings state using RxJS BehaviorSubject
 * for reactive state management. It replaces the WPF config.ini file-based
 * configuration with browser localStorage for persistence.
 * 
 * Original WPF settings:
 * - topmost: Controls "Always On Top" window behavior
 * - min_to_taskbar: Controls minimize destination (taskbar vs. system tray)
 * 
 * Note: In a web context, "topmost" and "minToTaskbar" don't have direct equivalents
 * but are preserved for potential use in Electron or similar desktop web frameworks.
 */
@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  private settingsSubject: BehaviorSubject<SettingsState>;

  constructor() {
    const savedSettings = this.loadSettings();
    this.settingsSubject = new BehaviorSubject<SettingsState>(savedSettings);
  }

  /**
   * Observable stream of the current settings state
   */
  get settings$(): Observable<SettingsState> {
    return this.settingsSubject.asObservable();
  }

  /**
   * Get the current settings state synchronously
   */
  get currentSettings(): SettingsState {
    return this.settingsSubject.getValue();
  }

  /**
   * Get the current topmost setting value
   */
  get topmost(): boolean {
    return this.currentSettings.topmost;
  }

  /**
   * Get the current minToTaskbar setting value
   */
  get minToTaskbar(): boolean {
    return this.currentSettings.minToTaskbar;
  }

  /**
   * Toggle the "Always On Top" setting
   * 
   * Ported from: Toggle_Topmost() and Toggle_Topmost_Click() methods
   * (ApplicationWindow.xaml.cs lines 233-252, 295-311)
   * 
   * Original behavior:
   * - Toggles Window.Topmost property
   * - Updates UI label content ("Always On Top: √" or "Always On Top: X")
   * - Persists to config.ini via config.SetValue()
   */
  toggleTopmost(): void {
    const currentSettings = this.currentSettings;
    const newSettings: SettingsState = {
      ...currentSettings,
      topmost: !currentSettings.topmost,
    };
    this.updateSettings(newSettings);
  }

  /**
   * Set the "Always On Top" setting to a specific value
   */
  setTopmost(value: boolean): void {
    const currentSettings = this.currentSettings;
    if (currentSettings.topmost !== value) {
      const newSettings: SettingsState = {
        ...currentSettings,
        topmost: value,
      };
      this.updateSettings(newSettings);
    }
  }

  /**
   * Toggle the "Minimize to Taskbar" setting
   * 
   * Ported from: Toggle_MinToTaskbar() and Toggle_MinToTaskbar_Click() methods
   * (ApplicationWindow.xaml.cs lines 254-273, 313-329)
   * 
   * Original behavior:
   * - Toggles minToTaskbar field
   * - Updates UI label content ("Min To Taskbar: √" or "Min To Taskbar: X")
   * - Persists to config.ini via config.SetValue()
   * - When false, minimizing hides window and shows system tray icon
   */
  toggleMinToTaskbar(): void {
    const currentSettings = this.currentSettings;
    const newSettings: SettingsState = {
      ...currentSettings,
      minToTaskbar: !currentSettings.minToTaskbar,
    };
    this.updateSettings(newSettings);
  }

  /**
   * Set the "Minimize to Taskbar" setting to a specific value
   */
  setMinToTaskbar(value: boolean): void {
    const currentSettings = this.currentSettings;
    if (currentSettings.minToTaskbar !== value) {
      const newSettings: SettingsState = {
        ...currentSettings,
        minToTaskbar: value,
      };
      this.updateSettings(newSettings);
    }
  }

  /**
   * Get the display text for the topmost setting
   * Matches the WPF UI label format
   */
  getTopmostDisplayText(): string {
    return `Always On Top: ${this.topmost ? '\u221A' : 'X'}`;
  }

  /**
   * Get the display text for the minToTaskbar setting
   * Matches the WPF UI label format
   */
  getMinToTaskbarDisplayText(): string {
    return `Min To Taskbar: ${this.minToTaskbar ? '\u221A' : 'X'}`;
  }

  /**
   * Reset settings to default values
   */
  resetToDefaults(): void {
    this.updateSettings(DEFAULT_SETTINGS);
  }

  /**
   * Update settings and persist to storage
   */
  private updateSettings(settings: SettingsState): void {
    this.settingsSubject.next(settings);
    this.saveSettings(settings);
  }

  /**
   * Load settings from localStorage
   * Replaces: config.GetValue() calls in OnSourceInitialized()
   * (ApplicationWindow.xaml.cs lines 218-219)
   */
  private loadSettings(): SettingsState {
    try {
      const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          topmost: typeof parsed.topmost === 'boolean' ? parsed.topmost : DEFAULT_SETTINGS.topmost,
          minToTaskbar:
            typeof parsed.minToTaskbar === 'boolean'
              ? parsed.minToTaskbar
              : DEFAULT_SETTINGS.minToTaskbar,
        };
      }
    } catch (error) {
      console.warn('Failed to load settings from localStorage:', error);
    }
    return { ...DEFAULT_SETTINGS };
  }

  /**
   * Save settings to localStorage
   * Replaces: config.SetValue() calls in toggle methods
   */
  private saveSettings(settings: SettingsState): void {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.warn('Failed to save settings to localStorage:', error);
    }
  }
}
