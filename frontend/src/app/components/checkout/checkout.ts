import {
  AfterViewInit,
  Component,
  ElementRef,
  ViewChild,
  computed,
  inject
} from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { CarritoService } from '../../services/carrito.service';
import { PaypalService } from '../../services/paypal.service';

declare const paypal: any;

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements AfterViewInit {
  @ViewChild('paypalButtonContainer')
  paypalButtonContainer!: ElementRef<HTMLDivElement>;

  private carritoService = inject(CarritoService);
  private paypalService = inject(PaypalService);

  carrito = this.carritoService.productos;
  total = computed(() => this.carritoService.total());

  mensaje = '';
  pagoExitoso = false;

  ngAfterViewInit(): void {
    this.renderPaypalButton();
  }

  private renderPaypalButton(): void {
    if (this.carrito().length === 0) return;

    if (typeof paypal === 'undefined') {
      this.mensaje = 'No se cargó el SDK de PayPal.';
      return;
    }

    if (!this.paypalButtonContainer) return;

    this.paypalButtonContainer.nativeElement.innerHTML = '';

    paypal.Buttons({
      style: {
        layout: 'vertical',
        color: 'blue',
        shape: 'rect',
        label: 'paypal'
      },

      createOrder: async () => {
        try {
          const response = await firstValueFrom(
            this.paypalService.createOrder({
              items: this.buildPaypalItems(),
              total: this.total()
            })
          );
          return response.id;
        } catch (error) {
          console.error('Error al crear la orden:', error);
          this.mensaje = 'No se pudo crear la orden.';
          throw error;
        }
      },

      onApprove: async (data: any) => {
        try {
          const capture = await firstValueFrom(
            this.paypalService.captureOrder(data.orderID)
          );
          console.log('Pago capturado:', capture);
          this.pagoExitoso = true;
          this.mensaje = 'Pago realizado correctamente.';
          this.carritoService.vaciar();
          this.paypalButtonContainer.nativeElement.innerHTML = '';
        } catch (error) {
          console.error('Error al capturar el pago:', error);
          this.mensaje = 'Ocurrió un error al capturar el pago.';
        }
      },

      onCancel: () => {
        this.mensaje = 'El usuario canceló el pago.';
      },

      onError: (error: any) => {
        console.error('Error PayPal:', error);
        this.mensaje = 'Error en el proceso de PayPal.';
      }
    }).render(this.paypalButtonContainer.nativeElement);
  }

  private buildPaypalItems(): { nombre: string; cantidad: number; precio: number }[] {
    const agrupados: Record<number, { nombre: string; cantidad: number; precio: number }> = {};

    for (const p of this.carrito()) {
      if (!agrupados[p.id]) {
        agrupados[p.id] = { nombre: p.name, cantidad: 0, precio: p.price };
      }
      agrupados[p.id].cantidad++;
    }

    return Object.values(agrupados);
  }
}
