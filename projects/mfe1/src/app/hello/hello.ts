import { Component, computed } from '@angular/core';
import { user, counter, increment, theme, setTheme } from '@shared/state';

@Component({
  selector: 'app-hello',
  standalone: true,
  template: `<div class="card">
  <h3>{{ greeting() }}</h3>
  <button (click)="inc()">Incrementar</button>
  <button (click)="toggleTheme()">Cambiar tema</button>
</div>`,
})
export class HelloComponent {
  readonly user = user;
  readonly counter = counter;
  readonly greeting = computed(() => {
    const u = this.user();
    return `Hola ${u?.name ?? 'Anónimo'} – clicks: ${this.counter()}`;
  });

  inc() { increment(); }
  toggleTheme() { setTheme(theme() === 'light' ? 'dark' : 'light'); }
}
