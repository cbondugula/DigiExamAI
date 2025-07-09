import bcrypt from 'bcrypt';
import { storage } from './storage.js';

export async function setupSampleData() {
  try {
    // Create sample users with different roles
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    // Admin user
    const admin = await storage.createUser({
      username: 'admin',
      email: 'admin@university.edu',
      password: hashedPassword,
      role: 'admin',
      fullName: 'System Administrator',
      department: 'IT',
      isActive: true,
      verificationStatus: 'verified',
    });

    // Dean user
    const dean = await storage.createUser({
      username: 'dean.cs',
      email: 'dean.cs@university.edu',
      password: hashedPassword,
      role: 'dean',
      fullName: 'Dr. Rajesh Kumar',
      department: 'Computer Science',
      isActive: true,
      verificationStatus: 'verified',
    });

    // Controller of Examinations
    const coe = await storage.createUser({
      username: 'coe',
      email: 'coe@university.edu',
      password: hashedPassword,
      role: 'coe',
      fullName: 'Prof. Priya Sharma',
      department: 'Examinations',
      isActive: true,
      verificationStatus: 'verified',
    });

    // Evaluator users
    const evaluator1 = await storage.createUser({
      username: 'evaluator1',
      email: 'evaluator1@university.edu',
      password: hashedPassword,
      role: 'evaluator',
      fullName: 'Dr. Amit Patel',
      department: 'Computer Science',
      isActive: true,
      verificationStatus: 'verified',
    });

    const evaluator2 = await storage.createUser({
      username: 'evaluator2',
      email: 'evaluator2@university.edu',
      password: hashedPassword,
      role: 'evaluator',
      fullName: 'Dr. Sunita Verma',
      department: 'Mathematics',
      isActive: true,
      verificationStatus: 'verified',
    });

    // Student users
    const student1 = await storage.createUser({
      username: 'student1',
      email: 'student1@university.edu',
      password: hashedPassword,
      role: 'student',
      fullName: 'Arjun Singh',
      department: 'Computer Science',
      isActive: true,
      apaarId: 'APAAR123456789',
      verificationStatus: 'verified',
    });

    const student2 = await storage.createUser({
      username: 'student2',
      email: 'student2@university.edu',
      password: hashedPassword,
      role: 'student',
      fullName: 'Priya Gupta',
      department: 'Computer Science',
      isActive: true,
      apaarId: 'APAAR987654321',
      verificationStatus: 'verified',
    });

    const student3 = await storage.createUser({
      username: 'student3',
      email: 'student3@university.edu',
      password: hashedPassword,
      role: 'student',
      fullName: 'Rahul Sharma',
      department: 'Mathematics',
      isActive: true,
      apaarId: 'APAAR456789123',
      verificationStatus: 'pending',
    });

    // Create student profiles
    const studentProfile1 = await storage.createStudent({
      userId: student1.id,
      rollNumber: 'CS2021001',
      program: 'B.Tech Computer Science',
      year: 3,
      semester: 5,
      batch: '2021-2025',
      attendance: '85.5',
      cgpa: '8.2',
      isEligible: true,
      feesStatus: 'paid',
    });

    const studentProfile2 = await storage.createStudent({
      userId: student2.id,
      rollNumber: 'CS2021002',
      program: 'B.Tech Computer Science',
      year: 3,
      semester: 5,
      batch: '2021-2025',
      attendance: '92.0',
      cgpa: '9.1',
      isEligible: true,
      feesStatus: 'paid',
    });

    const studentProfile3 = await storage.createStudent({
      userId: student3.id,
      rollNumber: 'MA2021001',
      program: 'B.Sc Mathematics',
      year: 3,
      semester: 5,
      batch: '2021-2024',
      attendance: '70.0',
      cgpa: '7.5',
      isEligible: false,
      feesStatus: 'pending',
    });

    // Create subjects
    const subject1 = await storage.createSubject({
      code: 'CS301',
      name: 'Data Structures and Algorithms',
      department: 'Computer Science',
      credits: 4,
      semester: 5,
      program: 'B.Tech Computer Science',
      syllabus: {
        units: [
          { title: 'Introduction to Data Structures', topics: ['Arrays', 'Linked Lists', 'Stacks', 'Queues'] },
          { title: 'Trees and Graphs', topics: ['Binary Trees', 'BST', 'Graph Algorithms'] },
          { title: 'Sorting and Searching', topics: ['Bubble Sort', 'Quick Sort', 'Binary Search'] },
          { title: 'Advanced Topics', topics: ['Dynamic Programming', 'Greedy Algorithms'] }
        ]
      }
    });

    const subject2 = await storage.createSubject({
      code: 'CS302',
      name: 'Database Management Systems',
      department: 'Computer Science',
      credits: 4,
      semester: 5,
      program: 'B.Tech Computer Science',
      syllabus: {
        units: [
          { title: 'Database Fundamentals', topics: ['ER Model', 'Relational Model', 'Normalization'] },
          { title: 'SQL and Queries', topics: ['DDL', 'DML', 'Advanced Queries'] },
          { title: 'Transaction Management', topics: ['ACID Properties', 'Concurrency Control'] },
          { title: 'Database Design', topics: ['Physical Design', 'Indexing', 'Optimization'] }
        ]
      }
    });

    const subject3 = await storage.createSubject({
      code: 'MA301',
      name: 'Advanced Calculus',
      department: 'Mathematics',
      credits: 3,
      semester: 5,
      program: 'B.Sc Mathematics',
      syllabus: {
        units: [
          { title: 'Multivariable Calculus', topics: ['Partial Derivatives', 'Multiple Integrals'] },
          { title: 'Vector Calculus', topics: ['Vector Fields', 'Line Integrals', 'Surface Integrals'] },
          { title: 'Differential Equations', topics: ['First Order', 'Second Order', 'Applications'] }
        ]
      }
    });

    // Create examinations
    const exam1 = await storage.createExamination({
      title: 'Mid-Semester Examination - Data Structures',
      type: 'internal',
      subjectId: subject1.id,
      examDate: new Date('2024-03-15T10:00:00Z'),
      duration: 180, // 3 hours
      totalMarks: 100,
      passingMarks: 40,
      instructions: 'Answer all questions. Use of calculators is not allowed.',
      status: 'scheduled',
      createdBy: coe.id,
    });

    const exam2 = await storage.createExamination({
      title: 'Final Examination - Database Management Systems',
      type: 'external',
      subjectId: subject2.id,
      examDate: new Date('2024-04-20T14:00:00Z'),
      duration: 180,
      totalMarks: 100,
      passingMarks: 40,
      instructions: 'Answer any 4 questions out of 6. All questions carry equal marks.',
      status: 'scheduled',
      createdBy: coe.id,
    });

    const exam3 = await storage.createExamination({
      title: 'Semester Examination - Advanced Calculus',
      type: 'external',
      subjectId: subject3.id,
      examDate: new Date('2024-04-25T09:00:00Z'),
      duration: 180,
      totalMarks: 100,
      passingMarks: 35,
      instructions: 'Answer all questions. Show all calculations clearly.',
      status: 'scheduled',
      createdBy: coe.id,
    });

    // Create question papers
    const questionPaper1 = await storage.createQuestionPaper({
      examId: exam1.id,
      title: 'Data Structures - Mid-Semester Question Paper',
      questions: [
        {
          id: 1,
          type: 'short_answer',
          question: 'Define data structure. Explain the difference between linear and non-linear data structures.',
          marks: 10,
          bloomsLevel: 'understand'
        },
        {
          id: 2,
          type: 'programming',
          question: 'Write a C++ program to implement stack using arrays. Include push, pop, and display operations.',
          marks: 20,
          bloomsLevel: 'apply'
        },
        {
          id: 3,
          type: 'descriptive',
          question: 'Explain the concept of binary search tree. Write algorithms for insertion and deletion operations.',
          marks: 25,
          bloomsLevel: 'analyze'
        },
        {
          id: 4,
          type: 'problem_solving',
          question: 'Given an array [64, 34, 25, 12, 22, 11, 90], trace through the bubble sort algorithm step by step.',
          marks: 20,
          bloomsLevel: 'apply'
        },
        {
          id: 5,
          type: 'descriptive',
          question: 'Compare and contrast different sorting algorithms in terms of time complexity and space complexity.',
          marks: 25,
          bloomsLevel: 'evaluate'
        }
      ],
      totalMarks: 100,
      timeLimit: 180,
      difficulty: 'medium',
      bloomsTaxonomy: {
        remember: 0,
        understand: 1,
        apply: 2,
        analyze: 1,
        evaluate: 1,
        create: 0
      },
      similarityScore: '0.05',
      isApproved: true,
      approvedBy: dean.id,
      createdBy: evaluator1.id,
    });

    const questionPaper2 = await storage.createQuestionPaper({
      examId: exam2.id,
      title: 'Database Management Systems - Final Question Paper',
      questions: [
        {
          id: 1,
          type: 'descriptive',
          question: 'Explain the ACID properties of database transactions with suitable examples.',
          marks: 20,
          bloomsLevel: 'understand'
        },
        {
          id: 2,
          type: 'sql_query',
          question: 'Write SQL queries to create tables for a Library Management System and perform basic operations.',
          marks: 25,
          bloomsLevel: 'apply'
        },
        {
          id: 3,
          type: 'normalization',
          question: 'Normalize the given relation to 3NF. Explain each step of normalization.',
          marks: 25,
          bloomsLevel: 'analyze'
        },
        {
          id: 4,
          type: 'descriptive',
          question: 'Discuss various indexing techniques in databases. Compare B-trees and hash indexing.',
          marks: 30,
          bloomsLevel: 'evaluate'
        }
      ],
      totalMarks: 100,
      timeLimit: 180,
      difficulty: 'medium',
      bloomsTaxonomy: {
        remember: 0,
        understand: 1,
        apply: 1,
        analyze: 1,
        evaluate: 1,
        create: 0
      },
      similarityScore: '0.03',
      isApproved: true,
      approvedBy: dean.id,
      createdBy: evaluator2.id,
    });

    // Create exam registrations
    const registration1 = await storage.createExamRegistration({
      studentId: studentProfile1.id,
      examId: exam1.id,
      eligibilityStatus: 'approved',
      aiEligibilityScore: '0.95',
      hallTicketNumber: 'HT2024001',
      isActive: true,
    });

    const registration2 = await storage.createExamRegistration({
      studentId: studentProfile2.id,
      examId: exam1.id,
      eligibilityStatus: 'approved',
      aiEligibilityScore: '0.98',
      hallTicketNumber: 'HT2024002',
      isActive: true,
    });

    const registration3 = await storage.createExamRegistration({
      studentId: studentProfile1.id,
      examId: exam2.id,
      eligibilityStatus: 'approved',
      aiEligibilityScore: '0.92',
      hallTicketNumber: 'HT2024003',
      isActive: true,
    });

    // Create hall tickets
    await storage.createHallTicket({
      registrationId: registration1.id,
      ticketNumber: 'HT2024001',
      examCenter: 'Computer Science Block - Room 101',
      seatNumber: 'A-15',
      reportingTime: new Date('2024-03-15T09:30:00Z'),
      instructions: 'Report 30 minutes before exam time. Bring ID proof and stationery.',
      qrCode: 'QR_HT2024001_DATA',
      isValid: true,
    });

    await storage.createHallTicket({
      registrationId: registration2.id,
      ticketNumber: 'HT2024002',
      examCenter: 'Computer Science Block - Room 101',
      seatNumber: 'A-16',
      reportingTime: new Date('2024-03-15T09:30:00Z'),
      instructions: 'Report 30 minutes before exam time. Bring ID proof and stationery.',
      qrCode: 'QR_HT2024002_DATA',
      isValid: true,
    });

    // Create notifications
    await storage.createNotification({
      userId: student1.id,
      title: 'Exam Registration Approved',
      message: 'Your registration for Data Structures Mid-Semester exam has been approved. Hall ticket is now available.',
      type: 'success',
      isRead: false,
      relatedEntity: 'exam',
      relatedId: exam1.id,
    });

    await storage.createNotification({
      userId: student2.id,
      title: 'Upcoming Examination',
      message: 'Data Structures Mid-Semester exam is scheduled for March 15, 2024 at 10:00 AM.',
      type: 'info',
      isRead: false,
      relatedEntity: 'exam',
      relatedId: exam1.id,
    });

    await storage.createNotification({
      userId: student3.id,
      title: 'Eligibility Alert',
      message: 'Your attendance is below 75%. Please meet the Dean to discuss your eligibility status.',
      type: 'warning',
      isRead: false,
      relatedEntity: 'student',
      relatedId: studentProfile3.id,
    });

    // Create AI Analytics samples
    await storage.createAIAnalytics({
      entityType: 'student',
      entityId: studentProfile1.id,
      analysisType: 'performance',
      insights: {
        strengths: ['Problem-solving', 'Programming skills', 'Analytical thinking'],
        weaknesses: ['Time management', 'Theoretical concepts'],
        recommendations: ['Practice more theoretical questions', 'Take mock tests'],
        predictedGrade: 'A-',
        riskFactors: ['Procrastination tendency detected in submission patterns']
      },
      confidence: '0.87',
      recommendations: [
        'Focus on theoretical concepts',
        'Improve time management',
        'Take regular mock tests'
      ],
    });

    await storage.createAIAnalytics({
      entityType: 'exam',
      entityId: exam1.id,
      analysisType: 'difficulty',
      insights: {
        overallDifficulty: 'Medium',
        questionDistribution: {
          easy: 2,
          medium: 2,
          hard: 1
        },
        bloomsTaxonomyDistribution: {
          remember: 0,
          understand: 1,
          apply: 2,
          analyze: 1,
          evaluate: 1,
          create: 0
        },
        estimatedCompletionTime: '150 minutes',
        passingProbability: '0.78'
      },
      confidence: '0.92',
      recommendations: [
        'Consider reducing one medium-difficulty question',
        'Add more application-based questions',
        'Provide clearer instructions for programming questions'
      ],
    });

    await storage.createAIAnalytics({
      entityType: 'evaluator',
      entityId: evaluator1.id,
      analysisType: 'performance',
      insights: {
        averageEvaluationTime: '12 minutes per script',
        consistencyScore: '0.94',
        gradingPattern: 'Slightly lenient',
        subjectExpertise: 'Data Structures, Algorithms, Programming',
        qualityScore: '0.91',
        anomalies: []
      },
      confidence: '0.88',
      recommendations: [
        'Maintain current evaluation standards',
        'Consider peer review for complex questions',
        'Regular calibration exercises recommended'
      ],
    });

    console.log('✅ Sample data created successfully!');
    console.log('📊 Platform initialized with:');
    console.log('   - 8 Users (Admin, Dean, CoE, 2 Evaluators, 3 Students)');
    console.log('   - 3 Student profiles with different eligibility statuses');
    console.log('   - 3 Subjects across Computer Science and Mathematics');
    console.log('   - 3 Scheduled examinations');
    console.log('   - 2 AI-validated question papers');
    console.log('   - 3 Exam registrations with hall tickets');
    console.log('   - 3 AI analytics insights');
    console.log('   - 3 Real-time notifications');
    console.log('');
    console.log('🔐 Login credentials:');
    console.log('   Admin: username=admin, password=password123');
    console.log('   Dean: username=dean.cs, password=password123');
    console.log('   CoE: username=coe, password=password123');
    console.log('   Evaluator: username=evaluator1, password=password123');
    console.log('   Student: username=student1, password=password123');

  } catch (error) {
    console.error('Error setting up sample data:', error);
  }
}