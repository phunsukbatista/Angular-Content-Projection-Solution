import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child-component',
  templateUrl: './child-component.component.html',
  styleUrls: ['./child-component.component.css']
})
export class ChildComponent {
  @Output() childEvent = new EventEmitter<string>();

  sendMessageToParent() {
    this.childEvent.emit('Hello from the Child Component!');
  }
}
