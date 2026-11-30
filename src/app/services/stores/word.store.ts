import { inject, Injectable, signal } from "@angular/core";
import { WordService } from "../words.service";
import { UpdateWordDto, WordDto } from "../../shared/models";
import { tap } from "rxjs";

@Injectable({providedIn: 'root'})
export class WordStore{
    private wordApi = inject(WordService);

    private readonly _words = signal<WordDto[]>([]);
    readonly words = this._words.asReadonly();

    loadAllWords(){
        this.wordApi.getAllWords().subscribe(list => this._words.set(list));
    }

    updateWord(wordId: number, updateWordDto: UpdateWordDto) {
        return this.wordApi.updateWord(wordId, updateWordDto).pipe(
            tap(() => this.loadAllWords())
        );
    }
}