import {Component, inject} from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {VehiculoService} from '../../services/vehiculo-service';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatError, MatFormField, MatHint} from '@angular/material/form-field';
import {MatLabel} from '@angular/material/form-field';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatInput, MatInputModule} from '@angular/material/input';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from '@angular/material/datepicker';
import {MatButton} from '@angular/material/button';
import {MatNativeDateModule} from '@angular/material/core';
import {MatCard, MatCardContent, MatCardTitle} from '@angular/material/card';

@Component({
  selector: 'app-registrar',
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatError,
    MatInput,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepicker,
    MatInputModule,//add
    MatDatepickerModule, // add
    MatNativeDateModule, // add
    MatButton,
    RouterLink,
    MatOption,
    MatCardTitle,
    MatCard,
    MatCardContent,
  ],
  templateUrl: './registrar.html',
  styleUrl: './registrar.css',
})
export class Registrar {
  private fb = inject(FormBuilder);
  private vehiculoService = inject(VehiculoService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  form: FormGroup;
  marcas = ['TOYOTA', 'PEUGEOT', 'KIA'];
  constructor() {
    this.form = this.fb.group({
      marca: ['', Validators.required],
      modelo: ['', [Validators.required, Validators.pattern(/^[A-Z]{3}-\d{3}$/)]],
      kilometraje: [null, [Validators.required, Validators.min(0)]],
      descripcion_servicio: ['', Validators.required],
      fecha_ingreso: ['', Validators.required],
      fecha_salida: ['', Validators.required]
    }, {
      validators: [this.validarFechas]
    });
  }
  validarFechas(control: AbstractControl) {
    const ingreso = control.get('fecha_ingreso')?.value;
    const salida = control.get('fecha_salida')?.value;
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    if (ingreso && new Date(ingreso) >= hoy) {
      control.get('fecha_ingreso')?.setErrors({ fechaFutura: true });
    }
    if (ingreso && salida && new Date(ingreso) >= new Date(salida)) {
      control.get('fecha_salida')?.setErrors({ fechaInvalida: true });
    }
    return null;
  }
  onSubmit(): void {
    if (this.form.valid) {
      const vehiculo =this.form.value;

      this.vehiculoService.registrar(vehiculo).subscribe({
        next: () => {
          this.snackBar.open('Vehículo registrado', 'OK', { duration: 3000 });
          this.router.navigate(['listar'], { replaceUrl: true });
        },
        error: (err) => {
          this.snackBar.open(err.error || 'Error al registrar', 'Cerrar', { duration: 4000 });
        }
      });
    }
  }
  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }
}
