import { Component, inject, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, take } from 'rxjs';
import { WordDto } from '../../../../shared/models/backend-dtos.interface';
import { WordService } from '../../../../services/words.service';
import { ConfirmDialogData } from '../../../../confirm-popup.ts/confirm-popup';
import { WordStore } from '../../../../services/stores/word.store';
import { ConfirmDialogService } from '../../../../services/confirm-dialog.service';
import { PopupService } from '../../../../services/popup.service';


@Component({
  imports: [
    MatTableModule,
    MatButtonModule
  ],
  selector: 'app-view-words-table',
  styleUrl: './view-words-table.scss',
  templateUrl: './view-words-table.html',
})
export class ViewWordsTable {
  private readonly wordService = inject(WordService);

  private store = inject(WordStore);

  private confirmDialogService = inject(ConfirmDialogService);
  popup = inject(PopupService);

  readonly displayedColumns = [
    'word',
    'definition',
    'origin',
    'edit',
    'delete'
  ];

  readonly wordSignal = this.store.words;

  constructor() {
    this.store.loadAllWords();
  }

  deleting = signal(false);

  onDeleteClick(word: WordDto) {
    const options: ConfirmDialogData = {
      title: `Are you sure you want to delete ${word.word}?`,
      message: `This will permanently delete ${word.word}.`,
      confirmText: 'DELETE',
      cancelText: 'CANCEL',
    };

    this.confirmDialogService.open(options);
    this.confirmDialogService.confirmed().pipe(take(1)).subscribe(confirmed => {
      if (!confirmed) return;

      const mockDeckId = 1;
      this.deleting.set(true);

      this.store.deleteWordFromDeck(mockDeckId, word.wordId).subscribe({
        next: () => this.deleting.set(false),
        error: () => this.deleting.set(false),
      });
    });
  }
}