import { computed, inject, Injectable, signal } from "@angular/core";
import { WordService } from "../words.service";
import { UpdateWordDto, WordDto } from "../../shared/models";
import { catchError, of, tap } from "rxjs";
import { DecksService } from "../decks.service";

@Injectable({providedIn: 'root'})
export class WordStore{
    private wordApi = inject(WordService);
    private deckApi = inject(DecksService);

    private readonly _words = signal<WordDto[]>([]);
    readonly words = this._words.asReadonly();

    private readonly _searchedWord = signal<WordDto[]>([]);
    readonly searchedWords = this._searchedWord.asReadonly();

    private readonly _recentWords = signal<WordDto[]>([]);
    readonly recentWords = this._recentWords.asReadonly();

    private readonly _query = signal('');
    //Displays either the search results or all words
    readonly visibleWords = computed(() =>
    this._query() ? this._searchedWord() : this.words()
    );

    loadAllWords(){
        this.wordApi.getAllWords().subscribe(list => this._words.set(list));
    }

    loadSearchedWords(word: string){
        this._query.set(word);
        if (!word) {
            this._searchedWord.set([]);
            return;
        }

        this.wordApi.getWordByName(word).subscribe({
            next: list => {
                console.log('hit 1: ', list);
                this._searchedWord.set(list);
            },
            error: err => {
                console.log('hit 2: ', err)
                this._searchedWord.set([]);
            }
        });
    }

    loadRecentWords() {
        this.wordApi.getTenWordsByDate().pipe(
            catchError(err => {
            console.error('Failed to load recent words:', err);
            return of<WordDto[]>([]);
        })
        ).subscribe(list => this._recentWords.set(list));
    }

    updateWord(wordId: number, updateWordDto: UpdateWordDto) {
        return this.wordApi.updateWord(wordId, updateWordDto).pipe(
            tap(() => {
                this.loadAllWords();
                this.loadRecentWords();

                if (this._query()) {
                    this.loadSearchedWords(this._query());
                }
            })
        );
    }

    //TODO: This should be moved into a deck.store.ts
    //Leaving it here for now to prove delete works
    deleteWordFromDeck(deckId: number, wordId: number) {
        return this.deckApi.deleteWordFromDeck(1, wordId).pipe(
            tap(() => {
                this._recentWords.update(list => list.filter(w => w.wordId !== wordId));
                this._words.update(list => list.filter(w => w.wordId !== wordId));
                this._searchedWord.update(list => list.filter(w => w.wordId !== wordId));


                this.loadAllWords();
                this.loadRecentWords();

                //Syncs with the backend so we don't get bugs :D!
                if (this._query()) {
                    this.loadSearchedWords(this._query());
                }
            })
        );
    }

    clearSearch(): void {
        this._query.set('');
        this._searchedWord.set([]);
    }
}