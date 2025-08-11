import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'gestion-produit';
  searchTerm: string = '';
  searchedTerm: string = '';

  onSearch(term: string) {
    this.searchedTerm = term;
    this.searchTerm = term;
  }
}
