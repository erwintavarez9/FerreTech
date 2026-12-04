import { Injectable, signal } from '@angular/core';
import { Network } from '@capacitor/network';

/**
 * Servicio que detecta el estado de la red en tiempo real.
 * 'online' es un signal: cuando cambia, la pantalla se actualiza sola.
 */
@Injectable({ providedIn: 'root' })
export class NetworkService {
  readonly online = signal(true);

  constructor() {
    this.iniciar();
  }

  private async iniciar() {
    // 1) Estado actual, una sola vez al abrir la app
    const estado = await Network.getStatus();
    this.online.set(estado.connected);

    // 2) Cambios en tiempo real (el listener que pide la rúbrica)
    Network.addListener('networkStatusChange', (s) => {
      this.online.set(s.connected);
    });
  }
}