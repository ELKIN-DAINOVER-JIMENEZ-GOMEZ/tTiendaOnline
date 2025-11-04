import { Component } from '@angular/core';
import { ProductoModel } from '../producto/producto.model';
import { Formulario } from "../formulario/formulario";
import { Producto } from "../producto/producto";
import { FormsModule } from '@angular/forms';
import { ProductoServices } from '../producto/producto-services';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-listado-producto',
  imports: [Formulario, Producto],
  templateUrl: './listado-producto.html',
  styleUrl: './listado-producto.css'
})
export class ListadoProducto {

 productos: {[llave: string]: ProductoModel}={}//mapa de objetos o diccionario "es tipico de typeScript"
 productosSubscription: Subscription | null=null
  constructor(private productoService: ProductoServices
    , private router: Router
  ){
    
  }



  ngOnInit(){
   this.cargarProductos();//Para cargar de la base de datos
   
   //escuchamos los cambios en la lista de productos
   this.productosSubscription = this.productoService.productosActualizados.subscribe((productos)=>{
    this.productos = productos
   })
  }

  cargarProductos(){
    this.productoService.listarProducto().subscribe(( productos: {[llave: string]: ProductoModel})=>{
         this.productos = productos;
         this.productoService.setProductos(productos)
    }
    
    )
  }
  obtenerLlaves(): string[]{
  if(this.productos){
    return   Object.keys(this.productos);
  }
  return []
  }

  agregarProducto(){
    this.router.navigate(['/agregar']);
  }

   ngOnDestroy(): void {
    if (this.productosSubscription !== null){
      this.productosSubscription.unsubscribe
    }
   }
  
}
