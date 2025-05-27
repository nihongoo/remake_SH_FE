import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  constructor() { }

  language() {
    const language = localStorage.getItem('language');
    if (!language) {
      return 'VN';
    } else {
      console.log(language);
      return language;
    }
  }
}
