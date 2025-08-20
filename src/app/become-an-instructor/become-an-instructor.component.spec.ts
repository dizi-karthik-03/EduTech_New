import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BecomeAnInstructorComponent } from './become-an-instructor.component';

describe('BecomeAnInstructorComponent', () => {
  let component: BecomeAnInstructorComponent;
  let fixture: ComponentFixture<BecomeAnInstructorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BecomeAnInstructorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BecomeAnInstructorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
