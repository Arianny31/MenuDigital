import { Component } from '@angular/core';
import { FiltroPlatilloService } from '../../servicios/filtro-platillo.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filtro-platillo',
  imports: [FormsModule],
  templateUrl: './filtro-platillo.component.html',
  styleUrl: './filtro-platillo.component.css'
})
export class FiltroPlatilloComponent {
    img: string = '';
    platillos: any[] = [];
    letras: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    buscado: boolean = false;

  constructor(private filtroPlatilloService: FiltroPlatilloService) {}

  buscarPorLetra(letra: string) {
    if (letra.trim().length > 0) {
      this.buscado = true;
      this.filtroPlatilloService.getFiltroPlatillo(letra).subscribe(data => {
        if (data.meals && data.meals.length > 0) {
          this.platillos = data.meals;
          console.log(this.platillos);
        } else {
          this.platillos = [];
        }
      });
    } else {
      this.platillos = []
    }
  }

}


