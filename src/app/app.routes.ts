import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'shop', loadComponent: () => import('./pages/plp/plp.component').then(m => m.PlpComponent) },
  { path: 'shop/:slug', loadComponent: () => import('./pages/pdp/pdp.component').then(m => m.PdpComponent) },
  { path: 'custom', loadComponent: () => import('./pages/builder/builder.component').then(m => m.BuilderComponent) },
  { path: 'custom/request', loadComponent: () => import('./pages/custom-request/custom-request.component').then(m => m.CustomRequestComponent) },
  { path: 'checkout', loadComponent: () => import('./pages/checkout/checkout.component').then(m => m.CheckoutComponent) },
  { path: 'account', loadComponent: () => import('./pages/account/account.component').then(m => m.AccountComponent) },
  { path: 'about', loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent) },
  { path: '**', redirectTo: '' },
];
