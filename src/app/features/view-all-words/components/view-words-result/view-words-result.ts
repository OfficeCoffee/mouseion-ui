import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { WordStore } from '../../../../services/stores/word.store';

@Component({
  imports: [
    MatTableModule,
    MatButtonModule
  ],  
  selector: 'app-view-words-result',
  styleUrl: './view-words-result.scss',
  templateUrl: './view-words-result.html',
})

export class ViewWordsResult {  
  private store = inject(WordStore);
  readonly words = this.store.visibleWords;

  readonly displayedColumns = [
    'word',
    'definition',
    'origin',
    'edit',
    'delete'
  ];

  ngOnInit(): void {
    this.store.clearSearch();
    this.store.loadAllWords();
  }
}
