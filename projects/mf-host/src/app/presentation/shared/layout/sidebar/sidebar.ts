import { Component, computed, inject, OnInit, WritableSignal } from '@angular/core';
import { user, counter, theme, increment } from '@shared/state';
import { RouterModule } from '@angular/router';
import { SideBarAnimationState } from '../../../core/menu/sidebar-animation-state';
import { ButtonSiderbar } from '../../components/button-siderbar/button-siderbar';
import { MenuItem } from 'projects/mf-host/src/app/domain/models/menu';
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, ButtonSiderbar],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class SidebarComponent implements OnInit {
  readonly user = user;
  readonly counter = counter;
  readonly theme = theme;
  sideBarAnimationState = inject(SideBarAnimationState)
  readonly menuData: MenuItem[] = [
    {
      id: 0,
      appId: 100,
      parentId: null,
      codeMenu: 'ORIG',
      isFinal: 0,
      isLink: 0,
      label: 'Originación de solicitudes',
      description: 'Creá, visualizá y gestioná solicitudes.',
      order: 1,
      section: 0,
      url: 'home',
      urlLink: null,
      iconCodeMenu: 'assets/icons/originacion.svg',
      optionName: null,
      type: 0,
      statusId: 1,
    },
       {
      id: 1,
      appId: 100,
      parentId: null,
      codeMenu: 'ORIG',
      isFinal: 1,
      isLink: 1,
      label: 'Administración de usuarios',
      description: 'Asigná los canales y PDV a los usuarios.',
      order: 1,
      section: 0,
      url: '/mfe1',
      urlLink: null,
      iconCodeMenu: 'assets/icons/profile-user-menu.svg',
      optionName: null,
      type: 0,
      statusId: 1,
    },
    {
      id: 2,
      appId: 100,
      parentId: null,
      codeMenu: 'USERS',
      isFinal: 2,
      isLink: 2,
      label: 'Administración de usuarios',
      description: 'Gestiona los usuarios y sus canales.',
      order: 2,
      section: 0,
      url: '/mfe-user',
      urlLink: null,
      iconCodeMenu: 'assets/icons/usuarios.svg',
      optionName: null,
      type: 0,
      statusId: 1,
    },
  ];

  isExpanded: WritableSignal<boolean> = this.sideBarAnimationState.isExpanded;


  readonly greeting = computed(() => {
    const u = this.user();
    return `Hola ${u?.name ?? 'Anónimo'}`;
  });

  inc() { increment(); }

  ngOnInit() {
    console.log('SidebarComponent initialized', this.user(), this.counter(), this.theme());
  }
}
