/**
 * TypeScript interfaces that mirror the Java Spring Boot API (mr-fixit-service).
 * Property names are camelCase to match JSON from the server.
 */


// --- Deck ----------------------------------------

export interface DecksDto {
    deckId: number;
    deckName: string;
    dateAdded: String;
}

export interface AddWordToDeckDto{
    word: string;
    origin: string;
    Definition: string;
    deckId: number;
}

export interface DecksPutPostDto {
    deckName: string;
}

export interface DeckRequestDto {
    deckName: string;
}

export interface AddWordToDeckDto {
    word: string;
    origin: string | null;
    definition: string;
    deckId: number;
}

// --- Words -----------------------------------------

export interface WordDto {
    wordId: number;
    word: string;
    origin: string | null;
    definition: string;
    dateAdded: string;
}

export interface CreateWordDto {
    raw_word: string;
    origin: string | null;
    definition: string;
}

// The id is passed in the url 
// so this only contains the values that are updatable 
export type UpdateWordDto = CreateWordDto;

export interface WordResponseDto extends CreateWordDto {
    id: number;
    dateAdded: string; // ISO string?
}

// --- WordsDeck -----------------------------------------

export interface DeckWordDto {
    deckId: number;
    wordId: number;
}

export interface AddWordToDeckDto {
    word: string;
    origin: string | null;
    definition: string;
    deckId: number;
}

export interface WordInDeckDto {
    wordId: number;
    word: string;
}