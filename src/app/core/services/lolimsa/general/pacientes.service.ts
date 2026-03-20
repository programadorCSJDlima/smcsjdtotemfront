import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { GlobalService } from '../../global.service';
import { PacienteParaCita } from '../../../interfaces/models/lolimsa/pacientes/Pacientes';

@Injectable({
  providedIn: 'root'
})
export class PacientesService {

  private http_$ = inject(HttpClient);
  private global_$ = inject(GlobalService);
  
  private direccionApi = this.global_$.direccionApi.api_secsjd;

  constructor() { }

  findPacienteForCitaByDocumento(documento:string, tipoDocumento:string){
    const url = `${this.direccionApi}/pacientes/findPacienteForCitaByDocumento/${documento}/${tipoDocumento}`;
    return this.http_$
     .get<PacienteParaCita>(url);
  }
}
