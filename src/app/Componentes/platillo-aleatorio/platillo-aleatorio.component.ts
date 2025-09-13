import { Component } from '@angular/core';
import { PlatilloAleatorioService } from '../../servicios/platillo-aleatorio.service';

@Component({
  selector: 'app-platillo-aleatorio',
  imports: [],
  templateUrl: './platillo-aleatorio.component.html',
  styleUrl: './platillo-aleatorio.component.css'
})
export class PlatilloAleatorioComponent {
  img: string = '';
  nombre: string = '';
  instrucciones: string = '';
  ingrediente1: string = ''
  medida1: string = ''

  constructor(private platilloAleatorioService: PlatilloAleatorioService) {}

  ngOnInit() {
    this.platilloAleatorioService.getPlatilloAleatorio().subscribe(data => {
      const imageUrl = data.meals[0].strMealThumb;
      const nombre = data.meals[0].strMeal;
      const instrucciones = data.meals[0].strInstructions;
      const ingrediente1 = data.meals[0].strIngredient1;
      const medida1 = data.meals[0].strMeasure1;
      this.img = imageUrl;
      this.nombre = nombre;
      this.instrucciones = instrucciones;
      this.ingrediente1 = ingrediente1;
      this.medida1 = medida1;


    });
  }  CambiarPlatillo() {
    for (let i = 0; i < 1; i++) {
       this.platilloAleatorioService.getPlatilloAleatorio().subscribe(data => {
      const imageUrl = data.meals[i].strMealThumb;
      const nombre = data.meals[i].strMeal;
      const instrucciones = data.meals[i].strInstructions;
      const ingrediente1 = data.meals[i].strIngredient1;
      const medida1 = data.meals[i].strMeasure1;
      this.img = imageUrl;
      this.nombre = nombre;
      this.instrucciones = instrucciones;
      this.ingrediente1 = ingrediente1;
      this.medida1 = medida1;
       });

    }
}
}
