import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { PopupService } from '../../../../services/popup.service';
import { WordStore } from '../../../../services/stores/word.store';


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
  private router = inject(Router);

  popup = inject(PopupService);

  readonly wordSignal = this.store.recentWords;

  readonly displayedColumns = [
    'word',
    'definition',
    'origin',
    'edit'
  ];

  constructor() {
    this.store.loadRecentWords();
  }

  viewAll() {
    this.router.navigate(['/view-words-page']);
  }
}