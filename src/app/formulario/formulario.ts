import { Component } from '@angular/core';
import { ProductoModel } from '../producto/producto.model';
import { ProductoServices } from '../producto/producto-services';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario {

  llaveProducto: string | null = null;
  descripcionInput: string = '';
  precioInput: number | null = null;

  constructor(private productoService: ProductoServices,
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(){
    //verifica,ps si debemos cargar un producto ya existente
       
    const llave = this.route.snapshot.paramMap.get('llave')
    if(llave){
      const producto= this.productoService.getProductoByllave(llave);
      if(producto){
        //Si encontramos el producto lo cargamos en el formulario y si no se establece como bacio
        this.llaveProducto= llave;
        this.descripcionInput= producto.descripcion;
        this.precioInput= producto.precio;
      }
    }

  }
  
  guardarProducto(evento: Event){
    evento.preventDefault();
    
    //Validar que sean valores correcto
    if(this.descripcionInput.trim() === '' 
      || this.precioInput == null || this.precioInput <=0){
      console.log('Debe ingresar una descripción y un precio válidos');
      return;
    }

    const producto = new ProductoModel(this.descripcionInput, this.precioInput);

    // Agregamos el nuevo producto usando el servicio
    this.productoService.guardarProducto(producto, this.llaveProducto);

    this.limpiarFormulario()

    this.router.navigate(['/'])
  }

  cancelar(){
    //redirigimos al incio
    this.router.navigate(['/'])

  }

  eliminarProducto(){
    if(this.llaveProducto !== null){
      this.productoService.eliminarProducto(this.llaveProducto)
         this.limpiarFormulario();
         this.router.navigate(['/'])
    }
  }

  limpiarFormulario(){
      // Limpiamos los campos del formulario
    this.llaveProducto= null;
    this.descripcionInput = '';
    this.precioInput = null;

  }
}
