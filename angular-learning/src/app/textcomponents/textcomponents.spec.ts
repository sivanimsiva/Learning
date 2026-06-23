import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Textcomponents } from './textcomponents';

describe('Textcomponents', () => {
  let component: Textcomponents;
  let fixture: ComponentFixture<Textcomponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Textcomponents],
    }).compileComponents();

    fixture = TestBed.createComponent(Textcomponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
