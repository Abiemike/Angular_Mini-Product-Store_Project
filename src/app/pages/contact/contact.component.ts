import { Component } from '@angular/core';
import { ContactService } from '../../services/contact.service';
@Component({
  selector: 'app-contact',

  template: `
    <h1>Contact</h1>
    <form>
      <div>
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" required class="pass" />
      </div>
      <div>
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required class="pass" />
      </div>
      <div>
        <label for="message">Message:</label>
        <textarea id="message" name="message"></textarea>
      </div>
      <button type="submit">Send Message</button>
    </form>
  `,
  styleUrls: ['./contact.component.css'],
})
export class ContactComponent {
  constructor(private contactService: ContactService) {}

  sendMessage(formData: any) {
    this.contactService
      .sendMessage(formData)
      .then((data) => {
        console.log('Success:', data);
      })
      .catch((error) => {
        console.error('Error sending message:', error);
      });
  }
}
