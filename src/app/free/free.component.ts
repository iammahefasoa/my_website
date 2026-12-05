import { Component } from '@angular/core';

@Component({
  selector: 'app-free',
  templateUrl: './free.component.html',
  styleUrls: ['./free.component.scss'],
})
export class FreeComponent {
  email: string = '';
  selectedDeck: string = '';

  getDeck() {
    if (!this.email || !this.selectedDeck) return;

    console.log('Email:', this.email);
    console.log('Deck:', this.selectedDeck);

    alert('Your free deck will be sent soon!');

    this.email = '';
    this.selectedDeck = '';
  }
}
