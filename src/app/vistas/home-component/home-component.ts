
import { NotificacionService } from '../../services/notificaciones/notificacion.service';
import { Component } from '@angular/core';
import { MenuV } from '../../layouts/menu-v/menu-v';
import { NavBar } from '../../layouts/nav-bar/nav-bar';
import { RouterOutlet, Router } from '@angular/router';
@Component({
  selector: 'app-home-component',
  standalone: true,
  imports: [MenuV, NavBar, RouterOutlet],
  templateUrl: './home-component.html',
  styleUrls: ['./home-component.scss']
})
export class HomeComponent {
  notificaciones: { tipo: string, data?: any }[] = [];
  rutaActual: string = '';

  get rutaAc() {
    return this.rutaActual;
  }

  constructor(private notificacionService: NotificacionService, private router: Router) {
    // Cargar notificaciones guardadas al iniciar
    this.notificaciones = this.notificacionService.getNotificacionesGuardadas();
    // Escuchar nuevas notificaciones en tiempo real
    this.notificacionService.evento$.subscribe(noti => {
      this.notificaciones.unshift(noti);
      if (this.notificaciones.length > 10) this.notificaciones.length = 10;
    });

    this.router.events.subscribe(() => {
      const url = this.router.url.split('?')[0];
      this.rutaActual = url.replace(/^\//, '');
    });

    const url = this.router.url.split('?')[0];
    this.rutaActual = url.replace(/^\//, '');

  }
}
