import { Injectable } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Smartphone } from '../models/smartphone.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SmartphoneService {
  private smartphones: Smartphone[] = [
    
  ];
  constructor(private http : HttpClient) {}
  private apiurl ="https://localhost:44395/api/smartphone";
  getSmartphones(): Observable <Smartphone[]> {
    return this.http.get<any>(this.apiurl).pipe(map(res => res.resultat.items));;

  }

  addSmartphone(phone: Omit<Smartphone,"id">): Observable <Smartphone> {
    
    return this.http.post<Smartphone>(this.apiurl, phone);
  }
  updateSmartphone(phone: Smartphone) {
    // Preserve string ids (GUIDs), only convert to number if id is numeric
    let payload: Smartphone;
    payload = { ...phone, id: (phone.id) };
    return this.http.put<Smartphone>(this.apiurl, payload);
  }
  deleteSmartphone(Id:string) : Observable<void> {
    
     
    return this.http.delete<void>(`${this.apiurl}/${Id}`);
  
  }
   getSmartphonebyId(Id:string) : Observable<void> {
    
     
    return this.http.get<void>(`${this.apiurl}/${Id}`);
  
  }
}
