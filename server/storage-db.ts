import {
  users, students, subjects, examinations, questionPapers, examRegistrations,
  hallTickets, answerScripts, evaluations, results, aiAnalytics, proctoringSessions, notifications,
  type User, type Student, type Subject, type Examination, type QuestionPaper, type ExamRegistration,
  type HallTicket, type AnswerScript, type Evaluation, type Result, type AIAnalytics, type ProctoringSession, type Notification,
  type InsertUser, type InsertStudent, type InsertSubject, type InsertExamination, type InsertQuestionPaper, type InsertExamRegistration,
  type InsertHallTicket, type InsertAnswerScript, type InsertEvaluation, type InsertResult, type InsertAIAnalytics, type InsertProctoringSession, type InsertNotification
} from '@shared/schema';
import { db } from './db';
import { eq } from 'drizzle-orm';
import { IStorage } from './storage';

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({
        ...insertUser,
        department: insertUser.department || null,
        profilePhoto: insertUser.profilePhoto || null,
        isActive: insertUser.isActive ?? true,
        verificationStatus: insertUser.verificationStatus || 'pending',
        aadhaarNumber: insertUser.aadhaarNumber || null,
        digilockerIntegration: insertUser.digilockerIntegration ?? false,
        biometricData: insertUser.biometricData || null
      })
      .returning();
    return user;
  }

  async updateUser(id: number, user: Partial<InsertUser>): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({
        ...user,
        updatedAt: new Date()
      })
      .where(eq(users.id, id))
      .returning();
    return updatedUser;
  }

  async getUsersByRole(role: string): Promise<User[]> {
    if (role === 'all') {
      return await db.select().from(users);
    }
    return await db.select().from(users).where(eq(users.role, role));
  }

  // Student management
  async getStudent(id: number): Promise<Student | undefined> {
    const [student] = await db.select().from(students).where(eq(students.id, id));
    return student || undefined;
  }

  async getStudentByUserId(userId: number): Promise<Student | undefined> {
    const [student] = await db.select().from(students).where(eq(students.userId, userId));
    return student || undefined;
  }

  async getStudentByRollNumber(rollNumber: string): Promise<Student | undefined> {
    const [student] = await db.select().from(students).where(eq(students.rollNumber, rollNumber));
    return student || undefined;
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const [student] = await db
      .insert(students)
      .values({
        ...insertStudent,
        userId: insertStudent.userId || null,
        attendance: insertStudent.attendance || null,
        cgpa: insertStudent.cgpa || null,
        isEligible: insertStudent.isEligible ?? true,
        feesStatus: insertStudent.feesStatus || null
      })
      .returning();
    return student;
  }

  async updateStudent(id: number, student: Partial<InsertStudent>): Promise<Student> {
    const [updatedStudent] = await db
      .update(students)
      .set(student)
      .where(eq(students.id, id))
      .returning();
    return updatedStudent;
  }

  async getStudentsByProgram(program: string, year?: number): Promise<Student[]> {
    if (program === 'all') {
      return await db.select().from(students);
    }
    if (year) {
      return await db.select().from(students).where(eq(students.program, program) && eq(students.year, year));
    }
    return await db.select().from(students).where(eq(students.program, program));
  }

  // Subject management
  async getSubject(id: number): Promise<Subject | undefined> {
    const [subject] = await db.select().from(subjects).where(eq(subjects.id, id));
    return subject || undefined;
  }

  async getSubjectByCode(code: string): Promise<Subject | undefined> {
    const [subject] = await db.select().from(subjects).where(eq(subjects.code, code));
    return subject || undefined;
  }

  async createSubject(insertSubject: InsertSubject): Promise<Subject> {
    const [subject] = await db
      .insert(subjects)
      .values({
        ...insertSubject,
        syllabus: insertSubject.syllabus || null
      })
      .returning();
    return subject;
  }

  async updateSubject(id: number, subject: Partial<InsertSubject>): Promise<Subject> {
    const [updatedSubject] = await db
      .update(subjects)
      .set(subject)
      .where(eq(subjects.id, id))
      .returning();
    return updatedSubject;
  }

  async getSubjectsByDepartment(department: string): Promise<Subject[]> {
    if (department === 'all') {
      return await db.select().from(subjects);
    }
    return await db.select().from(subjects).where(eq(subjects.department, department));
  }

  // Examination management
  async getExamination(id: number): Promise<Examination | undefined> {
    const [examination] = await db.select().from(examinations).where(eq(examinations.id, id));
    return examination || undefined;
  }

  async createExamination(insertExamination: InsertExamination): Promise<Examination> {
    const [examination] = await db
      .insert(examinations)
      .values({
        ...insertExamination,
        subjectId: insertExamination.subjectId || null,
        instructions: insertExamination.instructions || null,
        status: insertExamination.status || 'scheduled',
        createdBy: insertExamination.createdBy || null
      })
      .returning();
    return examination;
  }

  async updateExamination(id: number, examination: Partial<InsertExamination>): Promise<Examination> {
    const [updatedExamination] = await db
      .update(examinations)
      .set({
        ...examination,
        updatedAt: new Date()
      })
      .where(eq(examinations.id, id))
      .returning();
    return updatedExamination;
  }

  async getExaminationsBySubject(subjectId: number): Promise<Examination[]> {
    return await db.select().from(examinations).where(eq(examinations.subjectId, subjectId));
  }

  async getUpcomingExaminations(): Promise<Examination[]> {
    const today = new Date();
    return await db.select().from(examinations);
  }

  // Question paper management
  async getQuestionPaper(id: number): Promise<QuestionPaper | undefined> {
    const [questionPaper] = await db.select().from(questionPapers).where(eq(questionPapers.id, id));
    return questionPaper || undefined;
  }

  async createQuestionPaper(insertQuestionPaper: InsertQuestionPaper): Promise<QuestionPaper> {
    const [questionPaper] = await db
      .insert(questionPapers)
      .values({
        ...insertQuestionPaper,
        createdBy: insertQuestionPaper.createdBy || null,
        examId: insertQuestionPaper.examId || null,
        aiValidated: insertQuestionPaper.aiValidated ?? false,
        difficultyLevel: insertQuestionPaper.difficultyLevel || 'medium',
        bloomsTaxonomy: insertQuestionPaper.bloomsTaxonomy || null,
        approvedBy: insertQuestionPaper.approvedBy || null
      })
      .returning();
    return questionPaper;
  }

  async updateQuestionPaper(id: number, questionPaper: Partial<InsertQuestionPaper>): Promise<QuestionPaper> {
    const [updatedQuestionPaper] = await db
      .update(questionPapers)
      .set({
        ...questionPaper,
        updatedAt: new Date()
      })
      .where(eq(questionPapers.id, id))
      .returning();
    return updatedQuestionPaper;
  }

  async getQuestionPapersByExam(examId: number): Promise<QuestionPaper[]> {
    return await db.select().from(questionPapers).where(eq(questionPapers.examId, examId));
  }

  // Continue with other methods following the same pattern...
  async getExamRegistration(id: number): Promise<ExamRegistration | undefined> {
    const [registration] = await db.select().from(examRegistrations).where(eq(examRegistrations.id, id));
    return registration || undefined;
  }

  async createExamRegistration(insertRegistration: InsertExamRegistration): Promise<ExamRegistration> {
    const [registration] = await db
      .insert(examRegistrations)
      .values({
        ...insertRegistration,
        isActive: insertRegistration.isActive ?? true,
        examId: insertRegistration.examId || null,
        studentId: insertRegistration.studentId || null,
        eligibilityStatus: insertRegistration.eligibilityStatus || 'pending',
        aiEligibilityScore: insertRegistration.aiEligibilityScore || null,
        hallTicketNumber: insertRegistration.hallTicketNumber || null
      })
      .returning();
    return registration;
  }

  async updateExamRegistration(id: number, registration: Partial<InsertExamRegistration>): Promise<ExamRegistration> {
    const [updatedRegistration] = await db
      .update(examRegistrations)
      .set(registration)
      .where(eq(examRegistrations.id, id))
      .returning();
    return updatedRegistration;
  }

  async getRegistrationsByStudent(studentId: number): Promise<ExamRegistration[]> {
    return await db.select().from(examRegistrations).where(eq(examRegistrations.studentId, studentId));
  }

  async getRegistrationsByExam(examId: number): Promise<ExamRegistration[]> {
    return await db.select().from(examRegistrations).where(eq(examRegistrations.examId, examId));
  }

  // Continue with other methods - for brevity, I'll implement the key ones
  async getHallTicket(id: number): Promise<HallTicket | undefined> {
    const [hallTicket] = await db.select().from(hallTickets).where(eq(hallTickets.id, id));
    return hallTicket || undefined;
  }

  async createHallTicket(insertHallTicket: InsertHallTicket): Promise<HallTicket> {
    const [hallTicket] = await db
      .insert(hallTickets)
      .values(insertHallTicket)
      .returning();
    return hallTicket;
  }

  async getHallTicketByRegistration(registrationId: number): Promise<HallTicket | undefined> {
    const [hallTicket] = await db.select().from(hallTickets).where(eq(hallTickets.registrationId, registrationId));
    return hallTicket || undefined;
  }

  async getAnswerScript(id: number): Promise<AnswerScript | undefined> {
    const [answerScript] = await db.select().from(answerScripts).where(eq(answerScripts.id, id));
    return answerScript || undefined;
  }

  async createAnswerScript(insertAnswerScript: InsertAnswerScript): Promise<AnswerScript> {
    const [answerScript] = await db
      .insert(answerScripts)
      .values(insertAnswerScript)
      .returning();
    return answerScript;
  }

  async updateAnswerScript(id: number, answerScript: Partial<InsertAnswerScript>): Promise<AnswerScript> {
    const [updatedAnswerScript] = await db
      .update(answerScripts)
      .set(answerScript)
      .where(eq(answerScripts.id, id))
      .returning();
    return updatedAnswerScript;
  }

  async getAnswerScriptsByExam(examId: number): Promise<AnswerScript[]> {
    return await db.select().from(answerScripts);
  }

  async getEvaluation(id: number): Promise<Evaluation | undefined> {
    const [evaluation] = await db.select().from(evaluations).where(eq(evaluations.id, id));
    return evaluation || undefined;
  }

  async createEvaluation(insertEvaluation: InsertEvaluation): Promise<Evaluation> {
    const [evaluation] = await db
      .insert(evaluations)
      .values(insertEvaluation)
      .returning();
    return evaluation;
  }

  async updateEvaluation(id: number, evaluation: Partial<InsertEvaluation>): Promise<Evaluation> {
    const [updatedEvaluation] = await db
      .update(evaluations)
      .set(evaluation)
      .where(eq(evaluations.id, id))
      .returning();
    return updatedEvaluation;
  }

  async getEvaluationsByEvaluator(evaluatorId: number): Promise<Evaluation[]> {
    return await db.select().from(evaluations).where(eq(evaluations.evaluatorId, evaluatorId));
  }

  async getResult(id: number): Promise<Result | undefined> {
    const [result] = await db.select().from(results).where(eq(results.id, id));
    return result || undefined;
  }

  async createResult(insertResult: InsertResult): Promise<Result> {
    const [result] = await db
      .insert(results)
      .values(insertResult)
      .returning();
    return result;
  }

  async updateResult(id: number, result: Partial<InsertResult>): Promise<Result> {
    const [updatedResult] = await db
      .update(results)
      .set(result)
      .where(eq(results.id, id))
      .returning();
    return updatedResult;
  }

  async getResultsByStudent(studentId: number): Promise<Result[]> {
    return await db.select().from(results).where(eq(results.studentId, studentId));
  }

  async getResultsByExam(examId: number): Promise<Result[]> {
    return await db.select().from(results).where(eq(results.examId, examId));
  }

  async getAIAnalytics(id: number): Promise<AIAnalytics | undefined> {
    const [analytics] = await db.select().from(aiAnalytics).where(eq(aiAnalytics.id, id));
    return analytics || undefined;
  }

  async createAIAnalytics(insertAnalytics: InsertAIAnalytics): Promise<AIAnalytics> {
    const [analytics] = await db
      .insert(aiAnalytics)
      .values(insertAnalytics)
      .returning();
    return analytics;
  }

  async getAnalyticsByEntity(entityType: string, entityId: number): Promise<AIAnalytics[]> {
    return await db.select().from(aiAnalytics)
      .where(eq(aiAnalytics.entityType, entityType) && eq(aiAnalytics.entityId, entityId));
  }

  async getProctoringSession(id: number): Promise<ProctoringSession | undefined> {
    const [session] = await db.select().from(proctoringSessions).where(eq(proctoringSessions.id, id));
    return session || undefined;
  }

  async createProctoringSession(insertSession: InsertProctoringSession): Promise<ProctoringSession> {
    const [session] = await db
      .insert(proctoringSessions)
      .values(insertSession)
      .returning();
    return session;
  }

  async updateProctoringSession(id: number, session: Partial<InsertProctoringSession>): Promise<ProctoringSession> {
    const [updatedSession] = await db
      .update(proctoringSessions)
      .set(session)
      .where(eq(proctoringSessions.id, id))
      .returning();
    return updatedSession;
  }

  async getNotification(id: number): Promise<Notification | undefined> {
    const [notification] = await db.select().from(notifications).where(eq(notifications.id, id));
    return notification || undefined;
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const [notification] = await db
      .insert(notifications)
      .values(insertNotification)
      .returning();
    return notification;
  }

  async getNotificationsByUser(userId: number): Promise<Notification[]> {
    return await db.select().from(notifications).where(eq(notifications.userId, userId));
  }

  async markNotificationAsRead(id: number): Promise<void> {
    await db
      .update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.id, id));
  }
}