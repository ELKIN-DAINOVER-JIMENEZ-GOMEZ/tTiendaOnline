import { Component, Input } from '@angular/core';
import { ProductoModel } from './producto.model';
import { Router } from '@angular/router';
@Component({
  selector: 'app-producto',
  imports: [],
  templateUrl: './producto.html',
  styleUrl: './producto.css'
})
export class Producto {
 @Input() producto!: ProductoModel;
 @Input() llave!: string;

 constructor(private router: Router){}
 editarProducto(){
   //pasamos el id en la url
   this.router.navigate(['editar', this.llave])
 }
}
