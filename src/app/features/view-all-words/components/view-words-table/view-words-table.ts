import { Component, computed } from '@angular/core';
import {MatListModule} from '@angular/material/list';
import { DestroyRef, inject, OnInit, signal } from '@angular/core';
import { WordService } from '../../../../services/words.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { WordDto } from '../../../../shared/models';
import { WordStore } from '../../../../services/stores/word.store';

@Component({
  imports: [MatListModule],
  selector: 'app-view-words-table',
  styleUrl: './view-words-table.scss',
  templateUrl: './view-words-table.html',
})
export class ViewWordsTable implements OnInit {
  private readonly destroyRef = inject(DestroyRef)
  
  private store = inject(WordStore);
  readonly words = this.store.visibleWords;

  ngOnInit(): void {
    this.store.loadAllWords();
  }
}
