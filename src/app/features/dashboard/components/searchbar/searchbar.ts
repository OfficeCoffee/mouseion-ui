import { Component, inject } from '@angular/core';
import { WordStore } from '../../../../services/stores/word.store';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-searchbar',
  styleUrl: './searchbar.scss',
  templateUrl: './searchbar.html',
})
export class Searchbar {
  private store = inject(WordStore);
  private router = inject(Router);

  search(input: string){
    this.store.loadSearchedWords(input.trim());
    this.router.navigate(['/view-words-results']);
  }
}
