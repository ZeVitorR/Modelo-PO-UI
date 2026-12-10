import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "../environments/environment";

export class jwInterceptor implements HttpInterceptor{
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        if(environment.ambiente === 'protheus'){
            return next.handle(req)
        }

        let token = localStorage.getItem('acess_token')

        if(typeof token == 'string'){
            req = req.clone({setHeaders: {Authorization: `Bearer ${token}`}})
        }

        return next.handle(req)
    }
}