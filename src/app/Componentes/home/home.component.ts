import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { InfoPlatilloComponent } from "../info-platillo/info-platillo.component";

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  constructor(private router: Router){}

  GoToBuscar(){
    this.router.navigate(['/InfoPlatillo'])
  }

   GoToFiltrar(){
    this.router.navigate(['/FiltroPlatillo'])
  }
   GoToAleatorio(){
    this.router.navigate(['/PlatilloAleatorio'])
  }
}
