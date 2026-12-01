import { Component, inject } from '@angular/core';
import { WordCard } from '../word-card/word-card';
import { PopupService } from '../../services/popup.service';
import { WordStore } from '../../services/stores/word.store';

@Component({
  imports: [WordCard],
  selector: 'app-word-list',
  styleUrl: './word-list.scss',
  templateUrl: './word-list.html',
})
export class WordList {
  private store = inject(WordStore);
  readonly words = this.store.words;
  
  popup = inject(PopupService);

  ngOnInit(){
    this.store.loadAllWords();
  }
}