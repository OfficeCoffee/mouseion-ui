import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { WordDto } from '../../../../shared/models/backend-dtos.interface';
import { WordService } from '../../../../services/words.service';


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

  readonly displayedColumns = [
    'word',
    'definition',
    'origin',
    'edit',
    'delete'
  ];

  readonly wordSignal = toSignal(
    this.wordService.getAllWords().pipe(
      catchError(err => {
        console.error('Failed to load recent words:', err);
        return of<WordDto[]>([]);
      })
    ),
    { initialValue: [] }
  );
}