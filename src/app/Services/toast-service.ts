import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id:      number;
  message: string;
  type:    ToastType;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _toasts = signal<ToastItem[]>([]);
  readonly toasts  = this._toasts.asReadonly();
  private  nextId  = 0;

  success(message: string, duration = 4000) { this.add(message, 'success', duration); }
  error  (message: string, duration = 5000) { this.add(message, 'error',   duration); }
  warning(message: string, duration = 4000) { this.add(message, 'warning', duration); }
  info   (message: string, duration = 4000) { this.add(message, 'info',    duration); }

  dismiss(id: number) {
    this._toasts.update(list => list.filter(t => t.id !== id));
  }

  private add(message: string, type: ToastType, duration: number) {
    const id = this.nextId++;
    this._toasts.update(list => [...list, { id, message, type }]);
    setTimeout(() => this.dismiss(id), duration);
  }
}