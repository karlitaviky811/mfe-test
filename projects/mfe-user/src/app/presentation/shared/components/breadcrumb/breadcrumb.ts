import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-breadcrumb',
  imports: [],
  templateUrl: './breadcrumb.html',
  styleUrl: './breadcrumb.scss',
})
export class Breadcrumb implements OnInit {
  readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);

  readonly parentRoute: string = this.route.parent?.snapshot.data['breadcrumb'];
  readonly parentUrl: string = this.route.parent?.snapshot.data['parent'];
  readonly activatedRoute: string = this.route.snapshot.data['breadcrumb'];

  navigateToParent(): void {
    console.log('Navigating to parent route:', this.parentRoute);
    console.log('Current activated route:', this.route);
    this.router.navigateByUrl(this.parentUrl);
  }

  ngOnInit(): void {
    console.log('Breadcrumb initialized with parent route:', this.parentRoute, 'and activated route:', this.activatedRoute);
  }

}
