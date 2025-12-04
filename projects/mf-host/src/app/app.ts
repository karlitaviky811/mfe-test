import { Component, EnvironmentInjector, inject, signal } from '@angular/core';
import { setupStateEffects } from '@shared/state';
import { RouterOutlet } from '@angular/router';
import { BodyComponent } from './ui/layout/body/body';
import { HeaderComponent } from './ui/layout/header/header';
import { SidebarComponent } from './ui/layout/sidebar/sidebar';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    SidebarComponent,
    BodyComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mf-host');
  private readonly injector = inject(EnvironmentInjector);

  constructor() {
    setupStateEffects(this.injector);
  }
}
