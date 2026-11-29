import { Injectable, signal } from "@angular/core";
import { ApiService } from "./api.service";
import { AddWordToDeckDto, DecksDto, DecksPutPostDto, WordInDeckDto } from "../shared/models";
import { catchError, map, Observable, throwError } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class DecksService {
  constructor(private readonly apiService: ApiService){}
  private readonly _decks = signal<DecksDto[]>([]);

  getAllDecks(): Observable<DecksDto[]>{
    return this.apiService.get<DecksDto[]>(`decks`).pipe(
        map(response => response.data),
        catchError((error: HttpErrorResponse) => {
            console.error("getAllDecks failed: ", error);
            return throwError(() => error);
        })
    );
  }

  getDeckById(deckId: number): Observable<DecksDto>{
    return this.apiService.get<DecksDto>(`decks/id/{id}`).pipe(
        map(response => response.data),
        catchError((error: HttpErrorResponse) => {
            console.error(`getDeckById failed with id ${deckId}: `, error);
            return throwError(() => error);
        })
    );
  }

  getDecksByName(deckName: string): Observable<DecksDto>{
    return this.apiService.get<DecksDto>(`decks/name/{name}`).pipe(
        map(response => response.data),
        catchError((error: HttpErrorResponse) => {
            console.error(`getDecksByName failed with name ${deckName}: `, error);
            return throwError(() => error);
        })
    );
  }

  getWordsInDeck(deckId: number): Observable<WordInDeckDto[]>{
    return this.apiService.get<WordInDeckDto[]>(`decks/{deckId}/words`).pipe(
        map(response => response.data),
        catchError((error: HttpErrorResponse) => {
            console.error(`getWordsInDeck failed with deck id {deckId}: `, error);
            return throwError(() => error);
        })
    );
  }

  createDeck(deck: DecksPutPostDto): Observable<DecksDto>{
    return this.apiService.post<DecksDto>(`decks/create`, deck).pipe(
        map(response => response.data),
        catchError((error: HttpErrorResponse) => {
            console.error('createDeck failed: ', error);
            return throwError(() => error);
        })
    );
  }

  addWordToDeck(dto: AddWordToDeckDto): Observable<void>{
    return this.apiService.post<void>(`decks/addWord`, dto).pipe(
        map(() => undefined),
        catchError((error: HttpErrorResponse) => {
            console.error(`addWordToDeck failed: `, error);
            return throwError(() => error);
        })
    );
  }

  updateDeck(deckId: number, deck: DecksPutPostDto): Observable<DecksDto> {
    return this.apiService.post<DecksDto>(`decks/${deckId}`, deck).pipe(
        map(response => response.data),
        catchError((error: HttpErrorResponse) => {
            console.error(`updateDeck failed: `, error);
            return throwError(() => error);
        })
    );
  }

  deleteDeck(deckId: number): Observable<void> {
    return this.apiService.delete(`decks/delete/{deckId}`).pipe(
        map(response => response.data),
        catchError((error: HttpErrorResponse) => {
            console.error(`deleteDeck failed with deck id ${deckId}`);
            return throwError(() => error);
        })
    );
  }

  deleteWordFromDeck(deckId: number, wordId: number): Observable<void> {
    return this.apiService.delete(`decks/delete/${deckId}/word/${wordId}`).pipe(
        map(() => undefined),
        catchError((error: HttpErrorResponse) => {
            console.error(`deleteWordFromDeck failed with deck id ${deckId} and word id ${wordId}:`, error);
            return throwError(() => error);
        })
    );
  }
}