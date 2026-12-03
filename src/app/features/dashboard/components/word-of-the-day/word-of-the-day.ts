import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { WordDto } from '../../../../shared/models/backend-dtos.interface';
import { WordService } from '../../../../services/words.service';
import { Router } from '@angular/router';




@Component({
  imports: [MatTableModule, MatButtonModule],
  selector: 'app-word-of-the-day',
  styleUrl: './word-of-the-day.scss',
  templateUrl: './word-of-the-day.html',
})
export class WordOfTheDay {
  private readonly wordService = inject(WordService);


  readonly wordSignal = toSignal(
    this.wordService.getRandomWord().pipe(
      catchError(err => {
        console.error('Failed to load recent words:', err);
        return of<WordDto[]>([]);
      })
    ),
    { initialValue: [] }
  );
}
