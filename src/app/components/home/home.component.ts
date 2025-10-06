import { Component, EventEmitter, Output } from '@angular/core';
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
    this.currentLang =
      this.translate.currentLang || this.translate.getDefaultLang() || 'en';

    this.translate.onLangChange.subscribe((event) => {
      this.currentLang = event.lang;
    });
  }
 


  @Output() closeDialogEvent = new EventEmitter<void>();

  closeDialog() {
    this.closeDialogEvent.emit();
  }
}
