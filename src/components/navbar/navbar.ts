import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { StateService } from '../../services/state';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.html'
})
export class NavbarComponent {
  constructor(private state: StateService) {}

  toggleTheme() {
    this.state.toggleTheme();
  }
}
