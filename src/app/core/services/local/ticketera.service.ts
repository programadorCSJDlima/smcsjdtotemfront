import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TicketTotemRehabilitacion } from '../../interfaces/impresion/Ticket';

@Injectable({
  providedIn: 'root'
})
export class TicketeraService {
  
  private http_$ = inject(HttpClient);
  private direccionApi = 'http://localhost:7012/print';  // TODO: reemplazar con la dirección real de la API

  constructor() { }

  imprimirTicketTotemRehabilitacion(ticket: TicketTotemRehabilitacion){
    return this.http_$.post<boolean>(this.direccionApi+'/ticketTotemRehabilitacion', ticket);
  }

  builderTicketTotemRehabilitacion(p_paciente:string, p_hc:string, p_servicio:string, p_terapista:string, p_hora: string, p_fecha:string):TicketTotemRehabilitacion{
    return {
      paciente:  p_paciente,
      hc:        p_hc,
      servicio:  p_servicio,
      terapista: p_terapista,
      reserva:   0,
      hora:      p_hora,
      fecha:     p_fecha,
      mensaje:   'Recordar que la cita debe ser pagada antes         de las proximas 2 horas.'
    }
  }
}
