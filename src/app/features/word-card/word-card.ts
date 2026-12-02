import { Component, inject, input, signal } from '@angular/core';
import { WordDto, WordResponseDto } from '../../shared/models/backend-dtos.interface';
import { WordStore } from '../../services/stores/word.store';
import { PopupService } from '../../services/popup.service';
import { ConfirmDialogData } from '../../confirm-popup.ts/confirm-popup.ts';
import { ConfirmDialogService } from '../../services/confirm-dialog.service';

@Component({
  imports: [],
  selector: 'app-word-card',
  styleUrl: './word-card.scss',
  templateUrl: './word-card.html',
})
export class WordCard {
  private store = inject(WordStore);
  readonly word = input.required<WordDto>();

  private confirmDialogService = inject(ConfirmDialogService);
  
  popup = inject(PopupService);

  deleting = signal(false);

  onDeleteClick() {
    const options: ConfirmDialogData = {
      title: 'Delete word?',
      message: `This will permanently delete ${this.word().word}.`,
      confirmText: 'DELETE',
      cancelText: 'CANCEL',
    };

    this.confirmDialogService.open(options);
    this.confirmDialogService.confirmed().subscribe(confirmed => {
      if (!confirmed) return;

      const mockDeckId = 1;
      this.deleting.set(true);

      this.store.deleteWordFromDeck(mockDeckId, this.word().wordId).subscribe({
        next: () => this.deleting.set(false),
        error: () => this.deleting.set(false),
      });
    });
  }
}