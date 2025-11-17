import { Post as APIPost } from "@/routes/posts.api";

export interface CalendarDay {
  date: number;
  fullDate: Date;
  isToday: boolean;
  events?: string[];
  posts?: APIPost[];
}

export interface CalendarProps {
  currentDate?: Date;
  onDateClick?: (date: Date) => void;
  onAddEvent?: (date: Date) => void;
}
