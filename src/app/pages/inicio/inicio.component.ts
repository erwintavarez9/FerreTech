import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonFab, IonFabButton, IonIcon, IonActionSheet,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cartOutline } from 'ionicons/icons';
import { EstadoRedComponent } from '../../components/estado-red/estado-red.component';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss'],
  imports: [
    IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonFab, IonFabButton, IonIcon, IonActionSheet, EstadoRedComponent,
  ],
})
export class InicioComponent {
  menuAbierto = false;
  ofertaSeleccionada = '';
  private temporizador: any;

  ofertas = [
    { titulo: 'Taladros y atornilladores', detalle: 'Hasta 15% de descuento' },
    { titulo: 'Discos de corte', detalle: '2x1 esta semana' },
  ];

  botones = [
    { text: 'Agregar al carrito', data: { accion: 'agregar' } },
    { text: 'Compartir', data: { accion: 'compartir' } },
    { text: 'Cancelar', role: 'cancel', data: { accion: 'cancelar' } },
  ];

  constructor(private router: Router) {
    addIcons({ cartOutline });
  }

  iniciarPresion(titulo: string) {
    this.temporizador = setTimeout(() => {
      this.ofertaSeleccionada = titulo;
      this.menuAbierto = true;
    }, 600);
  }

  terminarPresion() {
    clearTimeout(this.temporizador);
  }

  irAlCarrito() {
    this.router.navigate(['/carrito']);
  }
}
