import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-actividad',
  standalone: true,
  imports: [],
  templateUrl: './actividad.component.html',
  styleUrl: './actividad.component.css'
})
export class ActividadComponent {

  title = 'amigos'
  newTitle = 'De youtube'

    cambiarTexto() {
    this.title = this.newTitle
  
  }
}
