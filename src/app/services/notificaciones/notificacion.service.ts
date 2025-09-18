import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NotificacionService {
  private eventoSubject = new Subject<{ tipo: string, data?: any }>();
  evento$ = this.eventoSubject.asObservable();
  private STORAGE_KEY = 'notificaciones';

  constructor() {
    // Al iniciar, cargar notificaciones previas y emitirlas
    const previas = this.getNotificacionesGuardadas();
    previas.forEach(n => this.eventoSubject.next(n));
  }

  publicar(tipo: string, data?: any) {
    const notificacion = { tipo, data };
    this.guardarNotificacion(notificacion);
    this.eventoSubject.next(notificacion);
  }

  private guardarNotificacion(noti: { tipo: string, data?: any }) {
    const notis = this.getNotificacionesGuardadas();
    notis.unshift(noti);
    // Limitar a 10 notificaciones
    if (notis.length > 10) notis.length = 10;
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(notis));
  }

  getNotificacionesGuardadas(): { tipo: string, data?: any }[] {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  limpiarNotificaciones() {
    localStorage.removeItem(this.STORAGE_KEY);
  }
}
