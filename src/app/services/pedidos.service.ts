import { Injectable, effect, inject, signal } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

import { NetworkService } from './network.service';

export interface Pedido {
  id: number;
  total: number;
  fecha: string;
}

/**
 * Guarda pedidos localmente cuando no hay internet y los
 * sincroniza automaticamente al recuperar la conexion.
 */
@Injectable({ providedIn: 'root' })
export class PedidosService {
  private readonly storage = inject(Storage);
  private readonly red = inject(NetworkService);

  private almacen: Storage | null = null;
  readonly pendientes = signal<Pedido[]>([]);
  readonly mensaje = signal('');

  constructor() {
    void this.iniciar();

    // Cada vez que vuelve la conexion, intenta sincronizar
    effect(() => {
      if (this.red.online()) {
        void this.sincronizar();
      }
    });
  }

  // Llamado al confirmar el pedido
  async confirmar(total: number): Promise<void> {
    const pedido: Pedido = {
      id: Date.now(),
      total,
      fecha: new Date().toLocaleString(),
    };

    if (this.red.online()) {
      // Con conexion: "envio" directo (simulado)
      this.mensaje.set('Pedido enviado correctamente.');
    } else {
      // Sin conexion: guardado local + aviso amigable
      const lista = [...this.pendientes(), pedido];
      this.pendientes.set(lista);
      await this.almacen?.set('pendientes', lista);
      this.mensaje.set('Estas sin conexion, tus datos se guardaran localmente');
    }
  }

  private async iniciar(): Promise<void> {
    this.almacen = await this.storage.create();
    const guardados = (await this.almacen.get('pendientes')) ?? [];
    this.pendientes.set(guardados);
  }

  // Sincronizacion automatica al reconectar
  private async sincronizar(): Promise<void> {
    if (!this.almacen) return;
    const lista = this.pendientes();
    if (lista.length === 0) return;

    // Aqui iria el envio real al servidor (simulado)
    await this.almacen.set('pendientes', []);
    this.pendientes.set([]);
    this.mensaje.set(`Sincronizacion completa: ${lista.length} pedido(s) enviado(s).`);
  }
}