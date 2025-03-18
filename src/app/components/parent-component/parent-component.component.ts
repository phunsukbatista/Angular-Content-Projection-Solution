import { Component } from '@angular/core';

@Component({
  selector: 'app-parent-component',
  templateUrl: './parent-component.component.html',
  styleUrls: ['./parent-component.component.css']
})
export class ParentComponent {
  title = 'Interactive Content Projection in Angular';
  showFooterContent = true;
  headerContent = 'This is a header content that can be updated.';
  footerContent = 'Footer content is visible.';
  toggleText = 'Hide Footer Content';

  // Toggle footer content visibility
  toggleFooter() {
    this.showFooterContent = !this.showFooterContent;
    this.toggleText = this.showFooterContent ? 'Hide Footer Content' : 'Show Footer Content';
  }

  // Update header content dynamically
  updateHeaderContent(content: string) {
    this.headerContent = content;
  }

  // Handle data passed from child component
  handleChildEvent(data: string) {
    alert('Received data from child component: ' + data);
  }
}
