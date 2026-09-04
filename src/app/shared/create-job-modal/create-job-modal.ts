import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-create-job-modal',
  imports: [],
  templateUrl: './create-job-modal.html',
  styleUrl: './create-job-modal.css',
})
export class CreateJobModal {
  @Output() closed = new EventEmitter<void>();

  close(): void {
    this.closed.emit();
  }
}
