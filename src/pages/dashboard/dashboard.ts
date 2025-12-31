import { Component } from '@angular/core';
import { StateService } from '../../services/state';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent {
  score$;
  correct$;
  wrong$;

  constructor(private state: StateService) {
    this.score$ = this.state.score$;
    this.correct$ = this.state.correct$;
    this.wrong$ = this.state.wrong$;
  }
}
