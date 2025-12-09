import { computed, effect, EnvironmentInjector, runInInjectionContext, signal } from '@angular/core';

export type User = { id: string; name: string };
export type Theme = 'light' | 'dark';

const _user = signal<User | null>(null);
const _theme = signal<Theme>('light');
const _counter = signal<number>(0);

export const user = computed(() => _user());
export const isAuthenticated = computed(() => !!_user());
export const theme = computed(() => _theme());
export const counter = computed(() => _counter());

export function setupStateEffects(injector: EnvironmentInjector) {
  runInInjectionContext(injector, () => {
    effect(() => {
      try {
        localStorage.setItem('theme', _theme());
      } catch {
        // ignore storage issues
      }
    });

    try {
      const persisted = localStorage.getItem('theme') as Theme | null;
      if (persisted) {
        _theme.set(persisted);
      }
    } catch {
      // ignore storage issues
    }
  });
}

export function setUser(u: User | null) {
  _user.set(u);
}

export function setTheme(t: Theme) {
  _theme.set(t);
}

export function increment(by = 1) {
  _counter.update(value => value + by);
}

export function resetCounter() {
  _counter.set(0);
}
