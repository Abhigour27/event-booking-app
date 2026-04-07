import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EventsService } from '../../services/events.service';
import { TimeSlot, EVENT_CATEGORIES } from '../../models/slot.model';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  categories = EVENT_CATEGORIES;
  slots: TimeSlot[] = [];
  loading = false;
  showForm = false;
  saving = false;

  displayedColumns = ['title', 'category', 'start_time', 'end_time', 'booked_by'];

  slotForm = this.fb.group({
    title: ['', Validators.required],
    category: ['', Validators.required],
    start_time: ['', Validators.required],
    end_time: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private eventsService: EventsService,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadSlots();
  }

  loadSlots() {
    this.loading = true;
    this.eventsService.getAdminSlots().subscribe({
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

  createSlot() {
    if (this.slotForm.invalid) return;
    this.saving = true;
    const val = this.slotForm.value;

    this.eventsService.createSlot(val).subscribe({
      next: (slot) => {
        this.slots = [slot, ...this.slots];
        this.saving = false;
        this.showForm = false;
        this.slotForm.reset();
        this.snack.open('Slot created!', '', { duration: 2000 });
      },
      error: (err) => {
        this.saving = false;
        const msg = err.error?.non_field_errors?.[0] || err.error?.detail || 'Failed to create slot';
        this.snack.open(msg, 'Close', { duration: 3000 });
      }
    });
  }

  formatDate(dt: string): string {
    return new Date(dt).toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }
}
