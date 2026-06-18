export type UserPlan = 'free' | 'week' | 'monthly' | 'annual';

export interface User {
  id: string;
  email: string;
  name?: string;
  plan: UserPlan;
  planExpiresAt?: Date;
  googleId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: string;
  userId?: string;
  type: TaskType;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  inputFiles: InputFile[];
  outputFile?: OutputFile;
  error?: string;
  createdAt: Date;
  completedAt?: Date;
}

export type TaskType =
  | 'merge'
  | 'split'
  | 'compress'
  | 'convert'
  | 'rotate'
  | 'crop'
  | 'watermark'
  | 'protect'
  | 'unlock'
  | 'ocr'
  | 'repair'
  | 'html-to-pdf';

export interface InputFile {
  key: string;
  url: string;
  filename: string;
  size: number;
  type: string;
}

export interface OutputFile {
  key: string;
  url: string;
  filename: string;
  size: number;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: UserPlan;
  status: 'active' | 'canceled' | 'past_due';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
}

export interface ApiKey {
  id: string;
  userId: string;
  key: string;
  name: string;
  publishable: boolean;
  lastUsedAt?: Date;
  createdAt: Date;
}

export interface HtmlToPdfOptions {
  viewportWidth?: number;
  viewportHeight?: number;
  pageSize?: 'A4' | 'Letter' | 'Legal' | 'Tabloid' | string;
  pageOrientation?: 'portrait' | 'landscape';
  pageMargin?: {
    top: string;
    bottom: string;
    left: string;
    right: string;
  };
  delay?: number;
  waitForSelector?: string;
  usePrintMedia?: boolean;
  lang?: string;
  timezone?: string;
  hideNotices?: boolean;
  httpAuth?: {
    username: string;
    password: string;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

// Error codes for Developer API
export const ERROR_CODES = {
  SUCCESS: 200,
  BAD_REQUEST: 400,
  FORBIDDEN: 403,
  PAYLOAD_TOO_LARGE: 413,
  TOO_MANY_REQUESTS: 429,
  PAYMENT_REQUIRED: 450,
  INTERNAL_ERROR: 500,
  SERVICE_UNAVAILABLE: 550,
} as const;
