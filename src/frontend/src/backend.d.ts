import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StudentProfile {
    attendances: Array<Attendance>;
    feeStatus: FeeStatus;
    name: string;
    address: string;
    phone: string;
    classType: ClassType;
}
export type Time = bigint;
export interface ContactMessage {
    name: string;
    submittedAt: Time;
    email: string;
    message: string;
    phone: string;
}
export type ClassType = bigint;
export interface Attendance {
    present: boolean;
    date: Time;
}
export interface Application {
    name: string;
    submittedAt: Time;
    address: string;
    phone: string;
    classType: ClassType;
}
export enum FeeStatus {
    pending = "pending",
    paid = "paid"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAttendance(studentId: Principal, present: boolean): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllApplications(): Promise<Array<Application>>;
    getAllAttendanceRecords(): Promise<Array<[Principal, Array<Attendance>]>>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllStudents(): Promise<Array<StudentProfile>>;
    getCallerAttendance(): Promise<Array<Attendance>>;
    getCallerStudentProfile(): Promise<StudentProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPendingFeesCount(): Promise<bigint>;
    getStudentProfile(studentId: Principal): Promise<StudentProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    registerStudent(name: string, phone: string, classType: ClassType, address: string): Promise<void>;
    submitAdmissionForm(name: string, phone: string, classType: ClassType, address: string): Promise<bigint>;
    submitContactMessage(name: string, phone: string, email: string, message: string): Promise<void>;
    updateCallerStudentProfile(profile: StudentProfile): Promise<void>;
    updateStudentFeeStatus(studentId: Principal, status: FeeStatus): Promise<void>;
}
