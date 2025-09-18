import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { UsersConsults } from '../../../services/users/users-consults';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import Swal from 'sweetalert2';
import { EditUser } from "../../forms/edit-user/edit-user";

declare var bootstrap: any;

@Component({
  selector: 'app-user-table',
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    EditUser
  ],
  templateUrl: './user-table.html',
  styleUrl: './user-table.scss'
})
export class UserTable {
  displayedColumns: string[] = ['name', 'username', 'email', 'rol', 'actions'];
  dataSource = new MatTableDataSource<any>([]);
  cargando = true;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private usersConsults: UsersConsults) { }

  aplicarFiltro(event: Event) {
    const filtro = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filtro.trim().toLowerCase();
  }

  ngOnInit() {
    this.cargarDatos();
    // Personaliza el filtro para buscar en los campos deseados
    this.dataSource.filterPredicate = (data, filter) => {
      const dataStr = [
        data.name,
        data.username,
        data.email,
        data.rol
      ]
        .map(val => (val ? val.toString().toLowerCase() : ''))
        .join(' ');
      return dataStr.includes(filter.trim().toLowerCase());
    };
  }

  // Configura el paginador después de que la vista se haya inicializado
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  // cargar los datos de los usuarios
  cargarDatos() {
    this.usersConsults.getDatos().subscribe({
      next: (data) => {
        this.dataSource.data = data;
      },
      error: () => {
        this.dataSource.data = [];
      }
    });
  }

  usuarioSeleccionado: any = null;
  // Abre el modal y carga los datos del usuario seleccionado
  abrirModalEditar(item: any) {
    this.usuarioSeleccionado = {
      id: item.id,
      name: item.name,
      username: item.username,
      email: item.email,
      rol: item.rol
    };
    const modal = new bootstrap.Modal(document.getElementById('modalEditUser'));
    modal.show();
  }

  actualizarUsuario(userActualizado: any) {
    this.cargarDatos();
    Swal.fire('Éxito', 'Usuario actualizado correctamente', 'success').then(() => {
      window.location.reload();
    });
    // Cierra el modal como antes
    const modal = document.getElementById('modalEditUser');
    if (modal) {
      const modalInstance = bootstrap.Modal.getInstance(modal) || new bootstrap.Modal(modal);
      modalInstance.hide();
    }

  }

  confirmarEliminar(item: any) {
    console.log('Eliminando usuario:', item); // <-- Agrega esto
    Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Deseas eliminar al usuario ${item.name}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.usersConsults.eliminarUsuario(item.id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'El usuario ha sido eliminado.', 'success');
            this.cargarDatos();
          },
          error: (err) => {
            if (err.status === 204 || err.status === 200) {
              Swal.fire('Eliminado', 'El usuario ha sido eliminado.', 'success');
              this.cargarDatos();
            } else {
              Swal.fire('Error', 'No se pudo eliminar el usuario.', 'error');
            }
          }
        });
      }
    });
  }

}
