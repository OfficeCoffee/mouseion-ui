import { Injectable } from "@angular/core";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { ConfirmDialogData, ConfirmPopup } from "../confirm-popup.ts/confirm-popup.ts";
import { map, Observable, take } from "rxjs";

@Injectable({providedIn: 'root'})
export class ConfirmDialogService {
    constructor(private dialog: MatDialog) {}

    dialogRef!: MatDialogRef<ConfirmPopup>;

    public open(options: ConfirmDialogData) {
    this.dialogRef = this.dialog.open(ConfirmPopup, {
        data: {
            title: options.title,
            message: options.message,
            confirmText: options.confirmText,
            cancelText: options.cancelText,
        },
    });
    }

    public confirmed(): Observable<Boolean> {
        return this.dialogRef.afterClosed().pipe(take(1), map(res => {
            return res;
        }));
    }
}