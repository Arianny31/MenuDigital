import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { InfoPlatilloComponent } from './Componentes/info-platillo/info-platillo.component';
import { FiltroPlatilloComponent } from './Componentes/filtro-platillo/filtro-platillo.component';
import { PlatilloAleatorioComponent } from './Componentes/platillo-aleatorio/platillo-aleatorio.component';
import { HomeComponent } from './Componentes/home/home.component';

export const routes: Routes = [

  {path: 'Home' , component: HomeComponent},
  {path: 'InfoPlatillo', component: InfoPlatilloComponent},
  {path: 'FiltroPlatillo', component: FiltroPlatilloComponent},
  {path: 'PlatilloAleatorio', component: PlatilloAleatorioComponent}
];
