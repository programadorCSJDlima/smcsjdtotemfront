import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitarDniComponent } from './solicitar-dni.component';

describe('SolicitarDniComponent', () => {
  let component: SolicitarDniComponent;
  let fixture: ComponentFixture<SolicitarDniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitarDniComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolicitarDniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
