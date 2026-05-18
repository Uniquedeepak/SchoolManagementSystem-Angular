import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay, tap } from 'rxjs';
import { environment } from '../../../environment';

export interface LookupItem {
  id: string;
  name: string;
  displayOrder: number;
  isActive?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class MasterService {

  private baseUrl = `${environment.apiUrl}/master`;

  constructor(private http: HttpClient) {}

  // ================= CACHE =================

  private cache = new Map<string, Observable<LookupItem[]>>();

  private getCached(endpoint: string): Observable<LookupItem[]> {

    if (!this.cache.has(endpoint)) {

      const request = this.http
        .get<LookupItem[]>(`${this.baseUrl}/${endpoint}`)
        .pipe(shareReplay(1));

      this.cache.set(endpoint, request);
    }

    return this.cache.get(endpoint)!;
  }

  clearCache(endpoint?: string) {

    if (endpoint) {
      this.cache.delete(endpoint);
      return;
    }

    this.cache.clear();
  }

  // ================= GENERIC CRUD =================

  getMaster(
    endpoint: string,
    sortBy?: string,
    sortOrder: string = 'asc'
  ): Observable<LookupItem[]> {

    if (!sortBy) {
      return this.getCached(endpoint);
    }

    return this.http.get<LookupItem[]>(
      `${this.baseUrl}/${endpoint}?sortBy=${sortBy}&sortOrder=${sortOrder}`
    );
  }

  createMaster(
    endpoint: string,
    payload: any
  ): Observable<any> {

    return this.http
      .post(`${this.baseUrl}/${endpoint}`, payload)
      .pipe(
        tap(() => this.clearCache(endpoint))
      );
  }

  updateMaster(
    endpoint: string,
    id: string,
    payload: any
  ): Observable<any> {

    return this.http
      .put(`${this.baseUrl}/${endpoint}/${id}`, payload)
      .pipe(
        tap(() => this.clearCache(endpoint))
      );
  }

 deleteMaster(endpoint: string,id: string): Observable<any> {
    return this.http
      .delete(
        `${this.baseUrl}/${endpoint}/${id}`,
        { responseType: 'text' }
      )
      .pipe(
        tap(() => this.clearCache(endpoint))
      );
  }

  // ================= LOOKUPS =================

  getclassmasters() {
    return this.getCached('classmaster');
  }

  getclasstreams() {
    return this.getCached('class-streams');
  }

  getsections() {
    return this.getCached('sections');
  }

  getConcessionTypes() {
    return this.getCached('concession-types');
  }

  getFeeFrequencies() {
    return this.getCached('fee-frequencies');
  }

  getFeeTypes() {
    return this.getCached('fee-types');
  }

  getStudentCategories() {
    return this.getCached('student-categories');
  }

  getTransportRoutes() {
    return this.getCached('transport-routes');
  }
}