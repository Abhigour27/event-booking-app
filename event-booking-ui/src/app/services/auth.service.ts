import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router';
import { User } from '../models/slot.model';

const API = 'http://localhost:8000/api/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser$ = new BehaviorSubject<User | null>(null);
  user$ = this.currentUser$.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    const saved = localStorage.getItem('user');
    if (saved) this.currentUser$.next(JSON.parse(saved));
  }

  get currentUser(): User | null {
    return this.currentUser$.value;
  }

  get token(): string | null {
    return localStorage.getItem('access');
  }

  login(username: string, password: string) {
    return this.http.post<any>(`${API}/login/`, { username, password }).pipe(
      tap(res => {
        localStorage.setItem('access', res.access);
        localStorage.setItem('refresh', res.refresh);
        this.fetchMe().subscribe();
      })
    );
  }

  register(data: any) {
    return this.http.post<any>(`${API}/register/`, data).pipe(
      tap(res => {
        localStorage.setItem('access', res.access);
        localStorage.setItem('refresh', res.refresh);
        this.currentUser$.next(res.user);
        localStorage.setItem('user', JSON.stringify(res.user));
      })
    );
  }

  fetchMe() {
    return this.http.get<User>(`${API}/me/`).pipe(
      tap(user => {
        this.currentUser$.next(user);
        localStorage.setItem('user', JSON.stringify(user));
      })
    );
  }

  updatePreferences(preferences: string[]) {
    return this.http.put<any>(`${API}/me/preferences/`, { preferences }).pipe(
      tap(() => {
        const user = { ...this.currentUser!, preferences };
        this.currentUser$.next(user);
        localStorage.setItem('user', JSON.stringify(user));
      })
    );
  }

  logout() {
    localStorage.clear();
    this.currentUser$.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!this.token;
  }
}
