import { inject, Injectable, signal } from "@angular/core";
import { WordService } from "../words.service";
import { UpdateWordDto, WordDto } from "../../shared/models";
import { tap } from "rxjs";
import { DecksService } from "../decks.service";

@Injectable({providedIn: 'root'})
export class WordStore{
    private wordApi = inject(WordService);
    private deckApi = inject(DecksService);

    private readonly _words = signal<WordDto[]>([]);
    readonly words = this._words.asReadonly();

    private readonly _searchedWord = signal<WordDto[]>([]);
    readonly searchedWords = this._searchedWord.asReadonly();

    loadAllWords(){
        this.wordApi.getAllWords().subscribe(list => this._words.set(list));
    }

    loadSearchedWords(word: string){
        this.wordApi.getWordByName(word).subscribe(list => this._searchedWord.set(list));
    }

    updateWord(wordId: number, updateWordDto: UpdateWordDto) {
        return this.wordApi.updateWord(wordId, updateWordDto).pipe(
            tap(() => this.loadAllWords())
        );
    }

    //TODO: This should be moved into a deck.store.ts
    //Leaving it here for now to prove delete works
    deleteWordFromDeck(deckId: number, wordId: number){
        return this.deckApi.deleteWordFromDeck(1, wordId).pipe(
            tap(() => this.loadAllWords())
        );
    }
}