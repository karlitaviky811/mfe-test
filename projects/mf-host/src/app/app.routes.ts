import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: 'mfe1',
    loadComponent: () =>
      loadRemoteModule('mfe1', './HelloComponent').then(m => m.HelloComponent),
  },
  {
    path: 'mfe-user',
    loadComponent: () =>
      loadRemoteModule('mfe-user', './Component').then(m => m.App), // usa el export App
  },
  {
    path: '',
    redirectTo: 'mfe1',
    pathMatch: 'full',
  },
];
