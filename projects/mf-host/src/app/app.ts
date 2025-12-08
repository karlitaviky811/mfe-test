import { Component, EnvironmentInjector, inject, signal, WritableSignal } from '@angular/core';
import { setupStateEffects } from '@shared/state';
import { RouterOutlet } from '@angular/router';
import { BodyComponent } from './presentation/shared/layout/body/body';
import { HeaderComponent } from './presentation/shared/layout/header/header';
import { SidebarComponent } from './presentation/shared/layout/sidebar/sidebar';
import { SideBarAnimationState } from './presentation/core/menu/sidebar-animation-state';
import { MenuItem } from './domain/models/menu';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    SidebarComponent,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mf-host');
  private readonly injector = inject(EnvironmentInjector);
  private readonly sideBarAnimationState = inject(SideBarAnimationState)
  //private readonly securityUseCase = inject(SecurityUsecase);
  //private readonly authenticationService = inject(AuthenticationService);

  //readonly loadingState = inject(LoadingState);

  readonly isExpanded: WritableSignal<boolean> = this.sideBarAnimationState.isExpanded;
  readonly menuData: WritableSignal<MenuItem[]> = signal([]);

  constructor() {
    setupStateEffects(this.injector);
  }
}
