import {NavigationEnd, Router} from '@angular/router';
import {Injectable} from '@angular/core';
import {filter} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NavigationTrackerService {
  private previousUrl: string | null = null;
  private currentUrl: string | null = null;

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.previousUrl = this.currentUrl;
        this.currentUrl = event.url;
      });
  }

  comesFromMenu(): boolean {
    const menuRoutes = ['/maintenance'];

    if (!this.previousUrl) {
      // Si no hay URL anterior, asumir que viene del menú (caso inicial)
      return true;
    }

    return menuRoutes.some(route => this.previousUrl === route);
  }
}
