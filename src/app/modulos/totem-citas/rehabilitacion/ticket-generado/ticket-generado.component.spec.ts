import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketGeneradoComponent } from './ticket-generado.component';

describe('TicketGeneradoComponent', () => {
  let component: TicketGeneradoComponent;
  let fixture: ComponentFixture<TicketGeneradoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketGeneradoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketGeneradoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
