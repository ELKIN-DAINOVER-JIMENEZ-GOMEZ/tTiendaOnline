import { Injectable } from '@angular/core';
import { ProductoModel } from './producto.model';
import { Datos } from '../datos';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoServices {
      
  productosActualizados= new Subject<{[llave: string]: ProductoModel}>();
 

   productos: {[llave: string]: ProductoModel}={}
   
   constructor(private datosService: Datos){
  
   }

    listarProducto(){
      return this.datosService.listarProductos();
    }

  

 

    //se va a encargar de agregar o editar un producto ya existente
  guardarProducto(producto: ProductoModel, llave: string | null=null) {
   if(llave == null){
    //si no ay llave la agregamos
    this.datosService.agregarProducto(producto).subscribe(()=>{
      this.refrescarProductos();
      alert('se agrego corretamente' + producto.descripcion)
    })
   }else{
     //caso de editar
     this.datosService.modificarProducto(producto, llave).subscribe(()=>{
      this.refrescarProductos();
     })
   }
  }

  private refrescarProductos(){
    this.listarProducto().subscribe((productos: {[llave: string]: ProductoModel})=>{
       this.setProductos(productos);
    })
  }

  setProductos(productos: {[llave: string]: ProductoModel}){
      this.productos=productos;
      this.productosActualizados.next(this.productos)//emite la actualizacion de la lista
  }

  getProductoByllave(llave: string):ProductoModel| undefined{
    return this.productos[llave];
  }

  eliminarProducto(llave: string){
    this.datosService.eliminarProducto(llave).subscribe(()=>{
       this.refrescarProductos();
    })
    alert('producto eliminado'+ llave)
  }
}
