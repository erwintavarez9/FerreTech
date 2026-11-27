import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent,
  IonList, IonItemSliding, IonItem, IonLabel, IonItemOptions, IonItemOption,
  IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.scss'],
  imports: [
    IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent,
    IonList, IonItemSliding, IonItem, IonLabel, IonItemOptions, IonItemOption,
    IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton,
  ],
})
export class CarritoComponent {
  productos: Producto[] = [
    { id: 1, nombre: 'Taladro Percutor 20V', precio: 5800, cantidad: 1 },
    { id: 2, nombre: 'Sierra Circular 7-1/4"', precio: 6200, cantidad: 1 },
  ];
  envio = 400;

  constructor() {
    addIcons({ trashOutline });
  }

  get subtotal(): number {
    return this.productos.reduce((s, p) => s + p.precio * p.cantidad, 0);
  }

  get total(): number {
    return this.productos.length ? this.subtotal + this.envio : 0;
  }

  eliminar(id: number) {
    this.productos = this.productos.filter((p) => p.id !== id);
  }
}
