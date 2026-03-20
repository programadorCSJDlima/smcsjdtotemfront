import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { GlobalService } from '../../global.service';
import dayjs from 'dayjs';
import { Cupo, TurnosProgramacionWithCupos } from '../../../interfaces/models/lolimsa/turnos_programacion/TurnosProgramacion';
import { TurnosProgramacionesClass } from '../../../interfaces/models/lolimsa/turnos_programacion/TurnosProgramacionesClass';
import { PacienteParaCita } from '../../../interfaces/models/lolimsa/pacientes/Pacientes';
import { CitaParaInsertar } from '../../../interfaces/models/lolimsa/citas/Cita';
import { CitaTiketResult } from '../../../interfaces/models/lolimsa/citas/CitaTiket';

@Injectable({
  providedIn: 'root'
})
export class TurnosProgramacionesService {

  private http_$ = inject(HttpClient);
  private global_$ = inject(GlobalService);

  private direccionApi = this.global_$.direccionApi.api_secsjd;

  constructor() { }

  findProgramacionesWithCupos(medcod:string, sercod:string, profec:string){
    const url = `${this.direccionApi}/turnosProgramacion/findProgramaciones?` +
    `estado=S&`+
    `${medcod ? 'medcod='+medcod+'&' : ''}`+
    `sercod=${sercod}&`+
    //`fecini=${hoy}&`+ //Produccion
    `fecini=${profec}&`+ //Pruebas
    `fecfin=${profec}&`+
    `cupdis=0`;

    console.log(url);
    return this.http_$
     .get<TurnosProgramacionWithCupos[]>(url);
  }

  findFechasProgramadas(sercod:string, medcod:string|undefined|null){
    const hoy:string = dayjs(new Date()).format('YYYY-MM-DD')
    const url = `${this.direccionApi}/turnosProgramacion/findFechasProgramadas?` +
    `turest=S&`+
    `sercod=${sercod}&`+
    `${medcod ? 'medcod='+medcod+'&' : ''}`+
    `desde=${hoy}&`; //Produccion
    //`desde=2024-09-01&` //Pruebas;
    console.log(url);
    return this.http_$
     .get<string[]>(url);
  }

  sacarCita(citaParaInsertar:CitaParaInsertar){
    const url = `${this.direccionApi}/turnosProgramacion/insCita`;
    console.log(citaParaInsertar);
    return this.http_$.post<CitaTiketResult>(url, citaParaInsertar);
  }

  builderCitaForInsert(programacion: TurnosProgramacionesClass, cupo:Cupo, paciente: PacienteParaCita):CitaParaInsertar{
    const citaParaInsertar : CitaParaInsertar = {
      sercod:  programacion.getSercod()!,
      medcod:  programacion.getMedcod()!,
      promes:  programacion.getPromes()!,
      profec:  dayjs(programacion.getProfec()!).format('DD/MM/YYYY'),
      feccit:  dayjs(cupo.fechaAndHoraCita).format('DD/MM/YYYY HH:mm'),
      tipDoc:  paciente.tidcod,
      numDoc:  paciente.pacdoc,
      nombres: paciente.pacpmn
    }

    return citaParaInsertar;
  }
}
