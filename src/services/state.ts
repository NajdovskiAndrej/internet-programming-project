import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class StateService {

  private themeSubject = new BehaviorSubject<'dark' | 'light'>('dark');
  theme$ = this.themeSubject.asObservable();

  private scoreSubject = new BehaviorSubject<number>(0);
  private correctSubject = new BehaviorSubject<number>(0);
  private wrongSubject = new BehaviorSubject<number>(0);

  score$ = this.scoreSubject.asObservable();
  correct$ = this.correctSubject.asObservable();
  wrong$ = this.wrongSubject.asObservable();

  constructor() {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light';
    if (savedTheme) {
      this.themeSubject.next(savedTheme);
      document.documentElement.classList.toggle('light', savedTheme === 'light');
    }
  }

  toggleTheme() {
    const next = this.themeSubject.value === 'dark' ? 'light' : 'dark';
    this.themeSubject.next(next);
    document.documentElement.classList.toggle('light', next === 'light');
    localStorage.setItem('theme', next);
  }

  incrementCorrect() {
    this.correctSubject.next(this.correctSubject.value + 1);
    this.scoreSubject.next(this.scoreSubject.value + 1);
  }

  incrementWrong() {
    this.wrongSubject.next(this.wrongSubject.value + 1);
  }

  resetStats() {
    this.scoreSubject.next(0);
    this.correctSubject.next(0);
    this.wrongSubject.next(0);
  }
}
