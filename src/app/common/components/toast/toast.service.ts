import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ToastSeverity = 'success' | 'info' | 'warn' | 'error';

export interface ToastMessage {
  id: number;
  severity: ToastSeverity;
  summary: string;
  detail?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private counter = 0;
  private readonly subject = new BehaviorSubject<ToastMessage[]>([]);
  messages$ = this.subject.asObservable();

  add(message: { severity: ToastSeverity; summary: string; detail?: string }): void {
    const id = ++this.counter;
    this.subject.next([...this.subject.value, { ...message, id }]);
    setTimeout(() => this.remove(id), 4000);
  }

  remove(id: number): void {
    this.subject.next(this.subject.value.filter(m => m.id !== id));
  }
}
