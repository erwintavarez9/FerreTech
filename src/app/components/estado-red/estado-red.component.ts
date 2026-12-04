import { Component, inject } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { wifiOutline, cloudOfflineOutline } from 'ionicons/icons';

import { NetworkService } from '../../services/network.service';

@Component({
  selector: 'app-estado-red',
  imports: [IonIcon],
  template: `
    <div class="banner" [class.offline]="!red.online()">
      <ion-icon [name]="red.online() ? 'wifi-outline' : 'cloud-offline-outline'"></ion-icon>
      {{ red.online() ? 'En linea' : 'Sin conexion' }}
    </div>
  `,
  styles: [`
    .banner {
      background: #2dd36f; color: #fff; text-align: center;
      padding: 6px; font-size: 14px; font-weight: 600;
    }
    .banner.offline { background: #eb445a; }
  `],
})
export class EstadoRedComponent {
  red = inject(NetworkService);

  constructor() {
    addIcons({ wifiOutline, cloudOfflineOutline });
  }
}