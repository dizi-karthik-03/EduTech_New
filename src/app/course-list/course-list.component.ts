import { Component } from '@angular/core';
import { Options } from '@angular-slider/ngx-slider';
@Component({
  selector: 'app-course-list',
  standalone: false,
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent {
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
