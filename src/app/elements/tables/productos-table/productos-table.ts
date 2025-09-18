import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import Swal from 'sweetalert2';
import { Productos } from '../../../services/productos/productos';
import { EditProducto } from '../../forms/edit-producto/edit-producto';
import { NotificacionService } from '../../../services/notificaciones/notificacion.service';
NotificacionService

declare var bootstrap: any;
@Component({
  selector: 'app-productos-table',
  standalone: true,
  imports: [
    CommonModule,
    EditProducto,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './productos-table.html',
  styleUrl: './productos-table.scss'
})
export class ProductosTable implements AfterViewInit {
  displayedColumns: string[] = ['nombre', 'categoria', 'precio', 'stock', 'actions'];
  dataSource = new MatTableDataSource<any>([]);
  cargando = true;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private productosService: Productos, private notificacionService: NotificacionService) { }

  aplicarFiltro(event: Event) {
    const filtro = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filtro.trim().toLowerCase();
  }

  ngOnInit() {
    this.cargarDatos();
    this.dataSource.filterPredicate = (data, filter) => {
      const dataStr = [
        data.nombre,
        data.categoria,
        data.precio
      ]
        .map(val => (val ? val.toString().toLowerCase() : ''))
        .join(' ');
      return dataStr.includes(filter.trim().toLowerCase());
    };
  }

  ngAfterViewInit() {

    this.dataSource.paginator = this.paginator;
  }

  cargarDatos() {
    this.productosService.getDatos().subscribe({
      next: (data) => {
        const bajoStock = data
          .filter((row: any) => row.cantidad < 5)
          .map((row: any) => ({ nombre: row.nombre, cantidad: row.cantidad }));
        if (bajoStock.length > 0) {
          this.notificacionService.publicar('bajoStock', bajoStock);
        }
        this.dataSource.data = data;
        this.cargando = false;
      },
      error: () => {
        this.dataSource.data = [];
        this.cargando = false;
      }
    });
  }

  productoSeleccionado: any = null;

  abrirModalEditar(item: any) {
    this.productoSeleccionado = {
      id: item.id,
      nombre: item.nombre,
      categoria: item.categoria,
      precio: item.precio,
      cantidad: item.cantidad
    };
    setTimeout(() => {
      const modal = new bootstrap.Modal(document.getElementById('modalEditProducto'));
      modal.show();
    }, 0);
  }

  actualizarProducto(productoActualizado: any) {
    this.cargarDatos();
    Swal.fire('Éxito', 'Producto actualizado correctamente', 'success').then(() => {
      window.location.reload();
    });
    // Cierra el modal como antes
    const modal = document.getElementById('#modalEditProducto');
    if (modal) {
      const modalInstance = bootstrap.Modal.getInstance(modal) || new bootstrap.Modal(modal);
      modalInstance.hide();
    }

  }

  confirmarEliminar(item: any) {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Deseas eliminar el producto ${item.nombre}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.productosService.eliminarProducto(item.id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'El producto ha sido eliminado.', 'success');
            this.cargarDatos();
          },
          error: (err) => {
            if (err.status === 204 || err.status === 200) {
              Swal.fire('Eliminado', 'El producto ha sido eliminado.', 'success');
              this.cargarDatos();
            } else {
              Swal.fire('Error', 'No se pudo eliminar el producto.', 'error');
            }
          }
        });
      }
    });
  }
}
