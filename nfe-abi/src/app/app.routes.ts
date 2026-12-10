import { Routes } from '@angular/router';
import { Login } from './page/login/login';
import { Master } from './page/master/master';
import { Dashboard } from './page/dashboard/dashboard';
import { Contracts } from './page/contracts/contracts';
import { Installment } from './page/installment/installment';
import { Invoice } from './page/invoice/invoice';
import { environment } from '../environments/environment';
import { authGuard } from './auth.guard';

let rotas: Routes = [];

if(environment.ambiente === 'protheus'){
  rotas = [
    {path: ''     , component: Master},
    {path: 'dashboard'  , component: Dashboard},
    {path: 'contracts'  , component: Contracts},
    {path: 'installment', component: Installment},
    {path: 'invoice'    , component: Invoice}
  ];
}else{
  rotas = [
    {path: ''     , component: Master, children:[
        {path: 'dashboard'  , component: Dashboard},
        {path: 'contracts'  , component: Contracts},
        {path: 'installment', component: Installment},
        {path: 'invoice'    , component: Invoice}
    ], canActivate: [authGuard]},
    {path: '**', component: Error}
  ];
}

export const routes: Routes = rotas;
