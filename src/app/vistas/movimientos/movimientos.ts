import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovimientosViewT } from '../../elements/tables/movimientos-view-t/movimientos-view-t';
@Component({
  selector: 'app-movimientos',
  imports: [CommonModule, MovimientosViewT],
  templateUrl: './movimientos.html',
  styleUrls: ['./movimientos.scss']
})
export class Movimientos {

}
