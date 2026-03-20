import { Component, inject } from '@angular/core';
import { RehabilitacionService } from '../rehabilitacion.service';
import { TicketeraService } from '../../../../core/services/local/ticketera.service';
import { catchError, EMPTY } from 'rxjs';
import { error } from 'console';
import swal from 'sweetalert2';
import { Router } from '@angular/router';


@Component({
  selector: 'app-ticket-generado',
  standalone: true,
  imports: [],
  templateUrl: './ticket-generado.component.html',
  styleUrl: './ticket-generado.component.css'
})
export class TicketGeneradoComponent {

  private router_$= inject(Router);
  private rehabilitacion_$ = inject(RehabilitacionService);
  private ticket_$ = inject(TicketeraService);

  imprimirTicket() {
    const ticketParaImprimir = this.ticket_$.builderTicketTotemRehabilitacion(
      this.rehabilitacion_$.getTicket()!.nombrePaciente,
      this.rehabilitacion_$.getTicket()!.hcPaciente,
      this.rehabilitacion_$.getTicket()!.desServicio,
      this.rehabilitacion_$.getTicket()!.nombreProfSalud,
      this.rehabilitacion_$.getTicket()!.horaCitia,
      this.rehabilitacion_$.getTicket()!.fechaCita
    )

    this.ticket_$.imprimirTicketTotemRehabilitacion(ticketParaImprimir).pipe(catchError(error => {
      console.error(error);
      swal.fire({
        title: 'Error',
        text: 'Hubo un error al intentar imprimir el ticket, comunicarse con el personal encargado.',
        icon: 'error'
      })
      return EMPTY;
    })).subscribe(res =>{
      if(res){
        console.log('Ticket impreso correctamente');
        this.rehabilitacion_$.limpiarServicio();
        this.router_$.navigate(['totem-citas/rehabilitacion/dni']);
      }else{
        console.error('Error al imprimir ticket, el error fue en el backend de tickets');
        this.rehabilitacion_$.limpiarServicio();
        this.router_$.navigate(['totem-citas/rehabilitacion/dni']);
      }
    })
  
  }

  salir(){
    this.router_$.navigate(['totem-citas/rehabilitacion/dni']);
  }

  getTicket(){
    return this.rehabilitacion_$.getTicket();
  }
}
