import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { StudentListModel } from '../models/studentListModel';
import { StudentModel } from '../models/student';
import { environment } from '../../../environment';

@Injectable({
  providedIn: 'root',
})
export class Student {

    private baseUrl = `${environment.apiUrl}/student`;

  constructor(private http: HttpClient) {}

  // ================= LIST =================
  getAll(): Observable<StudentListModel[]> {
    return this.http.get<StudentListModel[]>(this.baseUrl);
  }

  // ================= DETAIL =================
  getById(id: string): Observable<StudentModel> {
    return this.http.get<StudentModel>(`${this.baseUrl}/${id}`);
  }

  getByClassRoom(classRoomId: string): Observable<StudentModel[]> {
    return this.http.get<StudentModel[]>(`${this.baseUrl}/students/${classRoomId}`);
  }

  // ================= CREATE =================
  create(data: FormData): Observable<any> {
    return this.http.post<any>(this.baseUrl, data);
  }

  // ================= UPDATE =================
  update(id: string, data: FormData): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, data);
  }

  // ================= DELETE =================
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  getPhotoUrl(path: string): string {
    if (!path) return '';

    if (path.startsWith('http')) {
      return path;
    }

    return `${environment.staticFileUrl}/${path}`;
  }
}