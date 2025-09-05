import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tareas.component.html',
  styleUrl: './tareas.component.css'
})
export class TareasComponent {
  task:string = '';
  tarea:string[] = []

  agregarTarea(tarea: string) {
    this.tarea.push(tarea);
  }

}
