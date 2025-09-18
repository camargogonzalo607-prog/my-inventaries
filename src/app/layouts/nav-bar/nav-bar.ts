import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { NotificacionService } from '../../services/notificaciones/notificacion.service';
import { Router } from '@angular/router';
import { LoginUser } from '../../services/users/login-user';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav-bar.html',
  styleUrls: ['./nav-bar.scss']
})
export class NavBar {
  notificaciones: { tipo: string, data?: any }[] = [];
  mostrarPanel = false;

  mostrarUsuario = false;

  limpiarNotificaciones() {
    this.notificaciones = [];
  }

  constructor(
    private auth: LoginUser,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    private notificacionService: NotificacionService
  ) {
    // Suscribirse a eventos de notificación
    this.notificacionService.evento$.subscribe(evento => {
      this.notificaciones.unshift(evento); // Agrega al inicio
      // Limita a las 10 más recientes
      if (this.notificaciones.length > 10) {
        this.notificaciones.pop();
      }
    });
  }

  togglePanel() {
    this.mostrarPanel = !this.mostrarPanel;
  }

  toggleUsuario() {
    this.mostrarUsuario = !this.mostrarUsuario;
  }

  isLoggedIn(): boolean {
    return this.auth.isLoggedIn();
  }

  getNombreUsuario(): string {
    if (isPlatformBrowser(this.platformId)) {
      const usuarioStr = localStorage.getItem('usuario');
      if (usuarioStr) {
        const usuario = JSON.parse(usuarioStr);
        return usuario.username || '';
      }
    }
    return '';
  }

  logout() {
    Swal.fire({
      title: '¿Cerrar sesión?',
      text: '¿Estás seguro que deseas cerrar sesión?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.auth.logout();
        this.router.navigate(['/']);
      }
    });
  }
}
