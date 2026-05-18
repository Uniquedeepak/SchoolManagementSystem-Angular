import {
  BloodGroup,
  Gender,
  StudentStatus
} from "../Enums/enums";

export interface StudentModel {

  // ================= BASIC =================
  id: string;
  admissionNo: string;
  firstName: string;
  lastName?: string;
  fullName: string;

  // ================= CBSE =================
  cbseRegistrationNo?: string;
  rollNo?: string;
  apaarId?: string;
  aadhaarNo?: string;
  pan?: string;

  // ================= PERSONAL =================
  dob?: string;
  gender: Gender;
  bloodGroup?: BloodGroup;
  nationality?: string;
  motherTongue?: string;

  photoUrl?: string;

  // for upload
  photo?: File;

  // ================= CATEGORY =================
  studentCategoryId?: string;
  studentCategoryName?: string;
  religion?: string;
  caste?: string;

  // ================= FAMILY =================
  fatherName?: string;
  fatherMobile?: string;
  motherName?: string;
  motherMobile?: string;
  emergencyContactNo?: string;

  // ================= ADDRESS =================
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  district?: string;
  state?: string;
  pincode?: string;

  // ================= ACADEMIC =================
  classRoomId: string;

  className: string;
  sectionName: string;
  streamName?: string;

  academicSessionId: string;
  academicSessionName: string;

  admissionDate?: string;
  previousSchool?: string;

  tcNumber?: string;
  tcDate?: string;

  // ================= STATUS =================
  status: StudentStatus;
  isActive: boolean;

  // ================= TRANSPORT =================
  studentTransportId?: string;
  transportRouteId?: string;
  transportRouteName?: string;
  monthlyTransportFee?: number;
  hasTransport: boolean;

  // ================= FEES SUMMARY =================
  totalDemand: number;
  totalPaid: number;
  totalDue: number;
}