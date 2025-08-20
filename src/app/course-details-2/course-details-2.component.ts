import { Component } from '@angular/core';

@Component({
  selector: 'app-course-details-2',
  standalone: false,
  templateUrl: './course-details-2.component.html',
  styleUrl: './course-details-2.component.css'
})
export class CourseDetails2Component {
courseSections = [
  {
    title: 'Introduction',
    open: false,
    lectures: [
      {
        title: 'Lecture 1.1: Welcome',
        duration: '01:30'
      },
      {
        title: 'Lecture 1.2: Exercise - Your first design challenge',
        duration: '02:53'
      }
    ]
  },
  {
    title: 'Angular Basics',
    open: false,
    lectures: [
      {
        title: 'Lecture 2.1: Components',
        duration: '03:45'
      },
      {
        title: 'Lecture 2.2: Modules',
        duration: '04:10'
      }
    ]
  }
];

toggleSection(index: number): void {
  this.courseSections[index].open = !this.courseSections[index].open;
}
}
