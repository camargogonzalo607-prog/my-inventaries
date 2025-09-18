import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NotificacionService } from '../../../services/notificaciones/notificacion.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Productos } from '../../../services/productos/productos';

@Component({
  selector: 'app-edit-producto',
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-producto.html',
  styleUrl: './edit-producto.scss'
})
export class EditProducto {
  @Input() item: any = {};
  @Output() actualizar = new EventEmitter<any>();

  constructor(private productosService: Productos, private notificacionService: NotificacionService) { }

  onSubmit() {
    if (!this.item.nombre || !this.item.categoria || !this.item.precio || !this.item.cantidad) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    const productoActualizado = {
      nombre: this.item.nombre,
      categoria: this.item.categoria,
      precio: this.item.precio,
      cantidad: this.item.cantidad
    };
    this.productosService.actualizarProducto(this.item.id, productoActualizado).subscribe({
      next: (resp) => {
        this.notificacionService.publicar('productoEditado', {
          nombre: this.item.nombre
        });
        this.actualizar.emit(resp);
      },
      error: (e) => {
        alert('Error al actualizar producto');
        console.error(e);
      }
    });
  }

  eliminarProducto() {
    this.productosService.eliminarProducto(this.item.id).subscribe({
      next: (resp) => {
        this.notificacionService.publicar('productoEliminado', {
          nombre: this.item.nombre
        });
        this.actualizar.emit(resp);
      },
      error: (e) => {
        alert('Error al eliminar producto');
        console.error(e);
      }
    });
  }
}
