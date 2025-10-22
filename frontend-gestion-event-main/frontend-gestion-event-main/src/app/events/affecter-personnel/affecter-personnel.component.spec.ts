import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AffecterPersonnelComponent } from './affecter-personnel.component';

describe('AffecterPersonnelComponent', () => {
  let component: AffecterPersonnelComponent;
  let fixture: ComponentFixture<AffecterPersonnelComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AffecterPersonnelComponent]
    });
    fixture = TestBed.createComponent(AffecterPersonnelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
