import { Component, inject, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { WordStore } from '../../../../services/stores/word.store';
import { PopupService } from '../../../../services/popup.service';
import { ConfirmDialogService } from '../../../../services/confirm-dialog.service';
import { WordDto } from '../../../../shared/models';
import { ConfirmDialogData } from '../../../../confirm-popup.ts/confirm-popup';
import { take } from 'rxjs';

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
  
  private confirmDialogService = inject(ConfirmDialogService);
  popup = inject(PopupService);

  readonly displayedColumns = [
    'word',
    'definition',
    'origin',
    'edit',
    'delete'
  ];

  ngOnInit(): void {
    this.store.loadAllWords();
  }

  readonly wordSignal = this.store.visibleWords;

  constructor() {
    this.store.searchedWords();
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
