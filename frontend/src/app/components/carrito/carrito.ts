import { Component, computed } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';
import { Product } from '../../models/producto.model';
import { Signal } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  carrito: Signal<Product[]>;
  total = computed(() => this.carritoService.total());

  constructor(private carritoService: CarritoService, private router: Router){
    this.carrito = this.carritoService.productos;
  }

  quitar(id:number){
    this.carritoService.quitar(id);
  }

  vaciar(){
    this.carritoService.vaciar();
  }

  exportarXML(){
    this.carritoService.exportarXML();
  }

  irACheckout(){
    this.router.navigate(['/checkout']);
  }
}
