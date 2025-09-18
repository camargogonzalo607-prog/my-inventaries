import { Component } from '@angular/core';
import { LoginUser } from '../../services/users/login-user';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-menu-v',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './menu-v.html',
  styleUrls: ['./menu-v.scss']
})
export class MenuV {
  constructor(private auth: LoginUser) { }

  isLoggedIn(): boolean {
    return this.auth.isLoggedIn();
  }

  getRolUsuario(): string {
    const usuario = localStorage.getItem('usuario');
    if (usuario) {
      const usuarioObj = JSON.parse(usuario);
      return (usuarioObj.rol || '').toLowerCase();
    }
    return '';
  }
}
