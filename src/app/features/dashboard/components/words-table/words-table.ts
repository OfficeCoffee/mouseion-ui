import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { WordDto } from '../../../../shared/models/backend-dtos.interface';
import { WordService } from '../../../../services/words.service';
import { Router } from '@angular/router';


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
  private readonly wordService = inject(WordService);
  private router = inject(Router);

  readonly displayedColumns = [
    'word',
    'definition',
    'origin',
    'edit'
  ];

  readonly wordSignal = toSignal(
    this.wordService.getTenWordsByDate().pipe(
      catchError(err => {
        console.error('Failed to load recent words:', err);
        return of<WordDto[]>([]);
      })
    ),
    { initialValue: [] }
  );

  viewAll(){
    this.router.navigate(['/view-words-page']);
  }
}