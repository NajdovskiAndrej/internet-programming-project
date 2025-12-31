import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './courses.html'
})
export class CoursesComponent {

  courses = [
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      description: 'Variables, types, functions, scope, and ES6 basics.'
    },
    {
      id: 2,
      title: 'DOM & Browser APIs',
      description: 'DOM manipulation, events, and browser interaction.'
    },
    {
      id: 3,
      title: 'Angular & TypeScript',
      description: 'Components, services, routing, and RxJS basics.'
    }
  ];
}
