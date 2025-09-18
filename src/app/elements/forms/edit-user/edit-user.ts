import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersConsults } from '../../../services/users/users-consults';

@Component({
  selector: 'app-edit-user',
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-user.html',
  styleUrl: './edit-user.scss'
})
export class EditUser {
  // Propiedades del usuario a editar
  @Input() item: any = {};
  @Output() actualizar = new EventEmitter<any>();

  constructor(private usersConsults: UsersConsults) { }

  onSubmit() {
    if (!this.item.name || !this.item.username || !this.item.email || !this.item.rol) {
      alert('Por favor, completa todos los campos.');
      return;
    }
    const usuarioActualizado = {
      name: this.item.name,
      username: this.item.username,
      email: this.item.email,
      rol: this.item.rol
    };
    // Llama al servicio para actualizar el usuario
    this.usersConsults.actualizarUsuario(this.item.id, usuarioActualizado).subscribe({
      next: (resp) => {
        this.actualizar.emit(resp); // Notifica al padre que se actualizó
      },
      error: (e) => {
        alert('Error al actualizar usuario');
        console.error(e);
      }
    });
  }



}
