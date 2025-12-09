import { Routes } from '@angular/router';
import { UserAdministrationComponent } from './presentation/features/user-administration/user-administration';

export const routes: Routes = [
  {
    path: '',
    component: UserAdministrationComponent,
    data: {
      breadcrumb: 'Administrar usuarios',
      parentBreadcrumb: 'Originación de solicitudes',
      parentUrl: '/home'
    },
  },
];