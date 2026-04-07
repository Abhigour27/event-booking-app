import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EventsService } from '../../services/events.service';
import { AuthService } from '../../services/auth.service';
import { TimeSlot, EVENT_CATEGORIES } from '../../models/slot.model';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss']
})
export class CalendarComponent implements OnInit {
  categories = ['All', ...EVENT_CATEGORIES];
  selectedCategory = 'All';
  weekDays: Date[] = [];
  slots: TimeSlot[] = [];
  loading = false;
  currentWeekStart!: Date;

  constructor(
    private eventsService: EventsService,
    public auth: AuthService,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    this.currentWeekStart = this.getMonday(new Date());
    this.buildWeekDays();
    this.loadSlots();
  }

  getMonday(d: Date): Date {
    const date = new Date(d);
    const day = date.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    date.setDate(date.getDate() + diff);
    date.setHours(0, 0, 0, 0);
    return date;
  }

  buildWeekDays() {
    this.weekDays = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(this.currentWeekStart);
      d.setDate(d.getDate() + i);
      return d;
    });
  }

  loadSlots() {
    this.loading = true;
    const weekStr = this.formatDate(this.currentWeekStart);
    const cat = this.selectedCategory === 'All' ? undefined : this.selectedCategory;

    this.eventsService.getSlots(weekStr, cat).subscribe({
      next: (data) => {
        this.slots = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snack.open('Failed to load slots', 'Close', { duration: 3000 });
      }
    });
  }

  getSlotsForDay(day: Date): TimeSlot[] {
    return this.slots.filter(s => {
      const slotDate = new Date(s.start_time);
      return slotDate.toDateString() === day.toDateString();
    });
  }

  prevWeek() {
    this.currentWeekStart.setDate(this.currentWeekStart.getDate() - 7);
    this.currentWeekStart = new Date(this.currentWeekStart);
    this.buildWeekDays();
    this.loadSlots();
  }

  nextWeek() {
    this.currentWeekStart.setDate(this.currentWeekStart.getDate() + 7);
    this.currentWeekStart = new Date(this.currentWeekStart);
    this.buildWeekDays();
    this.loadSlots();
  }

  book(slot: TimeSlot) {
    this.eventsService.bookSlot(slot.id).subscribe({
      next: (updated) => {
        const idx = this.slots.findIndex(s => s.id === updated.id);
        if (idx !== -1) this.slots[idx] = updated;
        this.slots = [...this.slots];
        this.snack.open('Slot booked!', '', { duration: 2000 });
      },
      error: (err) => {
        this.snack.open(err.error?.detail || 'Booking failed', 'Close', { duration: 3000 });
      }
    });
  }

  unbook(slot: TimeSlot) {
    this.eventsService.unbookSlot(slot.id).subscribe({
      next: () => {
        const idx = this.slots.findIndex(s => s.id === slot.id);
        if (idx !== -1) {
          this.slots[idx] = { ...this.slots[idx], is_booked: false, booked_by: null, booked_by_username: null };
          this.slots = [...this.slots];
        }
        this.snack.open('Unbooked successfully', '', { duration: 2000 });
      },
      error: () => {
        this.snack.open('Failed to unbook', 'Close', { duration: 3000 });
      }
    });
  }

  isMyBooking(slot: TimeSlot): boolean {
    return slot.booked_by === this.auth.currentUser?.id;
  }

  formatDate(d: Date): string {
    return d.toISOString().split('T')[0];
  }

  formatTime(dt: string): string {
    return new Date(dt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  onCategoryChange() {
    this.loadSlots();
  }

  get weekRangeLabel(): string {
    const end = new Date(this.currentWeekStart);
    end.setDate(end.getDate() + 6);
    const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    return `${this.currentWeekStart.toLocaleDateString('en-US', opts)} – ${end.toLocaleDateString('en-US', opts)}, ${end.getFullYear()}`;
  }
}
