import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';
import { BodyComponent } from './presentation/shared/layout/body/body';

export const routes: Routes = [
  {
    path: 'mfe1',
    loadComponent: () =>
      loadRemoteModule('mfe1', './HelloComponent').then(m => m.HelloComponent),
  },
  {
    path: 'mfe-user',
    data: { breadcrumb: 'Originación de solicitudes', parent: '/home',  parentUrl: '/home' },
    children: [{
      path: '',
      data: { breadcrumb: 'Administrar de usuarios', parent: '/home',  parentUrl: '/home' },
      loadComponent: () =>
        loadRemoteModule('mfe-user', './UserAdministrationComponent').then(m => m.UserAdministrationComponent), // usa el export App
    }

    ],
  },
  {
    path: 'home',
    data: { breadcrumb: 'Originación de solicitudes' },
    component: BodyComponent
  },
];
