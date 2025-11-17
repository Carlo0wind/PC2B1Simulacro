import {Component, inject} from '@angular/core';
import {MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle} from "@angular/material/dialog";
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-eliminar',
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatButton
  ],
  templateUrl: './eliminar.html',
  styleUrl: './eliminar.css',
})
export class Eliminar {
  private dialogRef = inject(MatDialogRef<Eliminar>);
  confirmar(): void {
    this.dialogRef.close(true);
  }
  cancelar(): void {
    this.dialogRef.close(false);
  }
}
