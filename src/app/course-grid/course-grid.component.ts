import { Component } from '@angular/core';

import { Options } from '@angular-slider/ngx-slider';
@Component({
  selector: 'app-course-grid',
  standalone: false,
  templateUrl: './course-grid.component.html',
  styleUrl: './course-grid.component.css'
})
export class CourseGridComponent {
  minValue: number = 0;
  maxValue: number = 120000;
  sliderValue: number = 10000;
  sliderHighValue: number = 90000;

  sliderOptions: Options = {
    floor: 0,
    ceil: 120000,
    step: 1000,
    translate: (value: number): string => {
      return '₹' + value;
    }
  };
}
