import { Component, inject, input, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, take } from 'rxjs';
import { WordDto } from '../../../../shared/models/backend-dtos.interface';
import { WordService } from '../../../../services/words.service';
import { Router } from '@angular/router';
import { PopupService } from '../../../../services/popup.service';
import { WordStore } from '../../../../services/stores/word.store';
import { ConfirmDialogService } from '../../../../services/confirm-dialog.service';
import { ConfirmDialogData } from '../../../../confirm-popup.ts/confirm-popup';


@Component({
  imports: [
    MatTableModule,
    MatButtonModule
  ],
  selector: 'app-words-table',
  styleUrl: './words-table.scss',
  templateUrl: './words-table.html',
})
export class WordsTable {
  private store = inject(WordStore);

  private readonly wordService = inject(WordService);
  private router = inject(Router);

  private confirmDialogService = inject(ConfirmDialogService);
  popup = inject(PopupService);

  readonly wordSignal = this.store.recentWords;

  readonly displayedColumns = [
    'word',
    'definition',
    'origin',
    'edit'
  ];

  deleting = signal(false);

  constructor() {
    this.store.loadRecentWords();
  }

  onDeleteClick(word: WordDto) {
    const options: ConfirmDialogData = {
      title: 'Delete word?',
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

  viewAll() {
    this.router.navigate(['/view-words-page']);
  }
}