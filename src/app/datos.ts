import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductoModel } from './producto/producto.model';
import { LoginServices } from './loginServices';

@Injectable({
  providedIn: 'root'
})
export class Datos {
  urlApi='https://tienda-online-ad0dc-default-rtdb.firebaseio.com/';
    

  constructor(private httpClient: HttpClient,
    private loginServices: LoginServices
  ){}

  listarProductos():Observable<{[llave: string]: ProductoModel}>{
    const token = this.loginServices.getIdToken();
    const url_listar= `${this.urlApi}datos.json?auth=${token}`
    return this.httpClient.get<{[llave: string]: ProductoModel}>(url_listar);
  }

  agregarProducto(producto: ProductoModel): Observable<any>{
     const token = this.loginServices.getIdToken();
    //Se genera valor de llave automaticamente
    const url_agregar=`${this.urlApi}datos.json?auth=${token}`
    return this.httpClient.post(url_agregar, producto);//
  }

  modificarProducto(producto: ProductoModel, llave: string): Observable<any>{
     const token = this.loginServices.getIdToken();
  const url_modificar = `${this.urlApi}datos/${llave}.json?auth=${token}`;
  return this.httpClient.put(url_modificar, producto);
}

 eliminarProducto(llave:string): Observable<any>{
   const token = this.loginServices.getIdToken();
  const url_eliminar= `${this.urlApi}datos/${llave}.json?auth=${token}`;
  return this.httpClient.delete(url_eliminar);
 }

}
