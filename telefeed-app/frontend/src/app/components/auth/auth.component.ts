import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TelegramAuthService } from '../../services/telegram-auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <h2>Log in to Telefeed</h2>
      <p>Use your Telegram account to view your curated feed.</p>

      <div *ngIf="!waitingForCode">
        <input [(ngModel)]="phoneNumber" placeholder="+1234567890" />
        <button (click)="requestCode()">Get Code</button>
      </div>

      <div *ngIf="waitingForCode">
        <p>Code sent to {{ phoneNumber }} via Telegram</p>
        <input [(ngModel)]="verificationCode" placeholder="Code" />
        <button (click)="verifyCode()">Sign In</button>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { max-width: 400px; margin: 40px auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; text-align: center; }
    input { display: block; width: 100%; padding: 10px; margin-bottom: 10px; box-sizing: border-box; }
    button { padding: 10px 20px; background-color: #0088cc; color: white; border: none; border-radius: 4px; cursor: pointer; }
    button:hover { background-color: #006699; }
  `]
})
export class AuthComponent {
  phoneNumber = '';
  verificationCode = '';
  waitingForCode = false;
  phoneCodeHash = 'dummy_hash';

  constructor(private authService: TelegramAuthService) {}

  async requestCode() {
    if (this.phoneNumber) {
      await this.authService.startAuth(this.phoneNumber);
      this.waitingForCode = true;
    }
  }

  async verifyCode() {
    if (this.verificationCode) {
      await this.authService.verifyCode(this.verificationCode, this.phoneNumber, this.phoneCodeHash);
      alert('Logged in successfully! (mocked)');
    }
  }
}
