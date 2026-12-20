// Consent helpers for the demo's optional language preference.
// Storing the consent decision itself is technically necessary; the language
// preference is only stored after the visitor allows it.
export const CONSENT_KEY = "privacy_consent";
export const LANGUAGE_KEY = "privacy_language";

export const CONSENT_ACCEPTED = "accepted";
export const CONSENT_DECLINED = "declined";

function safeRead(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); the app still works.
  }
}

function safeRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore unavailable storage.
  }
}

export function readConsent() {
  const value = safeRead(CONSENT_KEY);
  return value === CONSENT_ACCEPTED || value === CONSENT_DECLINED ? value : null;
}

export function writeConsent(value) {
  safeWrite(CONSENT_KEY, value);
}

export function clearConsent() {
  safeRemove(CONSENT_KEY);
}

export function readLanguagePreference() {
  return safeRead(LANGUAGE_KEY);
}

export function saveLanguagePreference(language) {
  safeWrite(LANGUAGE_KEY, language);
}

export function clearLanguagePreference() {
  safeRemove(LANGUAGE_KEY);
}
