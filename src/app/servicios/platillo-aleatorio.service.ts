import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlatilloAleatorioService {

   constructor(private http: HttpClient) {}

  getPlatilloAleatorio(): Observable <any> {
    return this.http.get("https://themealdb.com/api/json/v1/1/random.php ")
  }
}

