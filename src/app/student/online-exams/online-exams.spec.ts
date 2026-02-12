import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineExams } from './online-exams';

describe('OnlineExams', () => {
  let component: OnlineExams;
  let fixture: ComponentFixture<OnlineExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnlineExams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnlineExams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
