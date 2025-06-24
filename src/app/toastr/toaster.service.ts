import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Report } from '../../shared/interface';

@Injectable({
  providedIn: 'root',
})
export class ToasterService {
  private toasts: Toast[] = [];
  private toastSubject = new BehaviorSubject<Toast[]>([]);
  toast$ = this.toastSubject.asObservable();
  private show(
    title: string,
    message: string,
    type: 'success' | 'error' | 'info' | 'warning',
  ) {
    const id = Date.now();
    const toast: Toast = { id, title, message, type };
    this.toasts.push(toast);
    this.toastSubject.next(this.toasts);
    setTimeout(() => this.remove(id), 3000);
    return id;
  }

  remove(id: number) {
    this.toasts = this.toasts.filter((t) => t.id !== id);
    this.toastSubject.next(this.toasts);
  }

  success(titleReport: Report, messageReport: Report, submessage: string = "") {
    const language = localStorage.getItem('language');
    let title = titleReport.vn;
    let message = messageReport.vn;
    if (language === 'EN') {
      title = titleReport.en;
      message = messageReport.en
    } 
    message = message + ' ' + submessage
    return this.show(title, message, 'success');
  }

  error(titleReport: Report, messageReport: Report, submessage: string = "") {
    const language = localStorage.getItem('language');
    let title = titleReport.vn;
    let message = messageReport.vn;
    if (language === 'EN') {
      title = titleReport.en;
      message = messageReport.en
    } 
    message = message + ' ' + submessage
    return this.show(title, message, 'error');
  }

  info(titleReport: Report, messageReport: Report, submessage: string = "") {
    const language = localStorage.getItem('language');
    let title = titleReport.vn;
    let message = messageReport.vn;
    if (language === 'EN') {
      title = titleReport.en;
      message = messageReport.en
    } 
    message = message + ' ' + submessage
    return this.show(title, message, 'info');
  }

  warning(titleReport: Report, messageReport: Report, submessage: string="") {
    const language = localStorage.getItem('language');
    let title = titleReport.vn;
    let message = messageReport.vn;
    if (language === 'EN') {
      title = titleReport.en;
      message = messageReport.en
    } 
    message = message + ' ' + submessage
    return this.show(title, message, 'warning');
  }

  constructor() {}
}

export interface Toast {
  id: number;
  title: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}
