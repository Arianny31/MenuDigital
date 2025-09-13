import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { MenuPrincipalComponent } from "./Componentes/menu-principal/menu-principal.component";
import {PlatilloInfoService} from "./servicios/platillo-info.service"
import {FiltroPlatilloService} from "./servicios/filtro-platillo.service"
import {PlatilloAleatorioService} from "./servicios/platillo-aleatorio.service"


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuPrincipalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  img: string='';

  constructor(private platilloInfoService: PlatilloInfoService,
        private filtroPlatilloService: FiltroPlatilloService,
        private platilloAleatorioService: PlatilloAleatorioService
  ) {}

  ngOnInit(){
   this.platilloInfoService.getPlatillo().subscribe(data => {
    console.log(data);
    this.img=data.message;
  });

  this.filtroPlatilloService.getFiltroPlatillo().subscribe(data=>{
    console.log(data);
  });

  this.platilloAleatorioService.getPlatilloAleatorio().subscribe(data=> {
    console.log(data);
  })

}



}
