// app/types/ticket.type.ts

export type TicketCategory =
  | "PARKING_QUOTA"
  | "PARKING_RESERVATION"
  | "PARKING_ISSUE"
  | "BUILDING"
  | "OTHER";

export type TicketStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "WAITING_USER"
  | "RESOLVED"
  | "CLOSED";

export interface SupportTicketOut {
  id: number;
  requester_user_id: number;
  category: TicketCategory;
  subject: string;
  status: TicketStatus;
  created_at?: string;
  updated_at?: string;
}

export interface SupportTicketCreateIn {
  category: TicketCategory;
  subject: string;
}

export interface SupportTicketMessageOut {
  id: number;
  ticket_id: number;
  author_user_id: number;
  body: string;
  created_at?: string;
}

export interface SupportTicketMessageCreateIn {
  body: string;
}

// پاسخ صفحه‌بندی‌شده‌ی Django Ninja
export interface PaginatedResponse<T> {
  items: T[];
  count: number;
}

// ترجمه‌ی دسته‌بندی‌ها
export const TICKET_CATEGORY_LABELS: Record<TicketCategory, string> = {
  PARKING_QUOTA: "اعتراض به تعداد پارکینگ",
  PARKING_RESERVATION: "اعتراض به رزرو پارکینگ",
  PARKING_ISSUE: "مشکل جایگاه پارک",
  BUILDING: "مشکلات مربوط به ساختمان",
  OTHER: "سایر",
};

export const TICKET_STATUS_LABELS: Record<TicketStatus, string> = {
  OPEN: "باز",
  IN_PROGRESS: "در حال بررسی",
  WAITING_USER: "منتظر کاربر",
  RESOLVED: "حل شده",
  CLOSED: "بسته",
};

// رنگ Badge برای هر وضعیت
export const TICKET_STATUS_TONE: Record<
  TicketStatus,
  "brand" | "accent" | "success" | "danger"
> = {
  OPEN: "brand",
  IN_PROGRESS: "accent",
  WAITING_USER: "accent",
  RESOLVED: "success",
  CLOSED: "danger",
};
