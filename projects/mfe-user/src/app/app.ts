import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { user, counter, increment, theme, setTheme } from '@shared/state';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mfe-user');

  readonly user = user;
  readonly counter = counter;
  readonly greeting = computed(() => {
    const u = this.user();
    return `Hola ${u?.name ?? 'Anónimo'} – clicks: ${this.counter()}`;
  });

  inc() { increment(); }
  toggleTheme() { setTheme(theme() === 'light' ? 'dark' : 'light'); }
}
