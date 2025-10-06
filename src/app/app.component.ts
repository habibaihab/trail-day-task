import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { Component } from '@angular/core';
import { HomeComponent } from "./components/home/home.component";
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  imports: [HomeComponent,CommonModule,ButtonModule,DialogModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'traning-task';
  currentLang: string = 'en';
  display:boolean =false;
  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('ar'); 
    this.translate.use('ar');
    this.currentLang = this.translate.currentLang || 'en';

    this.translate.onLangChange.subscribe((event) => {
      this.currentLang = event.lang;
    });
  }
  showDialog(){
    this.display=true
  }
  closeDialog() {
    this.display = false;
    console.log("close")
  }
}
