import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from '@angular/router';//rutas protegidas
import { LoginServices } from './loginServices';

@Injectable({
  providedIn: 'root'
})
export class LoginGuardian implements CanActivate {
  
  constructor(
    private loginService: LoginServices,
    private router: Router

  ){}
  
  //verifica si el usuario esta autenticado antes de activar la ruta 
  canActivate():boolean {
    //si esta atuenticado se da acceso
      if(this.loginService.isAutenticado()){
        return true;
      }else{
        //si no se manda a login
        this.router.navigate(['login'])
        return false;
      }
  }
}
