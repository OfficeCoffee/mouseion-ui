import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-searchbar',
  styleUrl: './searchbar.scss',
  templateUrl: './searchbar.html',
})
export class Searchbar {
  searchResult: string = "";
  search(textInSearchbar: string) {
    this.searchResult = textInSearchbar;
  }
}
