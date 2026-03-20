import { Component, inject } from '@angular/core';
import { GlobalService } from '../../../core/services/global.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SessionService } from '../../../core/services/session.service';
import swal from 'sweetalert2';
import { UserService } from '../../../core/services/secsjd/auth/user.service';
import { catchError, EMPTY } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  public global_$ = inject(GlobalService);
  private router_$ = inject(Router);
  private fb_$ = inject(FormBuilder);
  private usuario_$ = inject(UserService);
  public session_$ = inject(SessionService);

  form = this.fb_$.group({
    'user': ['',Validators.required],
    'password' : ['',Validators.required]
  });

  constructor(){
  }

  ingresar(){
    if(this.form.valid){
      this.usuario_$.iniciarSession(String(this.form.value.user), String(this.form.value.password)).pipe(catchError(this.controlErroresHttp)).subscribe(res => {
        if(res.token){
          localStorage.clear();
          localStorage.setItem('token_csjd_totem', res.token);
          localStorage.setItem('username_csjd_totem', res.Username);
        }
      }).add(()=>{
        this.usuario_$.findUser(localStorage.getItem('username_csjd_totem')!).subscribe(data => {
          
          this.session_$.usuarioSession.set(data);

          this.router_$.navigate(['/totem-citas/rehabilitacion']);
        });
      })
      
    }else{
      swal.fire({
        title: 'Error de llenado',
        text: 'Llene el campo usuario y contraseña correctamente porfavor.',
        icon: 'error',
        confirmButtonText: 'Aceptar'
      })
    }
    
  }

  controlErroresHttp(error:string){
    swal.fire({
      title: 'Hubo un error',
      text: 'Verifica que el usuario y la contraseña sean correctas',
      icon: 'error',
      confirmButtonText: 'Aceptar'
    })
    return EMPTY;
  }
}
