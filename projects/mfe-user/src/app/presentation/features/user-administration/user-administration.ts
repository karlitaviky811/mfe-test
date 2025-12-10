import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SharedBreadcrumbComponent, SharedTableComponent, SharedTableColumn } from '@shared/ui';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
@Component({
  selector: 'app-user-administration',
  imports: [SharedBreadcrumbComponent, SharedTableComponent, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSlideToggleModule],
  templateUrl: './user-administration.html',
  styleUrl: './user-administration.scss',
})
export class UserAdministrationComponent {
  readonly caption = 'Listado de usuarios';
  readonly router = inject(Router);
  readonly emptyState = 'No hay usuarios registrados';
  readonly columns: SharedTableColumn<any>[] = [
    { key: 'status', header: 'Estado', align: 'end', width: '80px' },
    { key: 'id', header: 'Identificación' },
    {
      key: 'name',
      header: 'Nombre Completo',
      align: 'end',
      cell: (row) => row.weight.toFixed(4),
    },
    {
      key: 'user',
      header: 'Usuario',
      align: 'end',
      cell: (row) => row.weight.toFixed(4),
    },
    { key: 'symbol', header: 'Símbolo', align: 'center', width: '120px' },
  ];

  readonly data = USER_DATA;


  navigateTo(url: string): void {
    // Implement navigation logic here, e.g., using Angular Router
    console.log(`Navigating to: ${url}`);
    this.router.navigate([url]);
  }
}

export interface PeriodicElement extends Record<string, unknown> {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

const USER_DATA: any[] = [
  { status:  true, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  { status: false, name: 'Helium', weight: 4.0026, symbol: 'He' },
  { status: false, name: 'Lithium', weight: 6.941, symbol: 'Li' },
  { status: false, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
  { status: false, name: 'Boron', weight: 10.811, symbol: 'B' },
  { status: false, name: 'Carbon', weight: 12.0107, symbol: 'C' },
  { status: false, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
  { status: false, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
  { status: true, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
  { status: true, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
  { status: false, name: 'Sodium', weight: 22.9897, symbol: 'Na' },
  { status: true, name: 'Magnesium', weight: 24.305, symbol: 'Mg' },
  { status: false, name: 'Aluminum', weight: 26.9815, symbol: 'Al' },
  { status: true, name: 'Silicon', weight: 28.0855, symbol: 'Si' },
  { status: false, name: 'Phosphorus', weight: 30.9738, symbol: 'P' },
  { status: true, name: 'Sulfur', weight: 32.065, symbol: 'S' },
  { status: false, name: 'Chlorine', weight: 35.453, symbol: 'Cl' },
  { status: true, name: 'Argon', weight: 39.948, symbol: 'Ar' },
  { status: false, name: 'Potassium', weight: 39.0983, symbol: 'K' },
  { status: false, name: 'Calcium', weight: 40.078, symbol: 'Ca' },
];