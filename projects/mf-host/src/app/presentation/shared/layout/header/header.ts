import { Component, inject, WritableSignal } from '@angular/core';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DomSanitizer } from '@angular/platform-browser';
import { SideBarAnimationState } from '../../../core/menu/sidebar-animation-state';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  sideBarAnimationState = inject(SideBarAnimationState)
  isExpanded: WritableSignal<boolean> = this.sideBarAnimationState.isExpanded;
  constructor(
    private matIconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer
  ) {
    this.matIconRegistry.addSvgIcon(
      'logo',
      this.domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/CollapseMenu.svg')
    );

    this.matIconRegistry.addSvgIcon(
      'credix-logo',
      this.domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/logo.svg')
    );

    this.matIconRegistry.addSvgIcon(
      'notifications',
      this.domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/notifications.svg')
    );
    this.matIconRegistry.addSvgIcon(
      'profile',
      this.domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/profile.svg')
    );
    this.matIconRegistry.addSvgIcon(
      'logout',
      this.domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/logout.svg')
    );

  }

  public logout(): void {
    console.log('Logout');
  }

  public toggleSidebav(): void {
      this.sideBarAnimationState.toggleExpanded();
  }


}
