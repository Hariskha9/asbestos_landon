import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Emailapi {
  private apiUrl = 'http://127.0.0.1:8000/api/send-email'; // Laravel backend endpoint

  constructor(private http: HttpClient) {}

  sendEmail(payload: any) {
    return this.http.post<any>(this.apiUrl, payload);
  }
}
