import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {  // 👉 Nombre: UsuarioService (singular)
  private _nombre: string = '';

  constructor() {
    console.log('Servicio UsuarioService creado');
  }

  setNombre(nombre: string): void {
    console.log('Guardando nombre:', nombre);
    this._nombre = nombre;
  }

  getNombre(): string {
    console.log('Obteniendo nombre:', this._nombre);
    return this._nombre;
  }
}