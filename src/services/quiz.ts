import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class QuizService {

  private quizzes: Record<number, any[]> = {
    1: [
      {
        q: 'What does "let" declare?',
        options: ['Block-scoped variable', 'Global variable', 'Constant'],
        correct: 0
      },
      {
        q: 'What does "const" mean?',
        options: ['Value cannot change', 'Variable is global', 'Function scoped'],
        correct: 0
      },
      {
        q: 'Which keyword was used before ES6?',
        options: ['let', 'const', 'var'],
        correct: 2
      },
      {
        q: 'Which type is NOT a JavaScript primitive?',
        options: ['string', 'number', 'object'],
        correct: 2
      },
      {
        q: 'What will typeof [] return?',
        options: ['array', 'object', 'list'],
        correct: 1
      },
      {
        q: 'Which symbol is used for arrow functions?',
        options: ['=>', '->', '==>'],
        correct: 0
      },
      {
        q: 'Which method converts JSON text into an object?',
        options: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()'],
        correct: 0
      },
      {
        q: 'Which loop is commonly used to iterate arrays?',
        options: ['for', 'forEach', 'while'],
        correct: 1
      }
    ],
    2: [
      {
        q: 'Which method selects the first matching element?',
        options: ['getElement()', 'querySelector()', 'selectOne()'],
        correct: 1
      },
      {
        q: 'What does addEventListener do?',
        options: [
          'Adds a CSS style',
          'Registers an event handler',
          'Creates a new element'
        ],
        correct: 1
      },
      {
        q: 'Which event fires when a button is clicked?',
        options: ['hover', 'submit', 'click'],
        correct: 2
      },
      {
        q: 'Which property changes the text inside an element?',
        options: ['innerHTML', 'textContent', 'value'],
        correct: 1
      },
      {
        q: 'Which object represents the browser window?',
        options: ['document', 'screen', 'window'],
        correct: 2
      },
      {
        q: 'Which method removes an element from the DOM?',
        options: ['delete()', 'remove()', 'detach()'],
        correct: 1
      }
    ],
    3: [
      {
        q: 'What language is Angular written in?',
        options: ['JavaScript', 'TypeScript', 'Java'],
        correct: 1
      },
      {
        q: 'What decorator defines a component?',
        options: ['@NgModule', '@Injectable', '@Component'],
        correct: 2
      },
      {
        q: 'What is Angular routing used for?',
        options: [
          'Styling components',
          'Navigation between views',
          'Managing state'
        ],
        correct: 1
      },
      {
        q: 'Which RxJS type stores the latest value?',
        options: ['Observable', 'Subject', 'BehaviorSubject'],
        correct: 2
      },
      {
        q: 'Which directive repeats elements in a template?',
        options: ['*ngIf', '*ngFor', '*ngSwitch'],
        correct: 1
      },
      {
        q: 'What file bootstraps a standalone Angular app?',
        options: ['app.module.ts', 'main.ts', 'index.html'],
        correct: 1
      }
    ]
  };

  getQuiz(id: number): Observable<any[]> {
    return of(this.quizzes[id] ?? []).pipe(delay(500));
  }
}
