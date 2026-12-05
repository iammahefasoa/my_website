import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent {
  menuOpen = false;
  closeMenu() {
    this.menuOpen = false;
  }
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;

    // If menu is closed, do nothing
    if (!this.menuOpen) return;

    // If the click was inside the nav-container, ignore
    const navContainer = document.querySelector('.nav-container');
    if (navContainer?.contains(target)) return;

    // Otherwise, close the menu
    this.menuOpen = false;
  }
}
