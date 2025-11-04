import { Routes } from '@angular/router';
import { ListadoProducto } from './listado-producto/listado-producto';
import { Formulario } from './formulario/formulario';
import { Error } from './error/error';
import { Login } from './login/login';
import { LoginGuardian } from './login-guardian';

export const routes: Routes = [
                                             //canActive proteje rutas 
    {path: '', component: ListadoProducto, canActivate:[LoginGuardian]},//localhost:4200/
    {path: 'listado', component: ListadoProducto , canActivate:[LoginGuardian]},//localhost:4200/listado
    {path: 'agregar', component: Formulario , canActivate:[LoginGuardian]},//localhost:4200/agregar
    {path: 'editar/:llave', component: Formulario, canActivate:[LoginGuardian]},//localhost:4200/editar/1
    {path: 'login' , component: Login},

    //para rutas no registradas
    {path: '**', component: Error}


];
