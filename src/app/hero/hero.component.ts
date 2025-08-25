import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  ngAfterViweInit(){
    const video: HTMLVideoElement | null = document.querySelector('.hero-video')
    if (video) {
      video.muted = true;
    }
  }
}
