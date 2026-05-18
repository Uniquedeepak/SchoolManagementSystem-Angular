import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment';

export interface ClassModel {

  // ================= META =================
  displayName: string;
  capacity: number;
  isActive: boolean;

  // ================= CLASS =================
  classMasterId: string;
  className: string;

  // ================= SECTION =================
  sectionId: string;
  sectionName: string;

  // ================= STREAM =================
  streamId?: string;
  streamName?: string;

  // ================= SESSION =================
  academicSessionId: string;
  academicSessionName: string;
}


@Injectable({
  providedIn: 'root',
})
export class Class {

  private baseUrl = `${environment.apiUrl}/class`;

  constructor(private http: HttpClient) {}

  // ================= GET ALL =================
  getAll(sortBy?: string,sortOrder: string = 'asc'): Observable<ClassModel[]> {
    let url = this.baseUrl;
    if (sortBy) {
      url +=
        `?sortBy=${sortBy}` +
        `&sortOrder=${sortOrder}`;
    }
    return this.http.get<ClassModel[]>(url);
  }

  // ================= CREATE =================
  create(data: ClassModel): Observable<ClassModel> {
    return this.http.post<ClassModel>(this.baseUrl, data);
  }

  // ================= UPDATE =================
  update(id: string, data: ClassModel): Observable<ClassModel> {
    return this.http.put<ClassModel>(`${this.baseUrl}/${id}`, data);
  }

  // ================= DELETE =================
  delete(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}