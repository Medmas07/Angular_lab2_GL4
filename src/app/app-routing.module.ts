import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/guards/auth.guard';

// loadComponent découpe les pages standalone indépendantes.
// /master possède des routes enfants: son groupe est chargé par loadChildren.
const routes: Routes = [
  { path: 'login', loadComponent: () => import('./auth/login/login.component').then((m) => m.LoginComponent) },
  { path: 'rh', loadComponent: () => import('./optimizationPattern/rh/rh.component').then((m) => m.RhComponent) },
  { path: 'cv/add', canActivate: [AuthGuard], loadComponent: () => import('./cv/add-cv/add-cv.component').then((m) => m.AddCvComponent) },
  { path: 'cv/:id', loadComponent: () => import('./cv/details-cv/details-cv.component').then((m) => m.DetailsCvComponent) },
  { path: 'cv', loadComponent: () => import('./cv/cv/cv.component').then((m) => m.CvComponent) },
  { path: 'master', loadChildren: () => import('./cv/master-details/master.routes').then((m) => m.MASTER_ROUTES) },
  { path: 'autocomplete-rxjs', loadComponent: () => import('./cv/autocomplete/autocomplete.component').then((m) => m.AutocompleteComponent) },
  { path: 'autocomplete-signals', loadComponent: () => import('./cv/autocomplete-signals/autocomplete-signals.component').then((m) => m.AutocompleteSignalsComponent) },
  // Sur cette branche, /autocomplete met en avant la variante Signals.
  { path: 'autocomplete', redirectTo: 'autocomplete-signals', pathMatch: 'full' },
  { path: 'products', loadComponent: () => import('./products/products.component').then((m) => m.ProductsComponent) },
  { path: 'currency', loadComponent: () => import('./tp2/currency-selector/country-currency-selector.component').then((m) => m.CountryCurrencySelectorComponent) },
  { path: 'products-filter', loadComponent: () => import('./tp2/products-filter/products-filter.component').then((m) => m.ProductsFilterComponent) },
  {
    path: '',
    loadComponent: () => import('./templates/front/front.component').then((m) => m.FrontComponent),
    children: [
      { path: 'todo', loadComponent: () => import('./todo/todo/todo.component').then((m) => m.TodoComponent) },
      { path: 'word', loadComponent: () => import('./directives/mini-word/mini-word.component').then((m) => m.MiniWordComponent) },
    ],
  },
  {
    path: 'admin',
    loadComponent: () => import('./templates/admin/admin.component').then((m) => m.AdminComponent),
    children: [{ path: 'color', loadComponent: () => import('./components/color/color.component').then((m) => m.ColorComponent) }],
  },
  { path: 'ttc', loadComponent: () => import('./ttc/ttc.component').then((m) => m.TtcComponent) },
  { path: '**', loadComponent: () => import('./components/nf404/nf404.component').then((m) => m.NF404Component) },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
