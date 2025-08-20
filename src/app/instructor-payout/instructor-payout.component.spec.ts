import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstructorPayoutComponent } from './instructor-payout.component';

describe('InstructorPayoutComponent', () => {
  let component: InstructorPayoutComponent;
  let fixture: ComponentFixture<InstructorPayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InstructorPayoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InstructorPayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
