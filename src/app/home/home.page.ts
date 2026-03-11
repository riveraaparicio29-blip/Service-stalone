import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../services/usuario';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton, FormsModule],
  providers: [UsuarioService]
})
export class HomePage {
  userName: string = "";
  fechaNacimiento: string = "";

  constructor(
    public usuario: UsuarioService,
    private router: Router
  ) {}

  guardarNombre() {
    if (this.userName.trim()) {
      this.usuario.setNombre(this.userName);
    }
  }

  calcularDias() {
    // Validar que haya fecha
    if (!this.fechaNacimiento) {
      alert("Por favor ingresa tu fecha de nacimiento");
      return;
    }

    // Validar formato AAAA-MM-DD
    const fechaRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!fechaRegex.test(this.fechaNacimiento)) {
      alert("Formato incorrecto. Usa AAAA-MM-DD (ejemplo: 1990-03-15)");
      return;
    }

    // Separar año, mes y día
    const [año, mes, dia] = this.fechaNacimiento.split('-').map(Number);

    // Crear fecha de nacimiento (mes -1 porque en JS los meses van de 0 a 11)
    const nacimiento = new Date(año, mes - 1, dia);
    
    // Fecha actual
    const hoy = new Date();
    
    // Resetear horas para comparar solo fechas
    hoy.setHours(0, 0, 0, 0);
    nacimiento.setHours(0, 0, 0, 0);

    // Validar que la fecha sea válida
    if (isNaN(nacimiento.getTime())) {
      alert("Fecha inválida");
      return;
    }

    // Validar que no sea fecha futura
    if (nacimiento > hoy) {
      alert("No puedes poner una fecha futura");
      return;
    }

    // Navegar a la página de resultados
    this.router.navigate(['/dias'], {
      queryParams: { fecha: this.fechaNacimiento }
    });
  }
}