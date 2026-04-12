import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="feed-container">
      <div class="tabs">
        <button [class.active]="activeTab === 'following'" (click)="activeTab = 'following'">Following</button>
        <button [class.active]="activeTab === 'foryou'" (click)="activeTab = 'foryou'">For You</button>
      </div>

      <div class="feed-content" *ngIf="activeTab === 'following'">
        <h2>Following Feed</h2>
        <p>Your curated channels directly from Telegram.</p>
        <div *ngFor="let msg of followingFeed" class="message-card">
          <div class="header">
            <strong>{{ msg.channelName }}</strong>
          </div>
          <div class="body">{{ msg.text }}</div>
          <div class="footer">
            <span>Views: {{ msg.views || 0 }}</span>
            <span>Date: {{ msg.date | date:'short' }}</span>
          </div>
        </div>
      </div>

      <div class="feed-content" *ngIf="activeTab === 'foryou'">
        <h2>For You Feed</h2>
        <p>Recommendations curated by Supabase backend based on region/language.</p>
        <div *ngFor="let msg of forYouFeed" class="message-card">
          <div class="header">
            <strong>{{ msg.channelName }}</strong> <span class="badge">Recommended</span>
          </div>
          <div class="body">{{ msg.text }}</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .feed-container { max-width: 600px; margin: 0 auto; padding: 20px; font-family: sans-serif; }
    .tabs { display: flex; gap: 10px; margin-bottom: 20px; border-bottom: 1px solid #ddd; padding-bottom: 10px; }
    .tabs button { background: none; border: none; font-size: 1.2rem; cursor: pointer; color: #555; font-weight: bold; }
    .tabs button.active { color: #0088cc; border-bottom: 2px solid #0088cc; }
    .message-card { border: 1px solid #ddd; border-radius: 8px; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
    .header { margin-bottom: 10px; font-size: 1.1rem; color: #333; }
    .body { margin-bottom: 10px; line-height: 1.4; color: #444; }
    .footer { font-size: 0.85rem; color: #888; display: flex; justify-content: space-between; }
    .badge { font-size: 0.75rem; background: #e0f2fe; color: #0284c7; padding: 2px 6px; border-radius: 4px; margin-left: 10px; }
  `]
})
export class FeedComponent implements OnInit {
  activeTab: 'following' | 'foryou' = 'following';

  followingFeed: any[] = [
    { id: 1, channelName: 'Tech News Daily', text: 'Angular 17 released with new control flow syntax!', date: Date.now(), views: 1200 },
    { id: 2, channelName: 'Local Updates', text: 'Weather forecast for tomorrow: Sunny and warm.', date: Date.now(), views: 500 }
  ];

  forYouFeed: any[] = [
    { id: 3, channelName: 'Global Markets', text: 'Stocks rally as tech sector leads the charge.', date: Date.now(), views: 5000 },
    { id: 4, channelName: 'Science Weekly', text: 'New discovery in quantum computing announced today.', date: Date.now(), views: 3200 }
  ];

  constructor() {}

  ngOnInit(): void {}
}
