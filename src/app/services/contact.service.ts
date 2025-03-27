import {  Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  constructor() {}
  getContacts() {
    return fetch("'https://fakestoreapi.com/users").then((response) =>
      response.json()
    );
  }
  sendMessage(formData: any) {
    return fetch("'https://fakestoreapi.com/users", {
      method: 'POST',
      body: JSON.stringify(formData),
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        return data;
      });
  }
}
