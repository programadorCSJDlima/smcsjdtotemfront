import { Routes } from "@angular/router";

export const TOTEM_CITAS_ROUTES: Routes = [
    {
        path: "rehabilitacion",
        loadChildren: () => import("./rehabilitacion/rehabilitacion.routes").then(m => m.REHABILITACION_ROUTES)
    },
    {
        path:"",
        redirectTo: "rehabilitacion",
        pathMatch: "full"
    },
    {
        path: "**",
        redirectTo: "rehabilitacion",
        pathMatch: "full"
    }
];