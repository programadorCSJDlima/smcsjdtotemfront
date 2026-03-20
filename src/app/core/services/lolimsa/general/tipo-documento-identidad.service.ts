import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { GlobalService } from '../../global.service';
import { TipoDocumentoIdentidadShort } from '../../../interfaces/models/lolimsa/tipo_documento_identidad/TipoDocumentoIdentidad';

@Injectable({
  providedIn: 'root'
})
export class TipoDocumentoIdentidadService {

  private http_$ = inject(HttpClient);
  private global_$ = inject(GlobalService);
    
  private direccionApi = this.global_$.direccionApi.api_secsjd;

  constructor() { }

  findAllTipoDocumentoIdentidadShort(){
    const url = `${this.direccionApi}/tipoDocumentoIdentidad/findAllTipoDocumentoIdentidadShort`;
    return this.http_$
     .get<TipoDocumentoIdentidadShort[]>(url);
  }
}
