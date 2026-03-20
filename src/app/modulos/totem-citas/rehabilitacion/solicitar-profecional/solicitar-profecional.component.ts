import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MedicosService } from '../../../../core/services/lolimsa/general/medicos.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, EMPTY } from 'rxjs';
import { ServicioShort } from '../../../../core/interfaces/models/lolimsa/servicios/Servicios';
import { MedicoShort } from '../../../../core/interfaces/models/lolimsa/medicos/Medicos';
import { CommonModule } from '@angular/common';
import { RehabilitacionService } from '../rehabilitacion.service';
import swal from 'sweetalert2';
import { ServiciosService } from '../../../../core/services/secsjd/general/servicios.service';

@Component({
  selector: 'app-solicitar-profecional',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './solicitar-profecional.component.html',
  styleUrl: './solicitar-profecional.component.css'
})
export class SolicitarProfecionalComponent implements OnInit {

  private router_$ = inject(Router);
  private servicios_$ = inject(ServiciosService);
  private medicos_$ = inject(MedicosService);

  private rehabilitacion_$ = inject(RehabilitacionService);

  public servicios = signal<ServicioShort[]>([]);
  public profecionales = signal<MedicoShort[]>([]);


  public formulario?:FormGroup;
  public servicio:FormControl = new FormControl("",Validators.required);
  public profecional:FormControl = new FormControl("");
  public selecionarProfecional:FormControl = new FormControl(false);

  ngOnInit(): void {

    this.servicios_$.findServiciosShortTerapia().pipe(catchError(()=> {console.log("Error al encontrar servicios"); return EMPTY})).subscribe(res => {
      this.servicios.set(res);
    });
    
    this.formulario = new FormGroup({
      servicio: this.servicio,
      profecional: this.profecional,
      seleccionarProfecional: this.selecionarProfecional
    });

    if(this.selecionarProfecional.value){
      this.profecional.addValidators(Validators.required);
    }
  }

  buscarProfesionales(){
    this.medicos_$.findBySERCODs(this.formulario!.value.servicio.sercod).pipe(catchError(()=> {console.log("Error al encontrar los medicos"); return EMPTY})).subscribe(res => {
      this.profecionales.set(res);
    })
  }

  buscar(){
    if(this.formulario!.valid){

      this.rehabilitacion_$.setServicio(this.formulario!.value.servicio);
      this.rehabilitacion_$.setProfecional(this.formulario!.value.profecional);

      this.router_$.navigate(['/totem-citas/rehabilitacion/fecha']);
      
    }else{
      swal.fire({
        title: "Error",
        text: "Por favor, es obligatorio completar todos los campos necesarios",
        icon: "warning",
        confirmButtonText: "Aceptar"
      });
    }

  }

  volver(){
    this.rehabilitacion_$.setPaciente(undefined);
    this.router_$.navigate(['/totem-citas/rehabilitacion/dni']);
  }

  clickSeleccionarProfecional(){
    if(this.selecionarProfecional.value){
      this.profecional.addValidators(Validators.required);
      this.profecional.updateValueAndValidity();
    }else{
      this.profecional.clearValidators();
      this.profecional.updateValueAndValidity();
    }
  }
}
