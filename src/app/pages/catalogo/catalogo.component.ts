import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent,
  IonRefresher, IonRefresherContent, IonCard, IonCardHeader, IonCardTitle,
  IonCardSubtitle, IonCardContent, IonButton, IonFab, IonFabButton, IonIcon,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cartOutline } from 'ionicons/icons';

interface Producto {
  nombre: string;
  precio: number;
  descripcion: string;
}

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.scss'],
  imports: [
    IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent,
    IonRefresher, IonRefresherContent, IonCard, IonCardHeader, IonCardTitle,
    IonCardSubtitle, IonCardContent, IonButton, IonFab, IonFabButton, IonIcon,
  ],
})
export class CatalogoComponent {
  productos: Producto[] = [
    { nombre: 'Taladro Percutor 20V', precio: 5800, descripcion: 'Alta potencia para obra.' },
    { nombre: 'Sierra Circular 7-1/4"', precio: 6200, descripcion: 'Cortes precisos y rápidos.' },
    { nombre: 'Amoladora 4-1/2"', precio: 3400, descripcion: 'Ideal para corte y lijado.' },
  ];

  zoom = 1;
  private distanciaInicial = 0;
  private zoomInicial = 1;

  constructor(private router: Router) {
    addIcons({ cartOutline });
  }

  recargar(event: any) {
    setTimeout(() => {
      this.productos = [...this.productos];
      event.target.complete();
    }, 1200);
  }

  irAlCarrito() {
    this.router.navigate(['/carrito']);
  }

  private distancia(e: TouchEvent): number {
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    return Math.hypot(dx, dy);
  }

  inicioPellizco(e: TouchEvent) {
    if (e.touches.length === 2) {
      this.distanciaInicial = this.distancia(e);
      this.zoomInicial = this.zoom;
    }
  }

  moverPellizco(e: TouchEvent) {
    if (e.touches.length === 2) {
      e.preventDefault();
      const nuevo = this.zoomInicial * (this.distancia(e) / this.distanciaInicial);
      this.zoom = Math.min(4, Math.max(1, nuevo));
    }
  }

  rueda(e: WheelEvent) {
    e.preventDefault();
    this.zoom = Math.min(4, Math.max(1, this.zoom + (e.deltaY < 0 ? 0.2 : -0.2)));
  }

  reiniciarZoom() {
    this.zoom = 1;
  }
}
