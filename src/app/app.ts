import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterModule } from '@angular/router';
import { LoginServices } from './loginServices';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 protected readonly title = signal('tTiendaOnline');


 constructor(private loginService: LoginServices){}
  isAutenticado() {
return this.loginService.isAutenticado()
}

salir() {
return this.loginService.logout()
}
}
