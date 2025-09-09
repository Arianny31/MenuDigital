import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { MenuPrincipalComponent } from "./Componentes/menu-principal/menu-principal.component";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuPrincipalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  // platillo: string =""
  // constructor (private PlatilloInfoService: platilloClase){}

  // ngOnInit(){
  //   this.platillo = this.PlatilloInfoService.getPlatillo()

}
