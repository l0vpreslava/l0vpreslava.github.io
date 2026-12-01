import { createContext } from 'svelte';

type Theme = 'light' | 'dark';

export const [getTheme, provideTheme] = createContext<{
  readonly current: Theme;
  set(theme: Theme): void;
}>();
