import { Injectable } from '@angular/core';
import { PacienteParaCita } from '../../../core/interfaces/models/lolimsa/pacientes/Pacientes';
import { MedicoShort } from '../../../core/interfaces/models/lolimsa/medicos/Medicos';
import { ServicioShort } from '../../../core/interfaces/models/lolimsa/servicios/Servicios';
import { CitaTiketResult } from '../../../core/interfaces/models/lolimsa/citas/CitaTiket';

@Injectable({
  providedIn: 'root'
})
export class RehabilitacionService {

  private paciente : PacienteParaCita|undefined = undefined;
  private profecional: MedicoShort|undefined = undefined;
  private servicio: ServicioShort| undefined = undefined;
  private tikectResultante :CitaTiketResult|undefined = undefined;


  constructor() { }

  public getPaciente(): PacienteParaCita|undefined{
    return this.paciente;
  }

  public setPaciente(paciente:PacienteParaCita|undefined):void{
    this.paciente = paciente;
  }

  public getProfecional(): MedicoShort|undefined{
    return this.profecional;
  }

  public setProfecional(profecional:MedicoShort|undefined):void{
    this.profecional = profecional;
  }

  public getServicio(): ServicioShort|undefined{
    return this.servicio;
  }

  public setServicio(servicio:ServicioShort|undefined):void{
    this.servicio = servicio;
  }

  public getTicket():CitaTiketResult|undefined{
    return this.tikectResultante;
  }

  public setTicket(ticket:CitaTiketResult|undefined):void{
    this.tikectResultante = ticket;
  }

  public limpiarServicio(){
    this.servicio = undefined;
    this.tikectResultante = undefined;
    this.paciente = undefined;
    this.profecional = undefined;
  }
}
