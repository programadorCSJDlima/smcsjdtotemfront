import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { validarTokenGuard } from './core/guards/validar-token.guard';

export const routes: Routes = [
    {
        path: 'auth',
        canActivate: [authGuard],
        loadChildren: () => import('./modulos/auth/auth.routes').then(m => m.AUTH_ROUTES)
    },
    {
        path: "totem-citas",
        canActivate: [validarTokenGuard],
        loadChildren: () => import('./modulos/totem-citas/totem-citas.routes').then(m => m.TOTEM_CITAS_ROUTES)
    },
    {
        path: '',
        redirectTo: 'auth',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: 'auth',
        pathMatch: 'full'
    }
];
