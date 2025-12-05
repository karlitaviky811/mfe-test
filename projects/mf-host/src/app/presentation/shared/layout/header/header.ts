import { Component } from '@angular/core';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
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
    console.log('Toggle Sidebar');
  }

  public isExpanded(): boolean {
    return true;
  }
}
