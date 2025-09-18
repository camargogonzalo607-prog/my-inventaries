import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Productos } from '../../../services/productos/productos';
import { GuardarMovimiento } from '../../../services/stock/guardar-movimiento';
import { NotificacionService } from '../../../services/notificaciones/notificacion.service';

declare var bootstrap: any;
const fechaHora = new Date();
const fecha = fechaHora.toISOString().split('T')[0]; // yyyy-mm-dd
const hora = fechaHora.toTimeString().split(' ')[0]; // HH:mm:ss
@Component({
  selector: 'app-crear-producto',
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-producto.html',
  styleUrl: './crear-producto.scss'
})


export class CrearProducto {

  nombre = '';
  categoria = '';
  precio: number | null = null;
  cantidad: number | null = null
  motivo = '';
  tipoMovimiento = 'entrada'; // 'entrada' o 'salida'

  usuarioLoggeado = '';

  constructor(private http: HttpClient, private router: Router, private productosService: Productos, private guardarMovimiento: GuardarMovimiento, @Inject(PLATFORM_ID) private platformId: Object, private notificacionService: NotificacionService) { }


  onSubmit() {
    if (!this.nombre || !this.categoria || this.precio === null || this.cantidad === null) {
      Swal.fire('Error', 'Por favor, completa todos los campos.', 'error');
      return;
    } else {
      const nuevoProducto = {
        nombre: this.nombre,
        categoria: this.categoria,
        precio: this.precio,
        cantidad: this.cantidad
      };
      this.productosService.crearProducto(nuevoProducto).subscribe({
        next: (data) => {
          // Si el backend retorna un solo producto, no se puede usar .filter
          // Si quieres notificar bajoStock, deberías hacer otra consulta aquí si es necesario
          // Notificar según el tipo de movimiento
          if (this.tipoMovimiento === 'entrada') {
            this.notificacionService.publicar('entrada', {
              nombre: data.nombre,
              cantidad: data.cantidad,
              usuario: this.getNombreUsuario()
            });
          } else if (this.tipoMovimiento === 'salida') {
            this.notificacionService.publicar('salida', {
              nombre: data.nombre,
              cantidad: data.cantidad,
              usuario: this.getNombreUsuario()
            });
          }
          // También notificar nuevo ingreso si aplica
          this.notificacionService.publicar('nuevoIngreso', {
            nombre: data.nombre,
            cantidad: data.cantidad,
            usuario: this.getNombreUsuario()
          });
          this.registrarMovimiento(data.id);
        },
        error: (e) => {
          Swal.fire('Error', 'No se pudo crear el producto', 'error');
          console.error(e);
        }
      });
    }
  }
  registrarMovimiento(id: number) {
    this.usuarioLoggeado = this.getNombreUsuario();
    if (this.cantidad === null || this.cantidad <= 0) {
      Swal.fire('Error', 'La cantidad debe ser un número positivo.', 'error');
      return;
    }
    if (!this.motivo) {
      Swal.fire('Error', 'Por favor, ingresa un motivo para el movimiento.', 'error');
      return;
    }
    const movimiento = {
      productoId: id,
      fecha: fecha,
      hora: hora,
      tipo: this.tipoMovimiento,
      cantidad: this.cantidad,
      motivo: this.motivo,
      usuario: this.usuarioLoggeado
    };
    console.log(movimiento)
    this.guardarMovimiento.guardarMovimiento(movimiento.productoId, movimiento.cantidad, movimiento.tipo, movimiento.motivo, fecha, hora, movimiento.usuario)
      .subscribe({
        next: (data) => {
          Swal.fire('¡Éxito!', 'El producto y el movimiento se registraron correctamente', 'success');
          const modal = document.getElementById('create-producto');
          if (modal) {
            const modalInstance = bootstrap.Modal.getInstance(modal) || new bootstrap.Modal(modal);
            modalInstance.hide();
          }
          window.location.reload();
        },
        error: (e) => {
          Swal.fire('Error', 'No se pudo registrar el movimiento', 'error');
          console.error(e);
        }
      });
  }
  getNombreUsuario(): string {
    if (isPlatformBrowser(this.platformId)) {
      const usuarioStr = localStorage.getItem('usuario');
      if (usuarioStr) {
        const usuario = JSON.parse(usuarioStr);
        console.log(usuario);
        return usuario.username || '';
      }
    }
    return '';
  }
}
