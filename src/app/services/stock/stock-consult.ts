import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class StockConsult {
  private apiUrl = 'http://localhost:8080/movimientos';

  constructor(private http: HttpClient, private router: Router) { }

  // Obtener todo el stock
  getDatos(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  // Obtener stock por id de producto
  getStockByProductId(productId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/producto/${productId}`);
  }

  // Eliminar stock por id
  eliminarStock(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Actualizar stock
  actualizarStock(id: number, stock: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, stock);
  }

  // Crear stock
  crearStock(stock: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, stock);
  }

  // Obtener stock por id
  getStockById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // obtener movimientos por id de producto y producto
  getMovimientoProducto(productId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/producto/detalle/${productId}`);
  }
  // obtener movimientos por id de producto y tipo
  getMovimientoProductoAll(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/detalle`);
  }
}
