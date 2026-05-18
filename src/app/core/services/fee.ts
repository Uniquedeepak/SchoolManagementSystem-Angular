import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environment';

export interface FeeDemandModel {
  id: string;
  studentName: string;
  studentClass: string;
  month: string;
  totalAmount: number;
  concessionAmount: number;
  lateFee: number;
  netPayable: number;
  isPaid: boolean;
  dueDate: string;
  details: FeeDemandDetailModel[];
}

export interface FeeDemandDetailModel {
  id: string;
  feeHead: string;
  amount: number;
}

@Injectable({
  providedIn: 'root'
})
export class FeeService {

  private baseUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  // ================= COLLECT =================
  collect(data: any) {
    return this.http.post<any>(`${this.baseUrl}/Fee/collect`, data);
  }

  // ================= DEMAND =================
  getDemand() {
    return this.http.get<FeeDemandModel[]>(`${this.baseUrl}/FeeDemand`);
  }

  getFeeDemands(studentId: string) {
    return this.http.get<FeeDemandModel[]>(
      `${this.baseUrl}/FeeDemand/demands/${studentId}`
    );
  }

  // ================= SETUP =================
  createFeeType(data: any) {
    return this.http.post(`${this.baseUrl}/FeeSetup/fee-type`, data);
  }

   // ================= FEE TYPE =================
getFeeTypes() {
  return this.http.get<any[]>(`${this.baseUrl}/FeeSetup/fee-type`);
}

updateFeeType(id: string, data: any) {
  return this.http.put(`${this.baseUrl}/FeeSetup/fee-type/${id}`, data);
}

deleteFeeType(id: string) {
  return this.http.delete(`${this.baseUrl}/FeeSetup/fee-type/${id}`);
}

// ================= STRUCTURE =================
getStructures() {
  return this.http.get<any[]>(`${this.baseUrl}/FeeSetup/fee-structure`);
}

updateStructure(id: string, data: any) {
  return this.http.put(`${this.baseUrl}/FeeSetup/fee-structure/${id}`, data);
}

deleteStructure(id: string) {
  return this.http.delete(`${this.baseUrl}/FeeSetup/fee-structure/${id}`);
}

  createStructure(data: any) {
    return this.http.post(`${this.baseUrl}/FeeSetup/fee-structure`, data);
  }

  // ================= LATE RULE =================
  getLateRules() {
    return this.http.get<any[]>(`${this.baseUrl}/LateFeeRule`);
  }

  createLateRule(data: any) {
    return this.http.post(`${this.baseUrl}/LateFeeRule`, data);
  }

  // ➕ UPDATE Late Fee Rule
  updateLateRule(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/LateFeeRule/${id}`, data);
  }

  // ➕ DELETE Late Fee Rule
  deleteLateRule(id: string) {
    return this.http.delete(`${this.baseUrl}/LateFeeRule/${id}`);
  }

  // ================= RECEIPT =================
  getReceiptUrl(receiptNo: string, download = true) {
    return `${this.baseUrl}/Receipt/${receiptNo}?download=${download}`;
  }
}