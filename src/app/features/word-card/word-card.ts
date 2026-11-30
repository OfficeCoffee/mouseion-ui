import { Component, inject, input, signal } from '@angular/core';
import { WordDto, WordResponseDto } from '../../shared/models/backend-dtos.interface';
import { WordStore } from '../../services/stores/word.store';
import { PopupService } from '../../services/popup.service';

@Component({
  imports: [],
  selector: 'app-word-card',
  styleUrl: './word-card.scss',
  templateUrl: './word-card.html',
})
export class WordCard {
  private store = inject(WordStore);
  readonly word = input.required<WordDto>();
  
  popup = inject(PopupService);

  deleting = signal(false);

  delete() {
    const mockDeckId = 1;
    this.deleting.set(true);

    this.store.deleteWordFromDeck(mockDeckId, this.word().wordId).subscribe({
      next: () => this.deleting.set(false),
      error: () => this.deleting.set(false),
    });
  }
}