import { Component, ViewChild } from '@angular/core';
import { Input } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Export } from '../../../services/docs/export';
import { NotificacionService } from '../../../services/notificaciones/notificacion.service';
import { StockConsult } from '../../../services/stock/stock-consult';

@Component({
  selector: 'app-stock-table',
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule],
  templateUrl: './stock-table.html',
  styleUrls: ['./stock-table.scss']
})
export class StockTable {
  displayedColumns: string[] = ['nombre', 'fecha', 'hora', 'tipo', 'cantidad', 'motivo', 'usuario'];
  dataSource = new MatTableDataSource<any>([]);
  cargando = true;
  @Input() productoId: number | null = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private stockConsultService: StockConsult,
    private exportService: Export,
    private notificacionService: NotificacionService
  ) {
    // Ejemplo de suscripción a eventos
    this.notificacionService.evento$.subscribe(evento => {
      if (evento.tipo === 'nuevoIngreso') {
        // Aquí puedes mostrar una alerta, refrescar datos, etc.
        console.log('Nuevo ingreso:', evento.data);
      }
      if (evento.tipo === 'bajoStock') {
        // Notificar bajo stock
        console.warn('¡Producto con bajo stock!', evento.data);
      }
    });
  }

  ngOnInit() {
    this.dataSource.filterPredicate = (data, filter) => {
      const dataStr = [
        data.producto[0]?.nombre,
        data.fecha,
        data.tipo,
        data.cantidad,
        data.motivo
      ]
        .map(val => (val ? val.toString().toLowerCase() : ''))
        .join(' ');
      return dataStr.includes(filter.trim().toLowerCase());
    };
    this.cargarMovimientos();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  cargarMovimientos() {
    if (this.productoId !== null) {
      this.stockConsultService.getMovimientoProducto(this.productoId).subscribe({
        next: (data) => {
          this.dataSource.data = data;
          this.cargando = false;
          console.log(this.dataSource.data);
          // Ejemplo: notificar si hay productos con bajo stock
          const bajoStock = data.filter((row: any) => row.cantidad < 5); // umbral ejemplo
          if (bajoStock.length > 0) {
            this.notificacionService.publicar('bajoStock', bajoStock);
          }
          // EJEMPLO: Notificar un nuevo ingreso (simulado)
          if (data.length > 0) {
            this.notificacionService.publicar('nuevoIngreso', {
              producto: data[0],
              cantidad: data[0].cantidad
            });
          }
        },
        error: () => {
          this.dataSource.data = [];
          this.cargando = false;
        }
      });
    }
  }
  // Ejemplo de publicación de evento desde otro método (llamar cuando haya un nuevo ingreso)
  notificarNuevoIngreso(producto: any, cantidad: number) {
    this.notificacionService.publicar('nuevoIngreso', { producto, cantidad });
  }

  aplicarFiltro(event: Event) {
    const filtro = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filtro.trim().toLowerCase();
  }

  exportarPDF() {
    this.exportService.exportarPDF(this.dataSource.data, 'reporte-stock.pdf');
  }

  exportarExcel() {
    this.exportService.exportarExcel(this.dataSource.data, 'reporte-stock.xlsx');
  }
}
