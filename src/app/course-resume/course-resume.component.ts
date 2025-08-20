import { Component } from '@angular/core';

@Component({
  selector: 'app-course-resume',
  standalone: false,
  templateUrl: './course-resume.component.html',
  styleUrl: './course-resume.component.css'
})
export class CourseResumeComponent {


 
  sections = [
    {
      title: 'Introduction of Digital Marketing',
      lectures: 3,
      completed: '1/3',
      progress: 50,
      open: false,
      items: [
        {
          title: 'Introduction',
          duration: '2m 10s',
          subtopics: [
            { time: '5.20', title: 'Describe SEO Engine' },
            { time: '5.20', title: 'Know about all marketing' }
          ]
        },
        {
          title: 'What is Digital Marketing',
          duration: '2m 10s',
          subtopics: []
        },
        {
          title: 'Type of Digital Marketing',
          duration: '18m 10s',
          subtopics: []
        }
      ]
    },
    {
      title: 'SEO Basics',
      lectures: 2,
       completed: '1/3',
      progress: 70,
      open: false,
      items: [
        {
          title: 'Intro to SEO',
          duration: '3m 30s',
           subtopics: [
            { time: '5.20', title: 'Describe SEO Engine' },
            { time: '5.20', title: 'Know about all marketing' }
          ]
        },
          {
          title: 'Type of Digital Marketing',
          duration: '18m 10s',
          subtopics: []
        }
      ]
    }
  ];

  toggleSection(index: number) {
    this.sections[index].open = !this.sections[index].open;
  }
}




