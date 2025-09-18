import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class UsersConsults {
  private apiUrl = 'http://localhost:8080/users';
  constructor(private http: HttpClient, private router: Router) { }

  //metodo para obtener datos de la api
  getDatos(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  // metodo para eliminar usuario
  eliminarUsuario(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  // metodo para  actualizar usuario
  actualizarUsuario(id: number, usuario: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, usuario);
  }
  // crear usuario
  crearUsuario(usuario: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, usuario);
  }

    getUserByRole(role: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/role/${role}`);
  }
}
