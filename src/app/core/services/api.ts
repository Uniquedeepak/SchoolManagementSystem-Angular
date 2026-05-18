import { Injectable } from '@angular/core';
import { environment } from '../../../environment';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface SessionModel {
  id?: string;
  name: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Api {

  constructor(private http: HttpClient) {}

  private sessionUrl = `${environment.apiUrl}/session`;

  // ================= GET ALL =================
  getAll(): Observable<SessionModel[]> {
    return this.http.get<SessionModel[]>(this.sessionUrl);
  }

  // ================= CREATE =================
  create(data: SessionModel): Observable<SessionModel> {
    return this.http.post<SessionModel>(this.sessionUrl, data);
  }

  // ================= Activate =================
  activate(id: string): Observable<SessionModel> {
    return this.http.post<SessionModel>(`${this.sessionUrl}/activate/${id}`, {});
  }

  // ================= UPDATE =================
  update(id: string, data: SessionModel): Observable<SessionModel> {
    return this.http.put<SessionModel>(`${this.sessionUrl}/${id}`, data);
  }

  // ================= DELETE =================
  delete(id: string): Observable<any> {
    return this.http.delete(`${this.sessionUrl}/${id}`);
  }
}
