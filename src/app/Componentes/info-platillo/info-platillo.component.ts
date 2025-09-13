import { Component, Input} from '@angular/core';
import { PlatilloInfoService } from '../../servicios/platillo-info.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-info-platillo',
  imports: [FormsModule],
  templateUrl: './info-platillo.component.html',
  styleUrl: './info-platillo.component.css'
})
export class InfoPlatilloComponent {
  @Input() platillo: string = '';
  img: string = '';
  activo: boolean = false;

  constructor(private platilloInfoService: PlatilloInfoService) {}

  buscarPlatillo() {
    if (this.platillo.trim().length > 0) {
      this.platilloInfoService.getPlatilloPorNombre(this.platillo).subscribe(data => {
        if (data.meals && data.meals.length > 0) {
          this.img = data.meals[0].strMealThumb;
          console.log(this.img);
          this.activo = true;
        } else {
          this.img = '';
        }
      });
    }
  }
}
