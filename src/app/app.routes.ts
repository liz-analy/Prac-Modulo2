import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home')
    },
    {
        path: 'stock',
        loadComponent: () => import('./pages/stock/Stock').then((c)=> c.Stock),
    },

    {
        path: 'reactive',
        loadComponent: () => import('./pages/reactive-forms/reactive-forms')
    },

    {
        path: 'users',
        loadComponent: () => import('./pages/users/users')
    },

    {
        path: 'stock-reactive',
        loadComponent: () => import('./pages/stock-reactive/stock-reactive')
    },


    {
        path: '**',
        redirectTo:'',
    },
];
