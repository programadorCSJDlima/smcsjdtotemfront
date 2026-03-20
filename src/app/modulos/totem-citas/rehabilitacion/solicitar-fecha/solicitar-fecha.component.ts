import { Component, inject, OnInit, signal } from '@angular/core';
import swal from 'sweetalert2';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import { RehabilitacionService } from '../rehabilitacion.service';
import { TurnosProgramacionesService } from '../../../../core/services/lolimsa/programacion/turnos-programaciones.service';
import { catchError, EMPTY, map } from 'rxjs';
import { Cupo, TurnosProgramacionWithCupos } from '../../../../core/interfaces/models/lolimsa/turnos_programacion/TurnosProgramacion';
import { MatIconModule } from '@angular/material/icon'
import { TurnosProgramacionesClass } from '../../../../core/interfaces/models/lolimsa/turnos_programacion/TurnosProgramacionesClass';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CitaTiketResult } from '../../../../core/interfaces/models/lolimsa/citas/CitaTiket';
import { jsPDF } from "jspdf";

dayjs.locale('es');

@Component({
  selector: 'app-solicitar-fecha',
  standalone: true,
  imports: [MatIconModule, CommonModule],
  templateUrl: './solicitar-fecha.component.html',
  styleUrl: './solicitar-fecha.component.css'
})
export class SolicitarFechaComponent implements OnInit{

  private router_$ = inject(Router);
  private rehabilitacion_$ = inject(RehabilitacionService);
  private turnoProgramaciones_$ = inject(TurnosProgramacionesService);

  public programaciones = signal<TurnosProgramacionesClass[]|undefined>(undefined);
  public fechasProgramadas = signal<string[]|undefined>(undefined);

  public paginaFechasProgramadas = signal<number>(1);

  public errorAlCargarProgramacion = signal<boolean>(false);
  public errorAlCargarFechasProgramadas = signal<boolean>(false);

  public tikectResultante = signal<CitaTiketResult|undefined>(undefined);

  public cliquearonFecha = signal<boolean>(false);

  private programacionesPorPagina:number = 3;

  ngOnInit(): void {
    
    this.turnoProgramaciones_$.findFechasProgramadas(this.rehabilitacion_$.getServicio()!.sercod, this.rehabilitacion_$.getProfecional()?.medcod).pipe(catchError(ERROR =>{
      console.error(ERROR);
      this.errorAlCargarFechasProgramadas.set(true);
      swal.fire({
        title: 'Error',
        text: 'Hubo un error al buscar las programaciones con cupos',
        icon: 'error'
      });
      return EMPTY;
    })).subscribe(res => {
      this.fechasProgramadas.set(res);
    })
  }

  //Cuando el usuario escoge una fecha esta funcion busca las programaciones de los medicos en esa fecha
  escogerFecha(fecha:string){
    this.cliquearonFecha.set(true);
    this.programaciones.set(undefined);
    this.turnoProgramaciones_$.findProgramacionesWithCupos(this.rehabilitacion_$.getProfecional()!.medcod, this.rehabilitacion_$.getServicio()!.sercod, fecha).pipe(
      catchError(ERROR =>{
        console.error(ERROR);
        this.errorAlCargarProgramacion.set(true);
        swal.fire({
          title: 'Error',
          text: 'Hubo un error al buscar las programaciones con cupos',
          icon: 'error'
        });
        return EMPTY;
      }),
      map(res => {
        const newRes = res.map(dat => new TurnosProgramacionesClass(dat));
        return newRes;
      })
    ).subscribe(res => {
        this.programaciones.set(res);
    })

  }

  escogerHora(programacion:TurnosProgramacionesClass, indexCupo:number){
    const cupo = programacion.getSoloCuposLibres()![indexCupo];
    swal.fire({
      title: 'Perfecto',
      text:`Se programara su cita con el LIC. ${programacion.getMednam()} para el dia ${this.formatearFecha(cupo.fechaAndHoraCita)} a horas ${this.formatearToHora(cupo.fechaAndHoraCita)}.`+
            ` La cita debera ser cancelada en caja el dia de hoy antes de las ${dayjs().add(2, 'hour').format('hh:mm A')}. 
              De no ser asi la cita sera eliminada ¿Esta seguro que desea separar su cita?`,
      showCancelButton: true,
      confirmButtonText: 'Si, estoy seguro',
      confirmButtonColor: '#00b4cc',
      cancelButtonText: 'Cancelar'
    }).then((confirm)=>{
      if(confirm.isConfirmed){
        const citaParaInsertar = this.turnoProgramaciones_$.builderCitaForInsert(programacion, cupo, this.rehabilitacion_$.getPaciente()!);
        this.turnoProgramaciones_$.sacarCita(citaParaInsertar).pipe(catchError(error => {
          swal.fire({
            title: 'No se pudo separar la cita',
            text: 'Al parecer no se a podido separar la cita correctamente. Intente con otro dia porfavor, de persistir el problema comunicarse un el personal',
            icon: 'error'
          });
          return EMPTY;
        })).subscribe(res => {
          this.tikectResultante.set(res);
          this.rehabilitacion_$.setTicket(res);
          this.router_$.navigate(['totem-citas/rehabilitacion/ticket']);
        });
      }
    })
  }


  //Es para mostrar el siguiente grupo de 3 de las fechas programadas
  siguienteFechaProgramada(){
    const paginasMaximas = Math.ceil(this.fechasProgramadas()!.length/3)
    if(this.paginaFechasProgramadas() < paginasMaximas){
      this.paginaFechasProgramadas.update(res => res + 1);
    }
  }

  disabledSiguienteFechaProgramada(){
    const paginasMaximas = Math.ceil(this.fechasProgramadas()!.length/3)
    if(this.paginaFechasProgramadas() < paginasMaximas){
      return false;
    }
    return true;
  }

  //Es para mostrar el anterior grupo de 3 de las fechas programadas
  anteriorFechaProgramada(){
    if(this.paginaFechasProgramadas() != 1){
      this.paginaFechasProgramadas.update(res => res - 1);
    }
  }

  disabledAnteriorFechaProgramada(){
    if(this.paginaFechasProgramadas() != 1){
      return false;
    }
    return true;
  }

  //Es para mostrar el siguiente grupo de 3 de las programaciones de los medicos
  siguienteProgramacion(indice:number){
    if(this.programaciones()![indice].getPaginaActual() < this.programaciones()![indice].getTotalPaginasCuposDisponibles(this.programacionesPorPagina)){
      const nuevaPag = this.programaciones()![indice].getPaginaActual() + 1;
      this.programaciones()![indice].setPaginaActual(nuevaPag);
    }
  }

  //Es para mostrar el siguiente grupo de 3 de las programaciones de los medicos
  anteriorProgramacion(indice:number){
    if(this.programaciones()![indice].getPaginaActual() > 1){
      const nuevaPag = this.programaciones()![indice].getPaginaActual() - 1;
      this.programaciones()![indice].setPaginaActual(nuevaPag);
    }
  }

  //Evalua si hay o no mas paginas anteriores en la programacion
  disabledAnteriorProgramacion(indice:number){
    if(this.programaciones()![indice].getPaginaActual() > 1){
      return false;
    }
    return true;
  }

  //Evalua si hay o no mas paginas posteriores en la programacion
  disabledSiguienteProgramacion(indice:number){
    if(this.programaciones()![indice].getPaginaActual() < this.programaciones()![indice].getTotalPaginasCuposDisponibles(this.programacionesPorPagina)){
      return false;
    }
    return true;
  }


  /* Metodos Auxiliares*/
  formatearFecha(fecha: string){
    return dayjs(fecha).format('dddd DD [de] MMMM [del] YYYY');
  }

  formatearToHora(fecha: string){
    return dayjs(fecha).format('hh:mm A');
  }

  formatearParaServicio(fecha: string){
    return dayjs(fecha).format('YYYY-MM-DD');
  }

  salir(){
    this.rehabilitacion_$.setPaciente(undefined);
    this.rehabilitacion_$.setServicio(undefined);
    this.rehabilitacion_$.setProfecional(undefined);

    this.router_$.navigate(['totem-citas/rehabilitacion/dni']);
  }

  atras(){
    this.rehabilitacion_$.setServicio(undefined);
    this.rehabilitacion_$.setProfecional(undefined);
    this.router_$.navigate(['totem-citas/rehabilitacion/profecional']);
  }

}
