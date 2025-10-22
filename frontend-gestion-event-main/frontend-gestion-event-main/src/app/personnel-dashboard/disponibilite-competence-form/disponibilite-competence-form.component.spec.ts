import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisponibiliteCompetenceFormComponent } from './disponibilite-competence-form.component';

describe('DisponibiliteCompetenceFormComponent', () => {
  let component: DisponibiliteCompetenceFormComponent;
  let fixture: ComponentFixture<DisponibiliteCompetenceFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DisponibiliteCompetenceFormComponent]
    });
    fixture = TestBed.createComponent(DisponibiliteCompetenceFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
