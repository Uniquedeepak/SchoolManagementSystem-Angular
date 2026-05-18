import { StudentStatus } from "../Enums/enums";

export interface StudentListModel {

  // ================= BASIC =================
  id: string;
  admissionNo: string;
  fullName: string;

  // ================= CLASS =================
  classRoomId: string;

  className: string;
  sectionName: string;
  streamName?: string;

  academicSessionId: string;
  academicSessionName: string;

  // ================= STATUS =================
  status: StudentStatus;
  isActive: boolean;

  // ================= PHOTO =================
  photoUrl?: string;
}