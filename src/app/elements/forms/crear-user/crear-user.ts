import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { UsersConsults } from '../../../services/users/users-consults';

declare var bootstrap: any;

@Component({
  selector: 'app-crear-user',
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-user.html',
  styleUrl: './crear-user.scss'
})
export class CrearUser {

  name = '';
  username = '';
  email = '';
  password = '';
  rol = '';

  constructor(private http: HttpClient, private router: Router, private usersConsults: UsersConsults) { }

  ;

  crearUsuario() {
    if (!this.name || !this.username || !this.email || !this.password || !this.rol) {
      Swal.fire('Error', 'Por favor, completa todos los campos.', 'error');
      return;
    } else {
      const nuevoUsuario = {
        name: this.name,
        username: this.username,
        email: this.email,
        password: this.password,
        rol: this.rol
      };

      this.usersConsults.crearUsuario(nuevoUsuario).subscribe({
        next: (resp) => {
          Swal.fire('¡Éxito!', 'El usuario se creó correctamente', 'success');
          const modal = document.getElementById('create-user');
          if (modal) {
            const modalInstance = bootstrap.Modal.getInstance(modal) || new bootstrap.Modal(modal);
            modalInstance.hide();
          }
          window.location.reload();

        },
        error: (e) => {
          Swal.fire('Error', 'No se pudo crear el usuario', 'error');
          console.error(e);
        }
      });

    }
  }
}
