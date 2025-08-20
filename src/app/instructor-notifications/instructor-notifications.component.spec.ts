import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstructorNotificationsComponent } from './instructor-notifications.component';

describe('InstructorNotificationsComponent', () => {
  let component: InstructorNotificationsComponent;
  let fixture: ComponentFixture<InstructorNotificationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InstructorNotificationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InstructorNotificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
