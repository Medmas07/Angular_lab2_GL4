import { Routes } from '@angular/router';

// loadChildren charge ce petit groupe de routes seulement à l'ouverture de /master.
// Le parent garde la liste; l'enfant :id remplit son RouterOutlet.
export const MASTER_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./master-details.component').then((m) => m.MasterDetailsCvComponent),
    children: [
      { path: ':id', loadComponent: () => import('../details-cv/details-cv.component').then((m) => m.DetailsCvComponent) },
    ],
  },
];
