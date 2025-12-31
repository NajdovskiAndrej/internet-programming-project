import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { QuizService } from '../../services/quiz';
import { StateService } from '../../services/state';
import { Subscription, switchMap } from 'rxjs';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './quiz.html'
})
export class QuizComponent implements OnInit, OnDestroy {

  quiz: {
    q: string;
    options: string[];
    correct: number;
  }[] = [];

  index = 0;
  loading = true;
  finished = false;

  private sub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private quizService: QuizService,
    private state: StateService,
    private router: Router,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit() {
    this.sub = this.route.paramMap
      .pipe(
        switchMap(params => {
          const id = Number(params.get('id'));

          this.index = 0;
          this.finished = false;
          this.loading = true;
          this.quiz = [];

          return this.quizService.getQuiz(id);
        })
      )
      .subscribe(q => {
        this.quiz = q;
        this.loading = false;

        this.cdr.detectChanges();
      });
  }

  answer(optionIndex: number) {
    const current = this.quiz[this.index];
    if (!current) return;

    if (optionIndex === current.correct) {
      this.state.incrementCorrect();
    } else {
      this.state.incrementWrong();
    }

    this.index++;

    if (this.index >= this.quiz.length) {
      this.finished = true;
      this.router.navigate(['/dashboard']);
    }
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
