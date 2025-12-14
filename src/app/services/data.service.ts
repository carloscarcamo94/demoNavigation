import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
// Servicio para compartir y gestionar datos entre componentes
export class DataService {
  // BehaviorSubject que actúa como un contenedor de datos compartido
  private data = new BehaviorSubject<any>(null);

  // Observable que permite a otros componentes suscribirse a los cambios de datos
  currentData = this.data.asObservable();

  constructor() { }

  // Método para actualizar los datos en el BehaviorSubject
  changeData(data: any) {
    // Emite nuevos datos a todos los suscriptores
    this.data.next(data);
  }
}

