import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { ApiResponse } from '../interface/api-response';
import { Company, CostCenter, FinancialCategory, Index, InstallmentType, Project } from '../interface/reference-data';

@Injectable({
  providedIn: 'root',
})
export class Paggo {
  #http      = inject(HttpClient)
  #url       = environment.url
  #rotaPaggo = 'api/nfe/v1'

  constructor(){}

  public getCompanies(): Observable<ApiResponse<Company>>{
    let urlConsulta: string = `${this.#url}/${this.#rotaPaggo}/companies`
    return this.#http.get<ApiResponse<Company>>(urlConsulta)
  }

  public getIndexers(): Observable<ApiResponse<Index>>{
    let urlConsulta: string = `${this.#url}/${this.#rotaPaggo}/indexers`
    return this.#http.get<ApiResponse<Index>>(urlConsulta)
  }

  public getInstallmentTypes(): Observable<ApiResponse<InstallmentType>>{
    let urlConsulta: string = `${this.#url}/${this.#rotaPaggo}/installment-types`
    return this.#http.get<ApiResponse<InstallmentType>>(urlConsulta)
  }

  public getCostCenters(): Observable<ApiResponse<CostCenter>>{
    let urlConsulta: string = `${this.#url}/${this.#rotaPaggo}/cost-centers`
    return this.#http.get<ApiResponse<CostCenter>>(urlConsulta)
  }

  public getProjects(): Observable<ApiResponse<Project>>{
    let urlConsulta: string = `${this.#url}/${this.#rotaPaggo}/projects`
    return this.#http.get<ApiResponse<Project>>(urlConsulta)
  }

  public getFinancialCategories(): Observable<ApiResponse<FinancialCategory>>{
    let urlConsulta: string = `${this.#url}/${this.#rotaPaggo}/financial-categories`
    return this.#http.get<ApiResponse<FinancialCategory>>(urlConsulta)
  }
}
