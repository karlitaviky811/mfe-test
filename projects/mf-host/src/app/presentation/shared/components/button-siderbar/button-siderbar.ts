import { Component, inject, input, WritableSignal } from '@angular/core';
import { MenuItem } from 'projects/mf-host/src/app/domain/models/menu';
import { MenuState } from '../../../core/menu/menu-state';
import { MatIcon } from '@angular/material/icon';
import { SideBarAnimationState } from '../../../core/menu/sidebar-animation-state';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-button-siderbar',
  imports: [
    MatIcon,
    RouterLink,
    RouterLinkActive],
  templateUrl: './button-siderbar.html',
  styleUrl: './button-siderbar.scss',
})
export class ButtonSiderbar {
  sideBarAnimationState = inject(SideBarAnimationState)
  menuItem = input.required<MenuItem>();
  menuState = inject(MenuState);
  isExpanded: WritableSignal<boolean> = this.sideBarAnimationState.isExpanded;

  activateMenuTitle(title: string) {
    this.menuState.setMenuItem(this.menuItem());
    this.menuState.setActiveMenuTitle(title);
  }

}
