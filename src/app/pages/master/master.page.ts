import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon } from '@ionic/angular/standalone';
import { thumbsUpOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { Router } from '@angular/router';
import { DataService } from 'src/app/services/data.service';

@Component({
  selector: 'app-master',
  templateUrl: './master.page.html',
  styleUrls: ['./master.page.scss'],
  standalone: true,
  imports: [IonIcon, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class MasterPage implements OnInit {
  // Inyección de Router para la navegación entre rutas
  private router = inject(Router);
  // Inyección de DataService para compartir datos entre componentes
  private dataSrvc = inject(DataService);

  // Datos ficticios del usuario, incluyendo información personal, pedidos y preferencias
  userData = {
    "user": {
      "id": 12345,
      "name": "John Doe",
      "email": "johndoe@example.com",
      "phone": "+1 234 567 890",
      "address": {
        "street": "123 Main St",
        "city": "Metropolis",
        "state": "NY",
        "zip": "12345"
      }
    },
    "orders": [
      {
        "orderId": 98765,
        "date": "2024-10-20",
        "total": 199.99,
        "items": [
          {
            "itemId": 111,
            "name": "Laptop",
            "quantity": 1,
            "price": 149.99
          },
          {
            "itemId": 222,
            "name": "Mouse",
            "quantity": 1,
            "price": 49.99
          }
        ]
      },
      {
        "orderId": 87654,
        "date": "2024-10-15",
        "total": 79.99,
        "items": [
          {
            "itemId": 333,
            "name": "Keyboard",
            "quantity": 1,
            "price": 79.99
          }
        ]
      }
    ],
    "preferences": {
      "language": "en",
      "currency": "USD",
      "notifications": {
        "email": true,
        "sms": false
      }
    }
  }

  constructor() {
    // Agrega el ícono de "thumbsUpOutline" para su uso en la aplicación
    addIcons({ thumbsUpOutline });
  }

  // Método de ciclo de vida OnInit que se ejecuta al iniciar el componente
  ngOnInit() {
    // Ejemplo de un mensaje de consola al iniciar
    console.log("Componente MasterPage inicializado");
  }

  // Método de navegación con parámetro de ruta
  routerParameters(){
    const id = 12345;
    // Navega a la página "detail" pasando el ID como parámetro de la ruta
    this.router.navigate(['detail', id]);
  }

  // Método de navegación utilizando queryParams
  queryParams(){
    // Navega a la página "detail" pasando ID y nombre como query parameters
    this.router.navigate(['detail'], { queryParams: { id: 1, name: 'John Doe' } });
  }

  // Método para compartir datos usando un servicio compartido
  sharedService(){
    // Cambia los datos en el servicio compartido
    this.dataSrvc.changeData({ id: 1, name: 'John Doe' });
    // Navega a la página "detail"
    this.router.navigate(['detail']);
  }

  // Método para almacenar datos en localStorage y navegar
  localStorage(){
    // Almacena los datos del usuario en localStorage como JSON
    localStorage.setItem('userData', JSON.stringify(this.userData));
    // Navega a la página "detail"
    this.router.navigate(['detail']);
  }
}
