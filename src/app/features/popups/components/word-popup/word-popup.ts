import { Component, model, input, output, linkedSignal, computed, inject, effect, signal } from '@angular/core';
import { Mode, PopupService } from '../../../../services/popup.service';
import { WordDto } from '../../../../shared/models/backend-dtos.interface';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WordService } from '../../../../services/words.service';
import { DecksService } from '../../../../services/decks.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-popup',
  styleUrl: './word-popup.scss',
  templateUrl: './word-popup.html',
})
export class Popup {
  private popup = inject(PopupService);
  private wordService = inject(WordService);
  private deckService = inject(DecksService);

  private fb = inject(FormBuilder);
  
  saving = signal(false);

  form = this.fb.nonNullable.group({
    word: ['', Validators.required],
    origin: [''],
    definition: ['', Validators.required],
  });

  // Values calculated from other signals
  mode = computed(() => this.popup.state()?.mode ?? 'add');
  wordDto = computed(() => this.popup.state()?.word);

  constructor() {
    effect(() => {
      const baseWord = this.wordDto();

      if(this.mode() === 'add' || !baseWord) {
        this.form.reset({ word: '', origin: '', definition: '' });
      } else {
        this.form.reset({ ...baseWord, origin: baseWord.origin ?? '' });
      }

      if (this.mode() === 'view') {
        this.form.disable();
      } else {
        this.form.enable();
      }
    });
  }

  private buildWordToAdd(){
    const rawWord = this.form.getRawValue();
    return { ...rawWord, origin: rawWord.origin.trim(), definition: rawWord.definition.trim(), deckId: 1}; //Setting deckId to 1 because we don't have deck logic.
  }

  private buildWordToUpdate(){
    const rawWord = this.form.getRawValue();
    return { ...rawWord, origin: rawWord.origin.trim(), definition: rawWord.definition.trim()};
  }

  close() {
    this.popup.close();
  }

  setMode(mode: Mode){
    console.log("Changing mode to ", mode);
    this.popup.setMode(mode);
  }

  add() {
    console.log("hit 1!")
    if(this.form.invalid) return;

    this.saving.set(true);
    this.deckService.addWordToDeck(this.buildWordToAdd()).subscribe({
      next: () => this.popup.close,
      error: () => this.saving.set(false),
    })
  }

  update(){
    const original = this.wordDto();
    
    if (this.form.invalid || !original) return;

    this.saving.set(true);

    this.wordService.updateWord(original.wordId, this.buildWordToUpdate()).subscribe({
      next: () => this.popup.close(),
      error: () => this.saving.set(false),
    });
  }
}
