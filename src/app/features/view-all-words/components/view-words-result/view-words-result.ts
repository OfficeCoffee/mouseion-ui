import { Component } from '@angular/core';
import {MatListModule} from '@angular/material/list';
import { DestroyRef, inject, OnInit, signal } from '@angular/core';
import { WordService } from '../../../../services/words.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { WordDto } from '../../../../shared/models';
import {Searchbar} from '../../../dashboard/components/searchbar/searchbar';
import { WordStore } from '../../../../services/stores/word.store';

@Component({
  imports: [MatListModule],
  selector: 'app-view-words-result',
  styleUrl: './view-words-result.scss',
  templateUrl: './view-words-result.html',
})
export class ViewWordsResult implements OnInit {
  private readonly destroyRef = inject(DestroyRef)
  
  private store = inject(WordStore);
  readonly words = this.store.visibleWords;

  ngOnInit(): void {
    this.store.loadAllWords();
  }
}
