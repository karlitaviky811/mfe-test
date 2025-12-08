import { Component, input, output } from '@angular/core';
import { CardMenuItem } from 'projects/mf-host/src/app/domain/models/card-menu';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-card-menu',
  imports: [RouterLink],
  templateUrl: './card-menu.html',
  styleUrl: './card-menu.scss',
})
export class CardMenu {
  cardItem = input.required<CardMenuItem>();
  cardEvent = output<void>();
  onCardClick() {
    console.log(`Card ${this.cardItem().title} clicked`);
    this.cardEvent.emit();
  }
}
