import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Productos } from '../../../services/productos/productos';
import { StockTable } from "../../../elements/tables/stock-table/stock-table";
import { RegistrarEntrada } from '../../../elements/forms/stock/registrar-entrada/registrar-entrada';

@Component({
  selector: 'app-stock-view',
  imports: [CommonModule, RegistrarEntrada, StockTable],
  templateUrl: './stock-view.html',
  styleUrls: ['./stock-view.scss']
})
export class StockView {
  stock: any[] = [];
  constructor(private route: ActivatedRoute, private productosService: Productos) { }
  ngOnInit() {
    const idStr = this.route.snapshot.paramMap.get('id');
    const id = idStr ? parseInt(idStr, 10) : null;
    this.cargarStock(id);
  }

  cargarStock(id: number | null) {
    // Lógica para cargar los datos del stock basado en el ID
    if (id !== null) {
      this.productosService.getProductosById(id).subscribe({
        next: (data) => {
          this.stock = [data];
          console.log(this.stock);
        },
        error: () => {
          this.stock = [];
        }
      });
    }
  }
}
