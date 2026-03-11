import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../services/usuario';

@Component({
  selector: 'app-dias',
  templateUrl: './dias.page.html',
  styleUrls: ['./dias.page.scss'],
  standalone: true,
  imports: [
    IonContent, 
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonButton, 
    CommonModule,
    RouterLink
  ],
  providers: [UsuarioService]
})
export class DiasPage implements OnInit {
  diasVividos: number = 0;
  fechaNacimiento: string = "";
  fechaFormateada: string = ""; // 👈 Nueva variable para fecha formateada

  constructor(
    private route: ActivatedRoute,
    public usuario: UsuarioService
  ) {}

  ngOnInit() {
    const fecha = this.route.snapshot.queryParamMap.get('fecha');
    if (fecha) {
      this.fechaNacimiento = fecha;
      
      // Crear objeto fecha correctamente
      const partes = fecha.split('-');
      if (partes.length === 3) {
        // Formato: AAAA-MM-DD
        const año = parseInt(partes[0]);
        const mes = parseInt(partes[1]) - 1; // Los meses en JS van 0-11
        const dia = parseInt(partes[2]);
        
        const nacimiento = new Date(año, mes, dia);
        const hoy = new Date();
        
        // Resetear horas para comparar solo fechas
        hoy.setHours(0, 0, 0, 0);
        nacimiento.setHours(0, 0, 0, 0);
        
        const diferencia = hoy.getTime() - nacimiento.getTime();
        this.diasVividos = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        
        // Formatear fecha para mostrarla bonita (DD/MM/AAAA)
        this.fechaFormateada = `${dia.toString().padStart(2, '0')}/${(mes+1).toString().padStart(2, '0')}/${año}`;
      }
    }
  }
}