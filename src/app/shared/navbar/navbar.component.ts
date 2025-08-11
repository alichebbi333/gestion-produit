import { Component } from '@angular/core';
import { SearchService } from '../../core/services/search.service';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  searchTerm: string = '';
  isAdmin: boolean = false;

  constructor(private searchService: SearchService, private router: Router) {
    this.isAdmin = localStorage.getItem('isAdmin') === 'true';
    window.addEventListener('storage', () => {
      this.isAdmin = localStorage.getItem('isAdmin') === 'true';
    });
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isAdmin = localStorage.getItem('isAdmin') === 'true';
      }
    });
  }

  onSearchInputChange(value: string) {
    this.searchService.setSearchTerm(value);
  }

  logout() {
    localStorage.removeItem('isAdmin');
    this.isAdmin = false;
    this.router.navigate(['/']);
  }
}
