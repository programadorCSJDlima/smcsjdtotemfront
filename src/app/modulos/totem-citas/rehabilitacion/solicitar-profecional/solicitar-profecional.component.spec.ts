import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitarProfecionalComponent } from './solicitar-profecional.component';

describe('SolicitarProfecionalComponent', () => {
  let component: SolicitarProfecionalComponent;
  let fixture: ComponentFixture<SolicitarProfecionalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitarProfecionalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolicitarProfecionalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
