import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { TimeSlot } from '../models/slot.model';

const API = 'http://localhost:8000/api';

@Injectable({ providedIn: 'root' })
export class EventsService {
  constructor(private http: HttpClient) {}

  getSlots(weekStart: string, category?: string) {
    let params = new HttpParams().set('week_start', weekStart);
    if (category) params = params.set('category', category);
    return this.http.get<TimeSlot[]>(`${API}/slots/`, { params });
  }

  bookSlot(id: number) {
    return this.http.post<TimeSlot>(`${API}/slots/${id}/book/`, {});
  }

  unbookSlot(id: number) {
    return this.http.delete<any>(`${API}/slots/${id}/unbook/`);
  }

  createSlot(data: any) {
    return this.http.post<TimeSlot>(`${API}/slots/create/`, data);
  }

  getAdminSlots(weekStart?: string, category?: string) {
    let params = new HttpParams();
    if (weekStart) params = params.set('week_start', weekStart);
    if (category) params = params.set('category', category);
    return this.http.get<TimeSlot[]>(`${API}/admin/slots/`, { params });
  }
}
