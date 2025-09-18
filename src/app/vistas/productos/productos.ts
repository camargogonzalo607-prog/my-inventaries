import { Component } from '@angular/core';
import { ProductosTable } from "../../elements/tables/productos-table/productos-table";
import { CrearProducto } from "../../elements/forms/crear-producto/crear-producto";

@Component({
  selector: 'app-productos',
  imports: [ProductosTable, CrearProducto],
  templateUrl: './productos.html',
  styleUrl: './productos.scss'
})
export class Productos {

}
