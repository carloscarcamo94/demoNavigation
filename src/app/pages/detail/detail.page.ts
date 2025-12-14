import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonItem,
  IonLabel,
  IonBadge,
  IonButton,
  IonListHeader,
} from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { DataService } from 'src/app/services/data.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
  standalone: true,
  imports: [
    IonListHeader,
    IonButton,
    IonBadge,
    IonLabel,
    IonItem,
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
// Página de detalles que recibe datos a través de diferentes métodos
export class DetailPage implements OnInit {
  // Inyección de ActivatedRoute para obtener parámetros de la ruta
  private route = inject(ActivatedRoute);
  // Inyección de DataService para recibir datos compartidos
  private dataSrvc = inject(DataService);

  // Variables para almacenar ID y nombre de usuario
  id: number = 0;
  name: string = '';
  // Variable para almacenar datos recibidos del servicio
  data: any;
  // Variable para almacenar datos de usuario desde localStorage
  userData: any;

  constructor() {}

  ngOnInit() {
    // ! Quitar comentarios para probar cada alternativa de paso de valores.

    // Obtener datos por parámetros de la ruta (Router Parameters)
    // Descomentar para usar
    // this.route.params.subscribe(params => {
    //   this.id = params['id'];
    //   console.log('El ID: ' + this.id);
    // });

    // Obtener datos a través de Query Params
    // Descomentar para usar
    // this.route.queryParams.subscribe(params => {
    //   this.id = params['id'];
    //   this.name = params['name'];
    //   console.log('El otro ID: ' + this.id);
    //   console.log('El name: ' + this.name);
    // });

    // Obtener datos compartidos desde el servicio DataService
    // Descomentar para usar
    // this.dataSrvc.currentData.subscribe((data: any) => {
    //   this.data = data;
    //   console.log(this.data);
    // });

    // Obtener datos de usuario almacenados en localStorage
    this.userData = JSON.parse(localStorage.getItem('userData')!);
    console.log(this.userData);
  }
}
