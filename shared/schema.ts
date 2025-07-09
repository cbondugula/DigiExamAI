import { pgTable, serial, text, timestamp, integer, boolean, jsonb, uuid as pgUuid, decimal } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';

// Users table - Role-based access (Dean, CoE, Evaluator, Student, Admin)
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  role: text('role').notNull(), // 'dean', 'coe', 'evaluator', 'student', 'admin'
  fullName: text('full_name').notNull(),
  department: text('department'),
  profilePhoto: text('profile_photo'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  // APAAR and DigiLocker integration
  apaarId: text('apaar_id').unique(),
  digiLockerId: text('digilocker_id').unique(),
  verificationStatus: text('verification_status').default('pending'), // 'pending', 'verified', 'rejected'
  biometricData: jsonb('biometric_data'), // Face recognition data
});

// Students table - Extended student information
export const students = pgTable('students', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  rollNumber: text('roll_number').notNull().unique(),
  program: text('program').notNull(),
  year: integer('year').notNull(),
  semester: integer('semester').notNull(),
  batch: text('batch').notNull(),
  attendance: decimal('attendance').default('0'),
  cgpa: decimal('cgpa').default('0'),
  isEligible: boolean('is_eligible').default(false),
  feesStatus: text('fees_status').default('pending'), // 'paid', 'pending', 'overdue'
  createdAt: timestamp('created_at').defaultNow(),
});

// Subjects table
export const subjects = pgTable('subjects', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  department: text('department').notNull(),
  credits: integer('credits').notNull(),
  semester: integer('semester').notNull(),
  program: text('program').notNull(),
  syllabus: jsonb('syllabus'), // Detailed syllabus for AI validation
  createdAt: timestamp('created_at').defaultNow(),
});

// Examinations table
export const examinations = pgTable('examinations', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  type: text('type').notNull(), // 'internal', 'external', 'semester', 'annual'
  subjectId: integer('subject_id').references(() => subjects.id),
  examDate: timestamp('exam_date').notNull(),
  duration: integer('duration').notNull(), // in minutes
  totalMarks: integer('total_marks').notNull(),
  passingMarks: integer('passing_marks').notNull(),
  instructions: text('instructions'),
  status: text('status').default('scheduled'), // 'scheduled', 'active', 'completed', 'cancelled'
  createdBy: integer('created_by').references(() => users.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Question Papers table
export const questionPapers = pgTable('question_papers', {
  id: serial('id').primaryKey(),
  examId: integer('exam_id').references(() => examinations.id),
  title: text('title').notNull(),
  questions: jsonb('questions').notNull(), // Array of questions with AI validation
  totalMarks: integer('total_marks').notNull(),
  timeLimit: integer('time_limit').notNull(),
  difficulty: text('difficulty').default('medium'), // 'easy', 'medium', 'hard'
  bloomsTaxonomy: jsonb('blooms_taxonomy'), // AI analysis of question complexity
  similarityScore: decimal('similarity_score').default('0'), // AI plagiarism check
  isApproved: boolean('is_approved').default(false),
  approvedBy: integer('approved_by').references(() => users.id),
  createdBy: integer('created_by').references(() => users.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Student Registrations for Examinations
export const examRegistrations = pgTable('exam_registrations', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => students.id),
  examId: integer('exam_id').references(() => examinations.id),
  registrationDate: timestamp('registration_date').defaultNow(),
  eligibilityStatus: text('eligibility_status').default('pending'), // AI-determined eligibility
  aiEligibilityScore: decimal('ai_eligibility_score').default('0'),
  hallTicketNumber: text('hall_ticket_number').unique(),
  isActive: boolean('is_active').default(true),
});

// Hall Tickets table
export const hallTickets = pgTable('hall_tickets', {
  id: serial('id').primaryKey(),
  registrationId: integer('registration_id').references(() => examRegistrations.id),
  ticketNumber: text('ticket_number').notNull().unique(),
  examCenter: text('exam_center').notNull(),
  seatNumber: text('seat_number').notNull(),
  reportingTime: timestamp('reporting_time').notNull(),
  instructions: text('instructions'),
  qrCode: text('qr_code'), // For digital verification
  generatedAt: timestamp('generated_at').defaultNow(),
  isValid: boolean('is_valid').default(true),
});

// Answer Scripts table
export const answerScripts = pgTable('answer_scripts', {
  id: serial('id').primaryKey(),
  registrationId: integer('registration_id').references(() => examRegistrations.id),
  questionPaperId: integer('question_paper_id').references(() => questionPapers.id),
  answers: jsonb('answers'), // Student answers (text/images)
  submissionTime: timestamp('submission_time').defaultNow(),
  aiPlagiarismScore: decimal('ai_plagiarism_score').default('0'),
  proctorFlags: jsonb('proctor_flags'), // AI proctoring alerts
  isSubmitted: boolean('is_submitted').default(false),
  deviceInfo: jsonb('device_info'), // Browser/device fingerprint
  keystrokeAnalysis: jsonb('keystroke_analysis'), // AI behavior analysis
});

// Evaluations table
export const evaluations = pgTable('evaluations', {
  id: serial('id').primaryKey(),
  answerScriptId: integer('answer_script_id').references(() => answerScripts.id),
  evaluatorId: integer('evaluator_id').references(() => users.id),
  marksAwarded: integer('marks_awarded').notNull(),
  feedback: text('feedback'),
  evaluationTime: timestamp('evaluation_time').defaultNow(),
  aiSuggestedMarks: integer('ai_suggested_marks'), // AI evaluation suggestion
  aiConfidenceScore: decimal('ai_confidence_score').default('0'),
  isFinalized: boolean('is_finalized').default(false),
  evaluationPattern: jsonb('evaluation_pattern'), // AI analysis of evaluator patterns
});

// Results table
export const results = pgTable('results', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => students.id),
  examId: integer('exam_id').references(() => examinations.id),
  marksObtained: integer('marks_obtained').notNull(),
  totalMarks: integer('total_marks').notNull(),
  percentage: decimal('percentage').notNull(),
  grade: text('grade').notNull(),
  status: text('status').notNull(), // 'pass', 'fail', 'absent'
  remarks: text('remarks'),
  publishedAt: timestamp('published_at'),
  isPublished: boolean('is_published').default(false),
  aiPerformanceInsights: jsonb('ai_performance_insights'), // AI analysis
});

// AI Analytics table
export const aiAnalytics = pgTable('ai_analytics', {
  id: serial('id').primaryKey(),
  entityType: text('entity_type').notNull(), // 'student', 'evaluator', 'exam', 'question_paper'
  entityId: integer('entity_id').notNull(),
  analysisType: text('analysis_type').notNull(), // 'performance', 'anomaly', 'prediction'
  insights: jsonb('insights').notNull(),
  confidence: decimal('confidence').default('0'),
  recommendations: jsonb('recommendations'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Proctoring Sessions table
export const proctoringSessions = pgTable('proctoring_sessions', {
  id: serial('id').primaryKey(),
  registrationId: integer('registration_id').references(() => examRegistrations.id),
  sessionStart: timestamp('session_start').defaultNow(),
  sessionEnd: timestamp('session_end'),
  videoRecording: text('video_recording'), // File path or URL
  aiFlags: jsonb('ai_flags'), // Real-time AI alerts
  suspiciousActivities: jsonb('suspicious_activities'),
  riskScore: decimal('risk_score').default('0'),
  isActive: boolean('is_active').default(true),
});

// Notifications table
export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  title: text('title').notNull(),
  message: text('message').notNull(),
  type: text('type').notNull(), // 'info', 'warning', 'success', 'error'
  isRead: boolean('is_read').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  relatedEntity: text('related_entity'), // 'exam', 'result', 'evaluation'
  relatedId: integer('related_id'),
});

// Define relations
export const usersRelations = relations(users, ({ many }) => ({
  studentsCreated: many(students),
  examsCreated: many(examinations),
  questionPapersCreated: many(questionPapers),
  evaluations: many(evaluations),
  notifications: many(notifications),
}));

export const studentsRelations = relations(students, ({ one, many }) => ({
  user: one(users, { fields: [students.userId], references: [users.id] }),
  examRegistrations: many(examRegistrations),
  results: many(results),
}));

export const subjectsRelations = relations(subjects, ({ many }) => ({
  examinations: many(examinations),
}));

export const examinationsRelations = relations(examinations, ({ one, many }) => ({
  subject: one(subjects, { fields: [examinations.subjectId], references: [subjects.id] }),
  creator: one(users, { fields: [examinations.createdBy], references: [users.id] }),
  questionPapers: many(questionPapers),
  registrations: many(examRegistrations),
  results: many(results),
}));

export const questionPapersRelations = relations(questionPapers, ({ one, many }) => ({
  exam: one(examinations, { fields: [questionPapers.examId], references: [examinations.id] }),
  creator: one(users, { fields: [questionPapers.createdBy], references: [users.id] }),
  approver: one(users, { fields: [questionPapers.approvedBy], references: [users.id] }),
  answerScripts: many(answerScripts),
}));

export const examRegistrationsRelations = relations(examRegistrations, ({ one, many }) => ({
  student: one(students, { fields: [examRegistrations.studentId], references: [students.id] }),
  exam: one(examinations, { fields: [examRegistrations.examId], references: [examinations.id] }),
  hallTicket: one(hallTickets),
  answerScripts: many(answerScripts),
  proctoringSessions: many(proctoringSessions),
}));

export const hallTicketsRelations = relations(hallTickets, ({ one }) => ({
  registration: one(examRegistrations, { fields: [hallTickets.registrationId], references: [examRegistrations.id] }),
}));

export const answerScriptsRelations = relations(answerScripts, ({ one, many }) => ({
  registration: one(examRegistrations, { fields: [answerScripts.registrationId], references: [examRegistrations.id] }),
  questionPaper: one(questionPapers, { fields: [answerScripts.questionPaperId], references: [questionPapers.id] }),
  evaluations: many(evaluations),
}));

export const evaluationsRelations = relations(evaluations, ({ one }) => ({
  answerScript: one(answerScripts, { fields: [evaluations.answerScriptId], references: [answerScripts.id] }),
  evaluator: one(users, { fields: [evaluations.evaluatorId], references: [users.id] }),
}));

export const resultsRelations = relations(results, ({ one }) => ({
  student: one(students, { fields: [results.studentId], references: [students.id] }),
  exam: one(examinations, { fields: [results.examId], references: [examinations.id] }),
}));

export const proctorSessionsRelations = relations(proctoringSessions, ({ one }) => ({
  registration: one(examRegistrations, { fields: [proctoringSessions.registrationId], references: [examRegistrations.id] }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, { fields: [notifications.userId], references: [users.id] }),
}));

// Export types
export type User = typeof users.$inferSelect;
export type Student = typeof students.$inferSelect;
export type Subject = typeof subjects.$inferSelect;
export type Examination = typeof examinations.$inferSelect;
export type QuestionPaper = typeof questionPapers.$inferSelect;
export type ExamRegistration = typeof examRegistrations.$inferSelect;
export type HallTicket = typeof hallTickets.$inferSelect;
export type AnswerScript = typeof answerScripts.$inferSelect;
export type Evaluation = typeof evaluations.$inferSelect;
export type Result = typeof results.$inferSelect;
export type AIAnalytics = typeof aiAnalytics.$inferSelect;
export type ProctoringSession = typeof proctoringSessions.$inferSelect;
export type Notification = typeof notifications.$inferSelect;

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true, updatedAt: true });
export const insertStudentSchema = createInsertSchema(students).omit({ id: true, createdAt: true });
export const insertSubjectSchema = createInsertSchema(subjects).omit({ id: true, createdAt: true });
export const insertExaminationSchema = createInsertSchema(examinations).omit({ id: true, createdAt: true, updatedAt: true });
export const insertQuestionPaperSchema = createInsertSchema(questionPapers).omit({ id: true, createdAt: true, updatedAt: true });
export const insertExamRegistrationSchema = createInsertSchema(examRegistrations).omit({ id: true, registrationDate: true });
export const insertHallTicketSchema = createInsertSchema(hallTickets).omit({ id: true, generatedAt: true });
export const insertAnswerScriptSchema = createInsertSchema(answerScripts).omit({ id: true, submissionTime: true });
export const insertEvaluationSchema = createInsertSchema(evaluations).omit({ id: true, evaluationTime: true });
export const insertResultSchema = createInsertSchema(results).omit({ id: true, publishedAt: true });
export const insertAIAnalyticsSchema = createInsertSchema(aiAnalytics).omit({ id: true, createdAt: true });
export const insertProctoringSessionSchema = createInsertSchema(proctoringSessions).omit({ id: true, sessionStart: true });
export const insertNotificationSchema = createInsertSchema(notifications).omit({ id: true, createdAt: true });

// Insert types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type InsertSubject = z.infer<typeof insertSubjectSchema>;
export type InsertExamination = z.infer<typeof insertExaminationSchema>;
export type InsertQuestionPaper = z.infer<typeof insertQuestionPaperSchema>;
export type InsertExamRegistration = z.infer<typeof insertExamRegistrationSchema>;
export type InsertHallTicket = z.infer<typeof insertHallTicketSchema>;
export type InsertAnswerScript = z.infer<typeof insertAnswerScriptSchema>;
export type InsertEvaluation = z.infer<typeof insertEvaluationSchema>;
export type InsertResult = z.infer<typeof insertResultSchema>;
export type InsertAIAnalytics = z.infer<typeof insertAIAnalyticsSchema>;
export type InsertProctoringSession = z.infer<typeof insertProctoringSessionSchema>;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;