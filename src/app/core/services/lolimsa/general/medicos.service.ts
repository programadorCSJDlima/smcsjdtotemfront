import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { MedicoShort } from '../../../interfaces/models/lolimsa/medicos/Medicos';
import { GlobalService } from '../../global.service';

@Injectable({
  providedIn: 'root'
})
export class MedicosService {

  private http_$ = inject(HttpClient);
  private global_$ = inject(GlobalService);

  private direccionApi = this.global_$.direccionApi.api_secsjd;

  constructor() { }

  findBySERCODs(sercod:string){
    const url = `${this.direccionApi}/medicos/findBySERCODs/${sercod}`;
    return this.http_$.get<MedicoShort[]>(url);
  }
}
