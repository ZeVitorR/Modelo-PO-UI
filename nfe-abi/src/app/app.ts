import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { environment } from '../environments/environment';
import { ProAppConfigService } from '@totvs/protheus-lib-core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <router-outlet/>
  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('nfe-abi');

  ambiente:string = environment.ambiente

  public eventTarget
  private appConfig = inject(ProAppConfigService)

  constructor(){
    if( this.appConfig.insideProtheus()){
      this.appConfig.loadAppConfig();
      this.eventTarget = this.appConfig
    }
  }
}
