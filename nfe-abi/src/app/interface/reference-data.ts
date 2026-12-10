import { BaseRegister } from "./base-register";

export interface Company extends BaseRegister {
    taxId:string;
    tradeName:string;
}

export interface Index extends BaseRegister {}

export interface InstallmentType extends BaseRegister {
    finality:string;
}

export interface CostCenter extends BaseRegister {
    companyId:string;
}

export interface Project extends BaseRegister {
    companyId:string;
}

export interface FinancialCategory extends BaseRegister {}