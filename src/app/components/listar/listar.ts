import {Component, inject, ViewChild} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef,
  MatTable, MatTableDataSource
} from '@angular/material/table';
import {MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatPaginator} from '@angular/material/paginator';
import {MatDialog} from '@angular/material/dialog';
import {MatSnackBar} from '@angular/material/snack-bar';
import {VehiculoService} from '../../services/vehiculo-service';
import {Vehiculo} from '../../model/vehiculo';
import {Eliminar} from '../eliminar/eliminar';
import {DatePipe, DecimalPipe} from '@angular/common';
import {MatTooltip} from '@angular/material/tooltip';

@Component({
  selector: 'app-listar',
  imports: [
    MatTable,
    MatHeaderCell,
    MatHeaderCellDef,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatIconButton,
    MatIcon,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatPaginator,
    DecimalPipe,
    DatePipe,
    MatTooltip
  ],
  templateUrl: './listar.html',
  styleUrl: './listar.css',
})
export class Listar {
  private vehiculoService = inject(VehiculoService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);
  dataSource = new MatTableDataSource<Vehiculo>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  displayedColumns: string[] = [
    'vehiculoId',
    'marca',
    'modelo',
    'kilometraje',
    'descripcion_servicio',
    'fecha_ingreso',
    'fecha_salida',
    'acciones'
  ];

  ngOnInit(): void {
    console.log('=== ngOnInit ejecutado ===');
    this.cargarVehiculos();
  }

  ngAfterViewInit(): void {
    console.log('=== ngAfterViewInit ejecutado ===');
    this.dataSource.paginator = this.paginator;
  }

  cargarVehiculos(): void {
    console.log('=== cargarVehiculos ejecutado ===');
    this.vehiculoService.listar().subscribe({
      next: (data) => {
        console.log('Datos recibidos:', data.length, 'registros');
        console.log('dataSource.data ANTES:', this.dataSource.data.length);
        this.dataSource.data = data; // SOBRESCRIBE
        console.log('dataSource.data DESPUÉS:', this.dataSource.data.length);
      },
      error: (err) => {
        console.log('Error en cargarVehiculos:', err);
        this.snackBar.open('Error al cargar', 'Cerrar', { duration: 3000 });
      }
    });
  }

  eliminar(id: number): void {
    const dialogRef = this.dialog.open(Eliminar, {
      data: { message: '¿Eliminar el vehículo con ID ' + id + '?' },
      width: '340px'
    });
    dialogRef.afterClosed().subscribe((confirmado: boolean) => {
      if (confirmado) {
        this.vehiculoService.eliminar(id).subscribe({
          next: () => {
            console.log("Vehiculo eliminado, actualizando lista...");
            this.snackBar.open('Vehículo eliminado', 'OK', { duration: 2000 });
            this.cargarVehiculos(); // Recarga
          },
          error: () => {
            console.log("Error al eliminar");
            this.snackBar.open('Error al eliminar', 'Cerrar', { duration: 3000 });
          }
        });
      } else {
        console.log("Eliminacion cancelada");
        this.snackBar.open('Eliminacion cancelada', 'OK', { duration: 3000 });
      }
    });
  }
}
