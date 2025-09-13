import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-info-platillo',
  imports: [],
  templateUrl: './info-platillo.component.html',
  styleUrl: './info-platillo.component.css'
})
export class InfoPlatilloComponent {
  @Input() platillo: string ='';
  @Output() imagenPlatillo: EventEmitter <string> = new EventEmitter();

 ShowImg(){
  this.imagenPlatillo.emit()
 }
}
