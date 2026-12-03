import { Component, HostListener, Inject, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

//Fill these in when calling a confirm popup
export interface ConfirmDialogData{
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

@Component({
  imports: [MatDialogModule, MatButtonModule],
  selector: 'app-confirm-popup.ts',
  styleUrl: './confirm-popup.ts.scss',
  templateUrl: './confirm-popup.ts.html',
})
export class ConfirmPopup {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData,
    private mdDialogRef: MatDialogRef<ConfirmPopup>
  ) {}

  public close(value: boolean){
    this.mdDialogRef.close(value);
  }

  public cancel(){
    this.close(false);
  }

  public confirm(){
    this.close(true);
  }

  @HostListener('keydown.esc')
    public onEsc() {
      this.close(false);
    }
}
