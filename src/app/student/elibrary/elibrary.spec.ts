import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Elibrary } from './elibrary';

describe('Elibrary', () => {
  let component: Elibrary;
  let fixture: ComponentFixture<Elibrary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Elibrary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Elibrary);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
