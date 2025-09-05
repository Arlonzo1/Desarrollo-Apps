import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'actividad',
    loadComponent: () => import('./actividad/actividad.component').then(m => m.ActividadComponent)
  },
  {
    path: 'todo',
    loadComponent: () => import('./tareas/tareas.component').then(m => m.TareasComponent)
  }
];