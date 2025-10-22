import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventDetailParticipantComponent } from './event-detail-participant.component';

describe('EventDetailParticipantComponent', () => {
  let component: EventDetailParticipantComponent;
  let fixture: ComponentFixture<EventDetailParticipantComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EventDetailParticipantComponent]
    });
    fixture = TestBed.createComponent(EventDetailParticipantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
