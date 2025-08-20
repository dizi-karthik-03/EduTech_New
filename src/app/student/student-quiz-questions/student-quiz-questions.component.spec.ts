import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentQuizQuestionsComponent } from './student-quiz-questions.component';

describe('StudentQuizQuestionsComponent', () => {
  let component: StudentQuizQuestionsComponent;
  let fixture: ComponentFixture<StudentQuizQuestionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StudentQuizQuestionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentQuizQuestionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
