export interface TimeSlot {
  id: number;
  category: string;
  title: string;
  start_time: string;
  end_time: string;
  is_booked: boolean;
  booked_by: number | null;
  booked_by_username: string | null;
  created_by: number;
}

export interface User {
  id: number;
  username: string;
  email: string;
  is_admin: boolean;
  preferences: string[];
}

export const EVENT_CATEGORIES = ['Cat 1', 'Cat 2', 'Cat 3'];
