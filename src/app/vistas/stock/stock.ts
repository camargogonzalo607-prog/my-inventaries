import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Productos } from '../../services/productos/productos';
import { RouterLink } from '@angular/router';
import { CrearProducto } from "../../elements/forms/crear-producto/crear-producto";
@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CrearProducto],
  templateUrl: './stock.html',
  styleUrls: ['./stock.scss']
})
export class Stock {
    cargando = true;
    data: any[] = [];
  constructor(private productosService: Productos) {}
    ngOnInit() {
    this.cargarDatos();
  }


    cargarDatos() {
    this.productosService.getDatos().subscribe({
      next: (data) => {
        this.data = data;
        this.cargando = false;
      },
      error: () => {
        this.data = [];
        this.cargando = false;
      }
    });
  }

}
