export const APP_CONSTANTS = {
  TOKEN_KEY: 'auth_token',
  REFRESH_TOKEN_KEY: 'refresh_token',
  THEME_KEY: 'app_theme',
  DEFAULT_PAGE_SIZE: 20,
  SNACKBAR_DURATION_MS: 4000,
  DEBOUNCE_MS: 300,
} as const;

export type Theme = 'light' | 'dark';
