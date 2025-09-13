import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlatilloInfoService {

  constructor(private http: HttpClient) {}

getPlatilloPorNombre(nombre: string) {
  return this.http.get<any>(`https://www.themealdb.com/api/json/v1/1/search.php?s=${nombre}`);
}

}

