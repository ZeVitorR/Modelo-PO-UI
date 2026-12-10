import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { LoginInterface } from '../interface/login';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private http = inject(HttpClient);
  private url: string = environment.url;
  private router = inject(Router);

  public sendLogin(username:string, password:string): Observable<LoginInterface>{
    let urllogin:string = `${this.url}/api/oauth2/v1/token?grant_type=password&username=${username}&password=${password}`
    return this.http.post<LoginInterface>(urllogin,null)
  }

  public refreshLogin(refresh_token: string): Observable<LoginInterface>{
    let urlRefresh: string = `${this.url}/api/oauth2/v1/token?grant_type=refresh_token&refresh_token=${refresh_token}`
    return this.http.post<LoginInterface>(urlRefresh,null);
  }
}
