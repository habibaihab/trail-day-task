import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-left-side',
  imports: [CommonModule,TranslateModule],
  templateUrl: './left-side.component.html',
  styleUrl: './left-side.component.scss'
})
export class LeftSideComponent {
  maxRating:number=5;
  rating:number=4;
  constructor(private translate:TranslateService){

  }
  

}
