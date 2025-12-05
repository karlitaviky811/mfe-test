import { Component, computed, OnInit } from '@angular/core';
import { user, counter, theme, increment } from '@shared/state';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class SidebarComponent implements OnInit {
  readonly user = user;
  readonly counter = counter;
  readonly theme = theme;


  readonly greeting = computed(() => {
    const u = this.user();
    return `Hola ${u?.name ?? 'Anónimo'}`;
  });

  inc() { increment(); }

  ngOnInit() {
    console.log('SidebarComponent initialized', this.user(), this.counter(), this.theme());
  }
}
