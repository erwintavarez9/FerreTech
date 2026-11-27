import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonContent,
  IonList,
  IonListHeader,
  IonMenuToggle,
  IonItem,
  IonIcon,
  IonLabel,
  IonRouterLink,
  IonRouterOutlet,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  homeOutline,
  homeSharp,
  constructOutline,
  constructSharp,
  cartOutline,
  cartSharp,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonSplitPane,
    IonMenu,
    IonContent,
    IonList,
    IonListHeader,
    IonMenuToggle,
    IonItem,
    IonIcon,
    IonLabel,
    IonRouterLink,
    IonRouterOutlet,
  ],
})
export class AppComponent {
  protected readonly appPages = [
    { title: 'Inicio', url: '/inicio', icon: 'home' },
    { title: 'Catálogo', url: '/catalogo', icon: 'construct' },
    { title: 'Mi Carrito', url: '/carrito', icon: 'cart' },
  ];

  constructor() {
    addIcons({
      homeOutline,
      homeSharp,
      constructOutline,
      constructSharp,
      cartOutline,
      cartSharp,
    });
  }
}
