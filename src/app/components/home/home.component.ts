import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { LeftSideComponent } from '../left-side/left-side.component';
import { RightSideComponent } from '../right-side/right-side.component';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  imports: [HeaderComponent, LeftSideComponent, RightSideComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  currentLang: string = 'en';
  constructor(private translate: TranslateService) {
    // اللغة الحالية أو الافتراضية أو fallback 'en'
    this.currentLang =
      this.translate.currentLang || this.translate.getDefaultLang() || 'en';

    // متابعة أي تغيير في اللغة
    this.translate.onLangChange.subscribe((event) => {
      this.currentLang = event.lang;
    });
  }
  isOverlayOpen = false;

  showOverlay() {
    this.isOverlayOpen = true;
  }

  closeOverlay() {
    this.isOverlayOpen = false;
  }
}
