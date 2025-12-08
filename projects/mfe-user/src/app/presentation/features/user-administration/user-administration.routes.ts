import { Routes } from '@angular/router';
import { UserAdministrationComponent } from './user-administration';

export const routes: Routes = [
    {path: '', 
        component: UserAdministrationComponent, data: { breadcrumb: 'User Administration', parent: 'Home' }},
];
