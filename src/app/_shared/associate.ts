import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { associateModel } from '../../model/associate';

@Injectable({
  providedIn: 'root'
})
export class Associate {
  apiBaseUrl = 'http://localhost:3000/';

  constructor(private http: HttpClient) { }

  // Fixed: Return Observable<associateModel[]> for array
  Getall(): Observable<associateModel[]> {
    return this.http.get<associateModel[]>(this.apiBaseUrl + `associate`);
  }

  Get(id: number): Observable<associateModel> {
    return this.http.get<associateModel>(this.apiBaseUrl + `associate/` + id);
  }

  Delete(id: number): Observable<associateModel> {
    return this.http.delete<associateModel>(this.apiBaseUrl + `associate/` + id);
  }

  Update(data: associateModel): Observable<associateModel> {
    return this.http.put<associateModel>(this.apiBaseUrl + `associate/` + data.id, data);
  }

  Create(data: associateModel): Observable<associateModel> {
    return this.http.post<associateModel>(this.apiBaseUrl + `associate/`, data);
  }
}
