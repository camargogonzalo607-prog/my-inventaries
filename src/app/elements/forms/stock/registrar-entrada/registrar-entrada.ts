import { Component, Input, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Productos } from '../../../../services/productos/productos';
import { GuardarMovimiento } from '../../../../services/stock/guardar-movimiento';
import { ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { NotificacionService } from '../../../../services/notificaciones/notificacion.service';

declare var bootstrap: any;
const fechaHora = new Date();
const fecha = fechaHora.toISOString().split('T')[0]; // yyyy-mm-dd
const hora = fechaHora.toTimeString().split(' ')[0]; // HH:mm:ss

@Component({
  selector: 'app-registrar-entrada',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registrar-entrada.html',
  styleUrl: './registrar-entrada.scss'
})
export class RegistrarEntrada {
  // Lógica del componente para registrar entrada de stock
  tipoMovimiento = ''; // 'entrada' o 'salida'
  motivo = '';
  usuarioLoggeado = '';

  nuevaCantidad: number | null = null;
  cantidad: number | null = null;

  @Input() productoId: number | null = null;
  @Input() nombre: string | null = null;
  @Input() cantidadActual: number | null = null;


  constructor(private guardarMovimientoService: GuardarMovimiento, private productosService: Productos, private route: ActivatedRoute, @Inject(PLATFORM_ID) private platformId: Object, private notificacionService: NotificacionService) { }

  onSubmit() {
    if (this.productoId === null) {
      Swal.fire('Error', 'ID de producto no proporcionado', 'error');
      return;
    }
    this.registrarEntrada(this.productoId, this.tipoMovimiento, this.cantidadActual, this.cantidad);
  }

  registrarEntrada(productoId: number, tipoMovimiento: string, cantidadActual: number | null, cantidad: number | null) {
    this.nuevaCantidad = this.operacionStock(productoId, tipoMovimiento, cantidadActual, cantidad);
    this.productosService.actualizarStockProducto(productoId, this.nuevaCantidad).subscribe({
      next: () => {
        this.registrarMovimiento(productoId);
      }
    });
  }

  // Define las operaciones de stock
  operacionStock(productoId: number | null, tipoMovimiento: string, cantidadActual: number | null, cantidad: number | null): number {
    // Lógica para entrada de inventario
    if (tipoMovimiento === 'entrada') {
      // Validar que la cantidad sea un número positivo
      if (cantidad !== null && cantidad > 0) {
        // Actualizar la cantidad en el inventario
        if (productoId !== null) {
          return (cantidadActual || 0) + cantidad;
        } else {
          console.error('ID de producto no proporcionado');
          return 0;
        }
      } else {
        Swal.fire('Error', 'La cantidad debe ser un número positivo.', 'error');
        return 0;
      }
    } else if (tipoMovimiento === 'salida') {
      // Lógica para salida de inventario
      if (cantidad !== null && cantidad > 0) {
        if (productoId !== null) {
          // Verificar que no se exceda el stock disponible
          if (this.cantidadActual !== null && cantidad > this.cantidadActual) {
            Swal.fire('Error', 'La cantidad a retirar excede el stock disponible.', 'error');
            return 0;
          } else {
            // Actualizar la cantidad en el inventario
            return (cantidadActual || 0) - cantidad;
          }
        } else {
          console.error('ID de producto no proporcionado');
          return 0;
        }
      } else {
        Swal.fire('Error', 'La cantidad debe ser un número positivo.', 'error');
        return 0;
      }
    }
    return 0;
  }

  // Lógica para guardar el movimiento en la base de datos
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
    this.guardarMovimientoService.guardarMovimiento(movimiento.productoId, movimiento.cantidad, movimiento.tipo, movimiento.motivo, fecha, hora, movimiento.usuario)
      .subscribe({
        next: (data) => {
          Swal.fire('¡Éxito!', 'El producto y el movimiento se registraron correctamente', 'success');
          if (this.tipoMovimiento === 'entrada') {
            this.notificacionService.publicar('entrada', {
              nombre: this.nombre,
              cantidad: this.cantidad,
              usuario: this.usuarioLoggeado
            });
          } else if (this.tipoMovimiento === 'salida') {
            this.notificacionService.publicar('salida', {
              nombre: this.nombre,
              cantidad: this.cantidad,
              usuario: this.usuarioLoggeado
            });
          }
          const modal = document.getElementById('registrarEntradaModal');
          if (modal) {
            let modalInstance = bootstrap.Modal.getInstance(modal);
            if (!modalInstance) {
              modalInstance = new bootstrap.Modal(modal);
            }
            modalInstance.hide();
            // Forzar remoción de backdrop si quedara alguno
            const backdrops = document.querySelectorAll('.modal-backdrop');
            backdrops.forEach(bd => bd.parentNode?.removeChild(bd));
            // Quitar clase 'modal-open' del body si quedara
            document.body.classList.remove('modal-open');
            document.body.style.removeProperty('padding-right');
          }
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
