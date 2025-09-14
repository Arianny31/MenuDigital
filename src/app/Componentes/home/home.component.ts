import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PlatilloAleatorioService } from '../../servicios/platillo-aleatorio.service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  imagenesAleatorias: string[] = [];

  constructor(
    private router: Router,
    private platilloAleatorioService: PlatilloAleatorioService
  ) {}

  GoToBuscar() {
    this.router.navigate(['/InfoPlatillo']);
  }

  GoToFiltrar() {
    this.router.navigate(['/FiltroPlatillo']);
  }

  GoToAleatorio() {
    this.router.navigate(['/PlatilloAleatorio']);
  }

  ngOnInit() {
    for (let i = 0; i < 6; i++) {
      this.platilloAleatorioService.getPlatilloAleatorio().subscribe(data => {
          const imageUrl = data.meals[0].strMealThumb;
          this.imagenesAleatorias.push(imageUrl);

      });
    }
  }
}


