import { Routes } from '@angular/router';
import { LoginComponent } from './vistas/login-component/login-component';
import { HomeComponent } from './vistas/home-component/home-component';
import { UsersPanel } from './vistas/users-panel/users-panel';
import { Productos } from './vistas/productos/productos';
import { Stock } from './vistas/stock/stock';
import { StockView } from './vistas/stocks/stock-view/stock-view';
import { Movimientos } from './vistas/movimientos/movimientos';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [],
    children: [
      {
        path: 'users-panel', component: UsersPanel
      },
      { path: 'productos', component: Productos },
      { path: 'movimientos', component: Movimientos },
      { path: 'stock', component: Stock },
      { path: 'stock/:id', component: StockView },


    ]
  }
];
