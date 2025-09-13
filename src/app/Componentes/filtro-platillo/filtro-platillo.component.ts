import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { FiltroPlatilloService } from '../../servicios/filtro-platillo.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filtro-platillo',
  imports: [FormsModule],
  templateUrl: './filtro-platillo.component.html',
  styleUrl: './filtro-platillo.component.css'
})
export class FiltroPlatilloComponent {
   @Input() platillo: string = '';
    img: string = '';
    platillos: any[] = [];

  constructor(private filtroPlatilloService: FiltroPlatilloService) {}

  buscarPlatillo() {
    if (this.platillo.trim().length > 0) {
      this.filtroPlatilloService.getFiltroPlatillo(this.platillo).subscribe(data => {
        if (data.meals && data.meals.length > 0) {
          this.platillos = data.meals;;
          console.log(this.platillos);
        } else {
          this.platillos = [];
        }
      });
  }

  /*constructor(private filtroPlatilloService: FiltroPlatilloService) {}

  buscarPlatillo() {
    if (this.platillo.trim().length > 0) {
      this.filtroPlatilloService.getFiltroPlatillo(this.platillo).subscribe(data => {
        if (data.meals && data.meals.length > 0) {
          this.img = data.meals[0].strMealThumb;
          console.log(this.img);
        } else {
          this.img = '';
        }
      });
    }
  }*/
  }
}

