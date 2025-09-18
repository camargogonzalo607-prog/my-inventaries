import { Injectable } from '@angular/core';
import { StockConsult } from './stock-consult';

@Injectable({
  providedIn: 'root'
})

export class GuardarMovimiento {
  constructor(private stockConsult: StockConsult) { }


  guardarMovimiento(productId: number, cantidad: number, tipo: string, motivo: string, fecha: String, hora: String, usuario: String = 'admin') {


    const movimiento = {
      productoId: productId,
      fecha: fecha,
      hora: hora,
      cantidad: cantidad,
      tipo: tipo,
      motivo: motivo,
      usuario: usuario
    };

    return this.stockConsult.crearStock(movimiento);
  }

}
