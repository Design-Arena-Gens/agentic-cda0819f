export type UserRole = "Admin" | "Instructor" | "Student";

export interface ActivityItem {
  id: string;
  type: "upload" | "enrollment" | "completion" | "announcement" | "feedback";
  message: string;
  timestamp: string;
  actor: string;
  courseId?: string;
}

export interface Lesson {
  id: string;
  title: string;
  type: "video" | "scorm" | "pdf" | "quiz" | "assignment" | "live";
  duration: number;
  resources: CourseAsset[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface CourseAsset {
  id: string;
  name: string;
  type: "video" | "pdf" | "slides" | "scorm" | "zip" | "image";
  size: number;
  uploadedAt: string;
  url?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  tags: string[];
  thumbnail: string;
  modules: Module[];
  status: "Draft" | "Published" | "Archived";
  pricingModel: "Free" | "Paid";
  price?: number;
  revenueToDate: number;
  enrollments: number;
  completionRate: number;
  lastUpdated: string;
  createdBy: string;
  assets: CourseAsset[];
}

export interface LearnerProgress {
  userId: string;
  courseId: string;
  completedLessons: string[];
  scormStatus: "not-started" | "in-progress" | "completed";
  overallProgress: number;
  lastAccessed: string;
}

export interface Learner {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "Student";
  enrolledCourses: string[];
  progress: LearnerProgress[];
}

export interface EngagementMetric {
  courseId: string;
  activeLearners: number;
  averageProgress: number;
  satisfactionScore: number;
  discussionPosts: number;
  assignmentsSubmitted: number;
  assessmentsPassed: number;
}

export interface RevenueSnapshot {
  month: string;
  revenue: number;
  enrollments: number;
  refunds: number;
}

export interface LiveSession {
  id: string;
  courseId: string;
  title: string;
  scheduledAt: string;
  host: string;
  duration: number;
  attendees: number;
}

export interface Announcement {
  id: string;
  courseId: string;
  title: string;
  content: string;
  audience: "All" | "Instructors" | "Learners";
  createdAt: string;
  createdBy: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  courseId?: string;
  priority: "Low" | "Medium" | "High";
  status: "Open" | "In Progress" | "Resolved";
  submittedBy: string;
  submittedAt: string;
  assignedTo?: string;
}
