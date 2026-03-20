import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PacientesService } from '../../../../core/services/lolimsa/general/pacientes.service';
import { RehabilitacionService } from '../rehabilitacion.service';
import swal from "sweetalert2";
import { TipoDocumentoIdentidadShort } from '../../../../core/interfaces/models/lolimsa/tipo_documento_identidad/TipoDocumentoIdentidad';
import { TipoDocumentoIdentidadService } from '../../../../core/services/lolimsa/general/tipo-documento-identidad.service';
import { catchError, EMPTY } from 'rxjs';

@Component({
  selector: 'app-solicitar-dni',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './solicitar-dni.component.html',
  styleUrl: './solicitar-dni.component.css'
})
export class SolicitarDniComponent implements OnInit{

  private router_$ = inject(Router);
  private pacientes_$ = inject(PacientesService);
  private rehabilitacion_$ = inject(RehabilitacionService);
  private tipoDocumento_$ = inject(TipoDocumentoIdentidadService);
  
  public formulario !:FormGroup;

  public tiposDocumentos = signal<TipoDocumentoIdentidadShort[]>([]);

  public tipoDocumento: FormControl = new FormControl('01', Validators.required);
  public numeroDocumento: FormControl = new FormControl('', Validators.required);

  constructor(){
    this.rehabilitacion_$.limpiarServicio();
    
    this.formulario = new FormGroup({
      tipoDocumento: this.tipoDocumento,
      numeroDocumento: this.numeroDocumento
    });
  }
  ngOnInit(): void {
    this.rehabilitacion_$.limpiarServicio();
    this.tipoDocumento_$.findAllTipoDocumentoIdentidadShort().pipe(catchError(error => {
      console.error(error);
      return EMPTY;
    })).subscribe(res => {
      this.tiposDocumentos.set(res);
    })
  }

  siguiente(){

    if(this.formulario.valid){
      this.pacientes_$.findPacienteForCitaByDocumento(this.formulario.value.numeroDocumento, this.formulario.value.tipoDocumento).subscribe(res => {
        if(res){
          this.rehabilitacion_$.setPaciente(res);
          this.router_$.navigate(['/totem-citas/rehabilitacion/profecional']);
        } else {
          swal.fire({
            title: 'Este numero no existe',
            text: 'Al parecer no hemos encontrado tu numero de identificacion en nuestro sistema. De ser paciente nuevo porfavor acercarse a una ventanilla de admision.'+
              ' En caso de ya haberse atendido en la clinica porfavor verifique el numero de documento ingresado',
            icon: 'warning',
            confirmButtonText: 'Aceptar'
          })
        }
      })
    }else{
      swal.fire({
        title: 'Error',
        text: 'Por favor, complete todos los campos requeridos',
        icon: 'warning',
        confirmButtonText: 'Aceptar'
      })
    }
  }

  escribir(numero:string){
    const numeroActual:string = this.numeroDocumento.value;
    this.numeroDocumento.setValue(numeroActual + numero);
  }

  borrar(){
    this.numeroDocumento.setValue("");
  }
}
