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
  intervalId: any;
  cargando: boolean = false;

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
    this.cargarImagenes();
    this.intervalId = setInterval(() => {
      this.cargarImagenes();
    }, 20000); // Recarga cada   20 segundos
  }

  cargarImagenes() {
    this.cargando = true;
    this.imagenesAleatorias = [];
    let cargadas = 0;
    for (let i = 0; i < 6; i++) {
      this.platilloAleatorioService.getPlatilloAleatorio().subscribe(data => {
        const imageUrl = data.meals[0].strMealThumb;
        this.imagenesAleatorias.push(imageUrl);
        cargadas++;
        if (cargadas === 6) {
          this.cargando = false;
        }
      });
    }
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}


