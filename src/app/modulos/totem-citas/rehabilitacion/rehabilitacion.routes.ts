import { Routes } from "@angular/router";
import { SolicitarDniComponent } from "./solicitar-dni/solicitar-dni.component";
import { SolicitarFechaComponent } from "./solicitar-fecha/solicitar-fecha.component";
import { SolicitarProfecionalComponent } from "./solicitar-profecional/solicitar-profecional.component";
import { profecionalGuard } from "../../../core/guards/rehabilitacion/profecional.guard";
import { fechaGuard } from "../../../core/guards/rehabilitacion/fecha.guard";
import { TicketGeneradoComponent } from "./ticket-generado/ticket-generado.component";
import { ticketGuard } from "../../../core/guards/rehabilitacion/ticket.guard";

export const REHABILITACION_ROUTES: Routes = [
    {
        path: "dni",
        component: SolicitarDniComponent
    },
    {
        path:"profecional",
        canActivate: [profecionalGuard],
        component: SolicitarProfecionalComponent
    },
    {
        path: "fecha",
        canActivate: [fechaGuard],
        component: SolicitarFechaComponent
    },
    {
        path: "ticket",
        canActivate: [ticketGuard],
        component: TicketGeneradoComponent
    },
    {
        path: "",
        redirectTo: "dni",
        pathMatch: "full"
    }
    
];