import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lesson.html'
})
export class LessonComponent {

  id!: number;
  lesson = {
    title: '',
    content: [] as string[]
  };

  constructor(private route: ActivatedRoute) {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadLesson();
  }

  private loadLesson() {
    if (this.id === 1) {
      this.lesson = {
        title: 'JavaScript Fundamentals',
        content: [
          'JavaScript is a high-level, interpreted programming language used to create interactive behavior on websites.',
          'Variables store data values. In modern JavaScript, variables are declared using let and const.',
          'The let keyword creates block-scoped variables, meaning they only exist inside the block they are defined in.',
          'The const keyword is used for values that should not be reassigned. While the variable cannot be reassigned, objects declared with const can still be modified.',
          'Functions allow you to group reusable logic. Functions can be declared using function syntax or arrow functions.',
          'JavaScript is dynamically typed, meaning variables do not require explicit type definitions.',
          'Understanding scope, variables, and functions is essential before working with frameworks like Angular.'
        ]
      };
    }

    if (this.id === 2) {
      this.lesson = {
        title: 'DOM & Browser APIs',
        content: [
          'The Document Object Model (DOM) represents the structure of an HTML document as a tree.',
          'JavaScript can access and manipulate DOM elements using methods like querySelector and getElementById.',
          'Events allow JavaScript to respond to user actions such as clicks, key presses, and mouse movements.',
          'The addEventListener method is used to attach event handlers to elements.',
          'Browser APIs such as localStorage allow data to be saved in the browser.',
          'DOM manipulation is the foundation of interactive web applications.',
          'Frameworks like Angular abstract much of this work, but understanding the DOM is still critical.'
        ]
      };
    }

    if (this.id === 3) {
      this.lesson = {
        title: 'Angular & TypeScript',
        content: [
          'Angular is a frontend framework used to build scalable single-page applications.',
          'Angular uses TypeScript, a superset of JavaScript that adds static typing.',
          'Components are the building blocks of Angular applications.',
          'Each component controls a part of the UI and contains logic and a template.',
          'Services are used to share data and logic between components.',
          'RxJS provides observables for handling asynchronous data streams.',
          'Angular routing allows navigation between views without page reloads.'
        ]
      };
    }
  }
}
