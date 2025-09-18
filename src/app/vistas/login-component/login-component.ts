import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { LoginUser } from '../../services/users/login-user';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-login-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss'
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  loginError = '';
  loginLoading = false;

  // Inyecta HttpClient y Router en el constructor
  constructor(private auth: LoginUser, private http: HttpClient, private router: Router) { }

  onSubmit() {
    this.loginLoading = true;
    this.loginError = '';
    this.auth.login(this.username, this.password).subscribe({
      next: (resp) => {
        console.log(resp);
        Swal.fire('Éxito', 'Inicio de sesión exitoso', 'success');
        localStorage.setItem('usuario', JSON.stringify(resp));
        this.router.navigate(['/home']);
      },
      error: () => {
        this.loginError = 'Usuario o contraseña incorrectos';
        this.loginLoading = false;
        Swal.fire('Error', 'Usuario o contraseña incorrectos', 'error');
      }
    });
  }

}
