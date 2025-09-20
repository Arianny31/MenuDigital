import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { MenuPrincipalComponent } from "./Componentes/menu-principal/menu-principal.component";
import {PlatilloInfoService} from "./servicios/platillo-info.service"
import {FiltroPlatilloService} from "./servicios/filtro-platillo.service"
import {PlatilloAleatorioService} from "./servicios/platillo-aleatorio.service"
import { NgModel } from '@angular/forms';
import { HomeComponent } from "./Componentes/home/home.component";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuPrincipalComponent, HomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  img: string='';
  platillo: string='';


  constructor(private platilloInfoService: PlatilloInfoService,
        private filtroPlatilloService: FiltroPlatilloService,
        private platilloAleatorioService: PlatilloAleatorioService
  ) {}

  ngOnInit(){
   this.platilloInfoService.getPlatilloPorNombre(this.platillo).subscribe(data => {
    const imageUrl = data.meals[0].strMealThumb;
    this.img = imageUrl;
  });

  this.filtroPlatilloService.getFiltroPlatillo(this.platillo).subscribe(data=>{
    const imageUrl = data.meals[0].strMealThumb;
    this.img = imageUrl;
  });

  this.platilloAleatorioService.getPlatilloAleatorio().subscribe(data=> {
    const imageUrl = data.meals[0].strMealThumb;
    this.img = imageUrl;
  })

}



}
