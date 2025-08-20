import { Component,HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  
  isHeaderFixed = false;
  isMenuOpen = false;


  // Listen to window scroll event
  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isHeaderFixed = scrollTop > 50; // threshold (50px) before adding class
  }
   toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
