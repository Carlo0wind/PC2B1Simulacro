import { Routes } from '@angular/router';
import {Registrar} from './components/registrar/registrar';
import {Listar} from './components/listar/listar';
import {Eliminar} from './components/eliminar/eliminar';

export const routes: Routes = [
  { path: ' ', component: Registrar },
  { path: 'registrar', component: Registrar },
  { path: 'listar', component: Listar},
  { path: 'eliminar', component: Eliminar}
];
