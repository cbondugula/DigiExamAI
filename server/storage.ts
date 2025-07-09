import { 
  users, students, subjects, examinations, questionPapers, examRegistrations, 
  hallTickets, answerScripts, evaluations, results, aiAnalytics, proctoringSessions, notifications,
  type User, type Student, type Subject, type Examination, type QuestionPaper, type ExamRegistration,
  type HallTicket, type AnswerScript, type Evaluation, type Result, type AIAnalytics,
  type ProctoringSession, type Notification,
  type InsertUser, type InsertStudent, type InsertSubject, type InsertExamination,
  type InsertQuestionPaper, type InsertExamRegistration, type InsertHallTicket,
  type InsertAnswerScript, type InsertEvaluation, type InsertResult, type InsertAIAnalytics,
  type InsertProctoringSession, type InsertNotification
} from '@shared/schema';

// Storage interface for examination platform
export interface IStorage {
  // User management
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, user: Partial<InsertUser>): Promise<User>;
  getUsersByRole(role: string): Promise<User[]>;
  
  // Student management
  getStudent(id: number): Promise<Student | undefined>;
  getStudentByUserId(userId: number): Promise<Student | undefined>;
  getStudentByRollNumber(rollNumber: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  updateStudent(id: number, student: Partial<InsertStudent>): Promise<Student>;
  getStudentsByProgram(program: string, year?: number): Promise<Student[]>;
  
  // Subject management
  getSubject(id: number): Promise<Subject | undefined>;
  getSubjectByCode(code: string): Promise<Subject | undefined>;
  createSubject(subject: InsertSubject): Promise<Subject>;
  updateSubject(id: number, subject: Partial<InsertSubject>): Promise<Subject>;
  getSubjectsByDepartment(department: string): Promise<Subject[]>;
  
  // Examination management
  getExamination(id: number): Promise<Examination | undefined>;
  createExamination(examination: InsertExamination): Promise<Examination>;
  updateExamination(id: number, examination: Partial<InsertExamination>): Promise<Examination>;
  getExaminationsBySubject(subjectId: number): Promise<Examination[]>;
  getUpcomingExaminations(): Promise<Examination[]>;
  
  // Question paper management
  getQuestionPaper(id: number): Promise<QuestionPaper | undefined>;
  createQuestionPaper(questionPaper: InsertQuestionPaper): Promise<QuestionPaper>;
  updateQuestionPaper(id: number, questionPaper: Partial<InsertQuestionPaper>): Promise<QuestionPaper>;
  getQuestionPapersByExam(examId: number): Promise<QuestionPaper[]>;
  
  // Exam registration management
  getExamRegistration(id: number): Promise<ExamRegistration | undefined>;
  createExamRegistration(registration: InsertExamRegistration): Promise<ExamRegistration>;
  updateExamRegistration(id: number, registration: Partial<InsertExamRegistration>): Promise<ExamRegistration>;
  getRegistrationsByStudent(studentId: number): Promise<ExamRegistration[]>;
  getRegistrationsByExam(examId: number): Promise<ExamRegistration[]>;
  
  // Hall ticket management
  getHallTicket(id: number): Promise<HallTicket | undefined>;
  createHallTicket(hallTicket: InsertHallTicket): Promise<HallTicket>;
  getHallTicketByRegistration(registrationId: number): Promise<HallTicket | undefined>;
  
  // Answer script management
  getAnswerScript(id: number): Promise<AnswerScript | undefined>;
  createAnswerScript(answerScript: InsertAnswerScript): Promise<AnswerScript>;
  updateAnswerScript(id: number, answerScript: Partial<InsertAnswerScript>): Promise<AnswerScript>;
  getAnswerScriptsByExam(examId: number): Promise<AnswerScript[]>;
  
  // Evaluation management
  getEvaluation(id: number): Promise<Evaluation | undefined>;
  createEvaluation(evaluation: InsertEvaluation): Promise<Evaluation>;
  updateEvaluation(id: number, evaluation: Partial<InsertEvaluation>): Promise<Evaluation>;
  getEvaluationsByEvaluator(evaluatorId: number): Promise<Evaluation[]>;
  
  // Result management
  getResult(id: number): Promise<Result | undefined>;
  createResult(result: InsertResult): Promise<Result>;
  updateResult(id: number, result: Partial<InsertResult>): Promise<Result>;
  getResultsByStudent(studentId: number): Promise<Result[]>;
  getResultsByExam(examId: number): Promise<Result[]>;
  
  // AI Analytics
  getAIAnalytics(id: number): Promise<AIAnalytics | undefined>;
  createAIAnalytics(analytics: InsertAIAnalytics): Promise<AIAnalytics>;
  getAnalyticsByEntity(entityType: string, entityId: number): Promise<AIAnalytics[]>;
  
  // Proctoring sessions
  getProctoringSession(id: number): Promise<ProctoringSession | undefined>;
  createProctoringSession(session: InsertProctoringSession): Promise<ProctoringSession>;
  updateProctoringSession(id: number, session: Partial<InsertProctoringSession>): Promise<ProctoringSession>;
  
  // Notifications
  getNotification(id: number): Promise<Notification | undefined>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  getNotificationsByUser(userId: number): Promise<Notification[]>;
  markNotificationAsRead(id: number): Promise<void>;
}

// In-memory storage implementation
export class MemStorage implements IStorage {
  private users: User[] = [];
  private students: Student[] = [];
  private subjects: Subject[] = [];
  private examinations: Examination[] = [];
  private questionPapers: QuestionPaper[] = [];
  private examRegistrations: ExamRegistration[] = [];
  private hallTickets: HallTicket[] = [];
  private answerScripts: AnswerScript[] = [];
  private evaluations: Evaluation[] = [];
  private results: Result[] = [];
  private aiAnalytics: AIAnalytics[] = [];
  private proctoringSessions: ProctoringSession[] = [];
  private notifications: Notification[] = [];
  
  private nextId = 1;
  
  private generateId(): number {
    return this.nextId++;
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.find(u => u.id === id);
  }
  
  async getUserByUsername(username: string): Promise<User | undefined> {
    return this.users.find(u => u.username === username);
  }
  
  async getUserByEmail(email: string): Promise<User | undefined> {
    return this.users.find(u => u.email === email);
  }
  
  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      id: this.generateId(),
      ...user,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }
  
  async updateUser(id: number, user: Partial<InsertUser>): Promise<User> {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new Error('User not found');
    
    this.users[index] = { ...this.users[index], ...user, updatedAt: new Date() };
    return this.users[index];
  }
  
  async getUsersByRole(role: string): Promise<User[]> {
    return this.users.filter(u => u.role === role);
  }

  // Student methods
  async getStudent(id: number): Promise<Student | undefined> {
    return this.students.find(s => s.id === id);
  }
  
  async getStudentByUserId(userId: number): Promise<Student | undefined> {
    return this.students.find(s => s.userId === userId);
  }
  
  async getStudentByRollNumber(rollNumber: string): Promise<Student | undefined> {
    return this.students.find(s => s.rollNumber === rollNumber);
  }
  
  async createStudent(student: InsertStudent): Promise<Student> {
    const newStudent: Student = {
      id: this.generateId(),
      ...student,
      createdAt: new Date(),
    };
    this.students.push(newStudent);
    return newStudent;
  }
  
  async updateStudent(id: number, student: Partial<InsertStudent>): Promise<Student> {
    const index = this.students.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Student not found');
    
    this.students[index] = { ...this.students[index], ...student };
    return this.students[index];
  }
  
  async getStudentsByProgram(program: string, year?: number): Promise<Student[]> {
    return this.students.filter(s => s.program === program && (!year || s.year === year));
  }

  // Subject methods
  async getSubject(id: number): Promise<Subject | undefined> {
    return this.subjects.find(s => s.id === id);
  }
  
  async getSubjectByCode(code: string): Promise<Subject | undefined> {
    return this.subjects.find(s => s.code === code);
  }
  
  async createSubject(subject: InsertSubject): Promise<Subject> {
    const newSubject: Subject = {
      id: this.generateId(),
      ...subject,
      createdAt: new Date(),
    };
    this.subjects.push(newSubject);
    return newSubject;
  }
  
  async updateSubject(id: number, subject: Partial<InsertSubject>): Promise<Subject> {
    const index = this.subjects.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Subject not found');
    
    this.subjects[index] = { ...this.subjects[index], ...subject };
    return this.subjects[index];
  }
  
  async getSubjectsByDepartment(department: string): Promise<Subject[]> {
    return this.subjects.filter(s => s.department === department);
  }

  // Examination methods
  async getExamination(id: number): Promise<Examination | undefined> {
    return this.examinations.find(e => e.id === id);
  }
  
  async createExamination(examination: InsertExamination): Promise<Examination> {
    const newExamination: Examination = {
      id: this.generateId(),
      ...examination,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.examinations.push(newExamination);
    return newExamination;
  }
  
  async updateExamination(id: number, examination: Partial<InsertExamination>): Promise<Examination> {
    const index = this.examinations.findIndex(e => e.id === id);
    if (index === -1) throw new Error('Examination not found');
    
    this.examinations[index] = { ...this.examinations[index], ...examination, updatedAt: new Date() };
    return this.examinations[index];
  }
  
  async getExaminationsBySubject(subjectId: number): Promise<Examination[]> {
    return this.examinations.filter(e => e.subjectId === subjectId);
  }
  
  async getUpcomingExaminations(): Promise<Examination[]> {
    const now = new Date();
    return this.examinations.filter(e => new Date(e.examDate) > now);
  }

  // Question paper methods
  async getQuestionPaper(id: number): Promise<QuestionPaper | undefined> {
    return this.questionPapers.find(qp => qp.id === id);
  }
  
  async createQuestionPaper(questionPaper: InsertQuestionPaper): Promise<QuestionPaper> {
    const newQuestionPaper: QuestionPaper = {
      id: this.generateId(),
      ...questionPaper,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.questionPapers.push(newQuestionPaper);
    return newQuestionPaper;
  }
  
  async updateQuestionPaper(id: number, questionPaper: Partial<InsertQuestionPaper>): Promise<QuestionPaper> {
    const index = this.questionPapers.findIndex(qp => qp.id === id);
    if (index === -1) throw new Error('Question paper not found');
    
    this.questionPapers[index] = { ...this.questionPapers[index], ...questionPaper, updatedAt: new Date() };
    return this.questionPapers[index];
  }
  
  async getQuestionPapersByExam(examId: number): Promise<QuestionPaper[]> {
    return this.questionPapers.filter(qp => qp.examId === examId);
  }

  // Exam registration methods
  async getExamRegistration(id: number): Promise<ExamRegistration | undefined> {
    return this.examRegistrations.find(er => er.id === id);
  }
  
  async createExamRegistration(registration: InsertExamRegistration): Promise<ExamRegistration> {
    const newRegistration: ExamRegistration = {
      id: this.generateId(),
      ...registration,
      registrationDate: new Date(),
    };
    this.examRegistrations.push(newRegistration);
    return newRegistration;
  }
  
  async updateExamRegistration(id: number, registration: Partial<InsertExamRegistration>): Promise<ExamRegistration> {
    const index = this.examRegistrations.findIndex(er => er.id === id);
    if (index === -1) throw new Error('Exam registration not found');
    
    this.examRegistrations[index] = { ...this.examRegistrations[index], ...registration };
    return this.examRegistrations[index];
  }
  
  async getRegistrationsByStudent(studentId: number): Promise<ExamRegistration[]> {
    return this.examRegistrations.filter(er => er.studentId === studentId);
  }
  
  async getRegistrationsByExam(examId: number): Promise<ExamRegistration[]> {
    return this.examRegistrations.filter(er => er.examId === examId);
  }

  // Hall ticket methods
  async getHallTicket(id: number): Promise<HallTicket | undefined> {
    return this.hallTickets.find(ht => ht.id === id);
  }
  
  async createHallTicket(hallTicket: InsertHallTicket): Promise<HallTicket> {
    const newHallTicket: HallTicket = {
      id: this.generateId(),
      ...hallTicket,
      generatedAt: new Date(),
    };
    this.hallTickets.push(newHallTicket);
    return newHallTicket;
  }
  
  async getHallTicketByRegistration(registrationId: number): Promise<HallTicket | undefined> {
    return this.hallTickets.find(ht => ht.registrationId === registrationId);
  }

  // Answer script methods
  async getAnswerScript(id: number): Promise<AnswerScript | undefined> {
    return this.answerScripts.find(as => as.id === id);
  }
  
  async createAnswerScript(answerScript: InsertAnswerScript): Promise<AnswerScript> {
    const newAnswerScript: AnswerScript = {
      id: this.generateId(),
      ...answerScript,
      submissionTime: new Date(),
    };
    this.answerScripts.push(newAnswerScript);
    return newAnswerScript;
  }
  
  async updateAnswerScript(id: number, answerScript: Partial<InsertAnswerScript>): Promise<AnswerScript> {
    const index = this.answerScripts.findIndex(as => as.id === id);
    if (index === -1) throw new Error('Answer script not found');
    
    this.answerScripts[index] = { ...this.answerScripts[index], ...answerScript };
    return this.answerScripts[index];
  }
  
  async getAnswerScriptsByExam(examId: number): Promise<AnswerScript[]> {
    return this.answerScripts.filter(as => {
      const registration = this.examRegistrations.find(er => er.id === as.registrationId);
      return registration?.examId === examId;
    });
  }

  // Evaluation methods
  async getEvaluation(id: number): Promise<Evaluation | undefined> {
    return this.evaluations.find(e => e.id === id);
  }
  
  async createEvaluation(evaluation: InsertEvaluation): Promise<Evaluation> {
    const newEvaluation: Evaluation = {
      id: this.generateId(),
      ...evaluation,
      evaluationTime: new Date(),
    };
    this.evaluations.push(newEvaluation);
    return newEvaluation;
  }
  
  async updateEvaluation(id: number, evaluation: Partial<InsertEvaluation>): Promise<Evaluation> {
    const index = this.evaluations.findIndex(e => e.id === id);
    if (index === -1) throw new Error('Evaluation not found');
    
    this.evaluations[index] = { ...this.evaluations[index], ...evaluation };
    return this.evaluations[index];
  }
  
  async getEvaluationsByEvaluator(evaluatorId: number): Promise<Evaluation[]> {
    return this.evaluations.filter(e => e.evaluatorId === evaluatorId);
  }

  // Result methods
  async getResult(id: number): Promise<Result | undefined> {
    return this.results.find(r => r.id === id);
  }
  
  async createResult(result: InsertResult): Promise<Result> {
    const newResult: Result = {
      id: this.generateId(),
      ...result,
      publishedAt: null,
    };
    this.results.push(newResult);
    return newResult;
  }
  
  async updateResult(id: number, result: Partial<InsertResult>): Promise<Result> {
    const index = this.results.findIndex(r => r.id === id);
    if (index === -1) throw new Error('Result not found');
    
    this.results[index] = { ...this.results[index], ...result };
    return this.results[index];
  }
  
  async getResultsByStudent(studentId: number): Promise<Result[]> {
    return this.results.filter(r => r.studentId === studentId);
  }
  
  async getResultsByExam(examId: number): Promise<Result[]> {
    return this.results.filter(r => r.examId === examId);
  }

  // AI Analytics methods
  async getAIAnalytics(id: number): Promise<AIAnalytics | undefined> {
    return this.aiAnalytics.find(a => a.id === id);
  }
  
  async createAIAnalytics(analytics: InsertAIAnalytics): Promise<AIAnalytics> {
    const newAnalytics: AIAnalytics = {
      id: this.generateId(),
      ...analytics,
      createdAt: new Date(),
    };
    this.aiAnalytics.push(newAnalytics);
    return newAnalytics;
  }
  
  async getAnalyticsByEntity(entityType: string, entityId: number): Promise<AIAnalytics[]> {
    return this.aiAnalytics.filter(a => a.entityType === entityType && a.entityId === entityId);
  }

  // Proctoring session methods
  async getProctoringSession(id: number): Promise<ProctoringSession | undefined> {
    return this.proctoringSessions.find(ps => ps.id === id);
  }
  
  async createProctoringSession(session: InsertProctoringSession): Promise<ProctoringSession> {
    const newSession: ProctoringSession = {
      id: this.generateId(),
      ...session,
      sessionStart: new Date(),
    };
    this.proctoringSessions.push(newSession);
    return newSession;
  }
  
  async updateProctoringSession(id: number, session: Partial<InsertProctoringSession>): Promise<ProctoringSession> {
    const index = this.proctoringSessions.findIndex(ps => ps.id === id);
    if (index === -1) throw new Error('Proctoring session not found');
    
    this.proctoringSessions[index] = { ...this.proctoringSessions[index], ...session };
    return this.proctoringSessions[index];
  }

  // Notification methods
  async getNotification(id: number): Promise<Notification | undefined> {
    return this.notifications.find(n => n.id === id);
  }
  
  async createNotification(notification: InsertNotification): Promise<Notification> {
    const newNotification: Notification = {
      id: this.generateId(),
      ...notification,
      createdAt: new Date(),
    };
    this.notifications.push(newNotification);
    return newNotification;
  }
  
  async getNotificationsByUser(userId: number): Promise<Notification[]> {
    return this.notifications.filter(n => n.userId === userId);
  }
  
  async markNotificationAsRead(id: number): Promise<void> {
    const index = this.notifications.findIndex(n => n.id === id);
    if (index !== -1) {
      this.notifications[index].isRead = true;
    }
  }
}

import { DatabaseStorage } from './storage-db';

export const storage = new DatabaseStorage();