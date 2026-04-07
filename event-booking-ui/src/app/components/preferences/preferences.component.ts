import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import { EVENT_CATEGORIES } from '../../models/slot.model';

@Component({
  selector: 'app-preferences',
  templateUrl: './preferences.component.html',
  styleUrls: ['./preferences.component.scss']
})
export class PreferencesComponent implements OnInit {
  categories = EVENT_CATEGORIES;
  selected: string[] = [];
  saving = false;

  constructor(private auth: AuthService, private snack: MatSnackBar) {}

  ngOnInit() {
    this.selected = [...(this.auth.currentUser?.preferences || [])];
  }

  toggle(cat: string) {
    const idx = this.selected.indexOf(cat);
    if (idx >= 0) {
      this.selected.splice(idx, 1);
    } else {
      this.selected.push(cat);
    }
  }

  isSelected(cat: string) {
    return this.selected.includes(cat);
  }

  save() {
    this.saving = true;
    this.auth.updatePreferences(this.selected).subscribe({
      next: () => {
        this.saving = false;
        this.snack.open('Preferences saved!', '', { duration: 2000 });
      },
      error: () => {
        this.saving = false;
        this.snack.open('Failed to save', 'Close', { duration: 3000 });
      }
    });
  }
}
