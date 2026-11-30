import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { WordDto } from '../../../../shared/models/backend-dtos.interface';
import { WordService } from '../../../../services/words.service';


@Component({
  imports: [],
  selector: 'app-words-table',
  styleUrl: './words-table.scss',
  templateUrl: './words-table.html',
})
export class WordsTable {
  private readonly wordService = inject(WordService);

  readonly wordSignal = toSignal(
    this.wordService.getTenWordsByDate().pipe(
      catchError(err => {
        console.error('Failed to load recent words:', err);
        return of<WordDto[]>([]);
      })
    ),
    { initialValue: [] }
  );
}


// @Component({
//   imports: [],
//   selector: 'app-words-table',
//   styleUrl: './words-table.scss',
//   templateUrl: './words-table.html',
// })
// export class WordsTable implements OnInit{
//   private readonly destroyRef = inject(DestroyRef)
//   private readonly wordService = inject(WordService);
//   readonly wordSignal = signal<WordDto[]>([]);

//   ngOnInit(): void {
//     this.loadWords();
//   }

//   private loadWords(): void{
//     this.wordService
//     .getTenWordsByDate()
//     .pipe(takeUntilDestroyed(this.destroyRef))
//     .subscribe({
//       next: words => {
//         this.wordSignal.set([...words])
//       }
//     })
//   }