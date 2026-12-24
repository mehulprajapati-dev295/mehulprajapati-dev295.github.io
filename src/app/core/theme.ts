import {
  ApplicationRef,
  DOCUMENT,
  Injectable,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';

export type Theme = 'light' | 'dark';

/** Keep in sync with the inline script in index.html, which sets the theme before first paint. */
const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly app = inject(ApplicationRef);
  private readonly darkQuery = this.document.defaultView?.matchMedia?.(
    '(prefers-color-scheme: dark)',
  );
  private readonly systemTheme = signal<Theme>(this.darkQuery?.matches ? 'dark' : 'light');
  private readonly choice = signal<Theme | null>(readChoice());

  /** The visitor's explicit choice, or the system preference until they make one. */
  readonly theme = computed(() => this.choice() ?? this.systemTheme());

  constructor() {
    this.darkQuery?.addEventListener('change', (event) =>
      this.systemTheme.set(event.matches ? 'dark' : 'light'),
    );
    effect(() => {
      this.document.documentElement.setAttribute('data-theme', this.theme());
    });
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.crossfade(() => this.choice.set(next));
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice still applies for this visit.
    }
  }

  /** Fades between themes where the browser supports it and motion is welcome. */
  private crossfade(change: () => void): void {
    const reducedMotion = this.document.defaultView?.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (!this.document.startViewTransition || reducedMotion) {
      change();
      return;
    }
    this.document.startViewTransition(() => {
      change();
      // The browser snapshots the page when this callback returns, so render now.
      this.app.tick();
    });
  }
}

function readChoice(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null;
  }
}
