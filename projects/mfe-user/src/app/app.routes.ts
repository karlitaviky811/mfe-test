import { Routes } from '@angular/router';
import { UserAdministrationComponent } from './presentation/features/user-administration/user-administration';

export const routes: Routes = [
    {path: 'mfe-user', 
    
        component: UserAdministrationComponent, data: { breadcrumb: 'User Administration',    parent: '/' }},
];
