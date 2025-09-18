import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Productos {
  private apiUrl = 'http://localhost:8080/productos';

  constructor(private http: HttpClient, private router: Router) { }

  // Obtener todos los productos
  getDatos(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  // Eliminar producto
  eliminarProducto(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Actualizar producto
  actualizarProducto(id: number, producto: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, producto);
  }

  // Crear producto
  crearProducto(producto: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, producto);
  }

  // Obtener productos por categoría (ejemplo)
  getProductosById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // actualizar stock de un producto
  actualizarStockProducto(id: number, cantidad: number): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/${id}/cantidad`, { cantidad }, { responseType: 'text' as 'json'}).pipe(
      tap(() => {
        // Redirigir o realizar alguna acción después de actualizar el stock
        this.router.navigate(['/stocks', id]);
      })
    );
  }
}
