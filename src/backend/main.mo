import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();

  type ClassType = Nat; // 9, 10, 11, 12

  type FeeStatus = {
    #paid;
    #pending;
  };

  type Attendance = {
    date : Time.Time;
    present : Bool;
  };

  type StudentProfile = {
    name : Text;
    phone : Text;
    classType : ClassType;
    address : Text;
    feeStatus : FeeStatus;
    attendances : [Attendance];
  };

  type Application = {
    name : Text;
    phone : Text;
    classType : ClassType;
    address : Text;
    submittedAt : Time.Time;
  };

  type ContactMessage = {
    name : Text;
    phone : Text;
    email : Text;
    message : Text;
    submittedAt : Time.Time;
  };

  module Application {
    public func compareBySubmittedAt(a : Application, b : Application) : Order.Order {
      Int.compare(b.submittedAt, a.submittedAt);
    };
  };

  module ContactMessage {
    public func compareBySubmittedAt(a : ContactMessage, b : ContactMessage) : Order.Order {
      Int.compare(b.submittedAt, a.submittedAt);
    };
  };

  module StudentProfile {
    public func compare(a : StudentProfile, b : StudentProfile) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  var nextMessageId = 0;

  let students = Map.empty<Principal, StudentProfile>();
  let applications = Map.empty<Nat, Application>();
  let messages = Map.empty<Nat, ContactMessage>();

  include MixinAuthorization(accessControlState);

  public shared ({ caller }) func submitAdmissionForm(name : Text, phone : Text, classType : ClassType, address : Text) : async Nat {
    let id = applications.size();
    let application : Application = {
      name;
      phone;
      classType;
      address;
      submittedAt = Time.now();
    };
    applications.add(id, application);
    id;
  };

  public shared ({ caller }) func registerStudent(name : Text, phone : Text, classType : ClassType, address : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can register as students");
    };

    if (students.containsKey(caller)) {
      Runtime.trap("already registered");
    };

    let student : StudentProfile = {
      name;
      phone;
      classType;
      address;
      feeStatus = #pending;
      attendances = [];
    };

    students.add(caller, student);
  };

  public query ({ caller }) func getCallerStudentProfile() : async ?StudentProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view student profiles");
    };
    students.get(caller);
  };

  public query ({ caller }) func getStudentProfile(studentId : Principal) : async ?StudentProfile {
    if (caller != studentId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("unauthorized");
    };
    students.get(studentId);
  };

  public shared ({ caller }) func updateCallerStudentProfile(profile : StudentProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can update student profiles");
    };

    switch (students.get(caller)) {
      case (null) { Runtime.trap("not registered") };
      case (?existing) {
        let updated : StudentProfile = {
          profile with
          attendances = existing.attendances;
          feeStatus = existing.feeStatus;
        };
        students.add(caller, updated);
      };
    };
  };

  public shared ({ caller }) func updateStudentFeeStatus(studentId : Principal, status : FeeStatus) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update fee status");
    };

    switch (students.get(studentId)) {
      case (null) { Runtime.trap("student not found") };
      case (?profile) {
        let updated : StudentProfile = {
          profile with
          feeStatus = status;
        };
        students.add(studentId, updated);
      };
    };
  };

  public shared ({ caller }) func addAttendance(studentId : Principal, present : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add attendance records");
    };

    switch (students.get(studentId)) {
      case (null) { Runtime.trap("student not found") };
      case (?profile) {
        let newAttendance : Attendance = {
          date = Time.now();
          present;
        };
        let oldAttendances = List.fromArray<Attendance>(profile.attendances);
        oldAttendances.add(newAttendance);
        let updated : StudentProfile = {
          profile with
          attendances = oldAttendances.toArray();
        };
        students.add(studentId, updated);
      };
    };
  };

  public query ({ caller }) func getCallerAttendance() : async [Attendance] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view attendance records");
    };

    switch (students.get(caller)) {
      case (null) { [] };
      case (?profile) { profile.attendances };
    };
  };

  public query ({ caller }) func getAllApplications() : async [Application] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all applications");
    };

    applications.values().toArray().sort(Application.compareBySubmittedAt);
  };

  public shared ({ caller }) func submitContactMessage(name : Text, phone : Text, email : Text, message : Text) : async () {
    let id = nextMessageId;
    nextMessageId += 1;

    let contact : ContactMessage = {
      name;
      phone;
      email;
      message;
      submittedAt = Time.now();
    };

    messages.add(id, contact);
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all contact messages");
    };

    messages.values().toArray().sort(ContactMessage.compareBySubmittedAt);
  };

  public query ({ caller }) func getAllStudents() : async [StudentProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all students");
    };

    students.values().toArray().sort();
  };

  public query ({ caller }) func getPendingFeesCount() : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view pending fees count");
    };

    students.values().toArray().filter(func(profile) { profile.feeStatus == #pending }).size();
  };

  public query ({ caller }) func getAllAttendanceRecords() : async [(Principal, [Attendance])] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all attendance records");
    };

    students.entries().toArray().map(
      func((id, profile)) { (id, profile.attendances) }
    );
  };
};
