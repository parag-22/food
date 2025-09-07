import { Component,Input, OnInit } from '@angular/core';
import { Router} from '@angular/router';
import { Cart1Service } from '../cart1.service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {  

cartItemsCount: number = 0;  
  isMobileMenuOpen: boolean = false;

  navLinks = [
    { href: '/', label: 'Home' },
    { href: '/restaurants', label: 'Restaurants' },
    { href: '/menu', label: 'Menu' },
    { href: '/offers', label: 'Offers' },
    { href: '/help', label: 'Help' }
  ];

  constructor(private router: Router,private cart1Service:Cart1Service) {}
ngOnInit(): void {
    this.cart1Service.cartItems$.subscribe(items => {
      this.cartItemsCount = items.length;
    });
  }

  isActive(path: string): boolean {
    return this.router.url === path;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }
}

