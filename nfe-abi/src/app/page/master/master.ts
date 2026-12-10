import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { PoMenuItem, PoMenuModule, PoPageModule, PoContextMenuModule, PoDialogService } from '@po-ui/ng-components';
import { ProAppConfigService } from '@totvs/protheus-lib-core';

@Component({
  selector: 'app-master',
  imports: [PoMenuModule, PoPageModule, RouterModule, PoContextMenuModule],
  templateUrl: './master.html',
  styleUrl: './master.css',
})
export class Master {
  public title:string = ''
  private route = inject(Router);
  #appConfig = inject(ProAppConfigService)
  #dialog = inject(PoDialogService);
  
  menus: Array<PoMenuItem> = [
    {
      label: 'Dashboard',
      //action: this.printMenuAction.bind(this),
      icon: 'an an-list-dashes',
      shortLabel: 'Dashboard'
    },
    {
      label: 'Contratos',
      //action: this.printMenuAction.bind(this),
      icon: 'an an-file-text',
      shortLabel: 'Contratos'
    },
    {
      label: 'Parcelas e Baixas',
      //action: this.printMenuAction.bind(this),
      icon: 'an an-coins',
      shortLabel: 'Parcelas e Baixas'
    },
    {
      label: 'Notas Fiscais',
      //action: this.printMenuAction.bind(this),
      icon: 'an an-note',
      shortLabel: 'Notas Fiscais'
    },
    {
      label: 'Eventos',
      //action: this.printMenuAction.bind(this),
      icon: 'an an-calendar-check',
      shortLabel: 'Eventos'
    },
    {
      label: 'Cadastros',
      icon: 'an an-books',
      shortLabel: 'Cadastros',
      subItems: [
        { 
          label: 'Empreendimentos'
          //action: this.printMenuAction.bind(this), 
          // link: 'http://trabalho.gov.br/' 
        },
        { 
          label: 'Lotes', 
          // action: this.printMenuAction.bind(this), 
          // link: 'http://www.sindpd.com.br/' 
        }
      ]
    },
    
  ]

  clickItemMenu(menu: PoMenuItem):void{
    this.title = menu.label
  }


  clickItemLogof(){
    if (this.#appConfig.insideProtheus()){
      this.#appConfig.callAppClose(false)
    }else{
      this.#dialog.confirm({
        title: 'Confirmação de logoff',
        message: 'Confirma o logoff da aplicação?',
        confirm: () => {
          localStorage.clear();
          location.reload();
        },
        cancel: () => {

        }
      })
    }
  }
}
