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
import { StockConsult } from '../../../services/stock/stock-consult';


@Component({
  selector: 'app-movimientos-view-t',
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule],
  templateUrl: './movimientos-view-t.html',
  styleUrls: ['./movimientos-view-t.scss']
})
export class MovimientosViewT {
  displayedColumns: string[] = ['nombre', 'fecha', 'hora', 'tipo', 'cantidad', 'motivo', 'usuario'];
  dataSource = new MatTableDataSource<any>([]);
  cargando = true;
  @Input() productoId: number | null = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private stockConsultService: StockConsult, private exportService: Export) { }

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
    this.stockConsultService.getMovimientoProductoAll().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.cargando = false;
        console.log(this.dataSource.data);
      },
      error: () => {
        this.dataSource.data = [];
        this.cargando = false;
      }
    });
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
