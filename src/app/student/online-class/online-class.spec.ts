import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineClass } from './online-class';

describe('OnlineClass', () => {
  let component: OnlineClass;
  let fixture: ComponentFixture<OnlineClass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnlineClass]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnlineClass);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
