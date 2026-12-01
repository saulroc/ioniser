import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HighScorePage } from './high-score.page';

describe('HighScorePage', () => {
  let component: HighScorePage;
  let fixture: ComponentFixture<HighScorePage>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ HighScorePage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(HighScorePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
