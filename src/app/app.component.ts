import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/shared/header.component';
import { FooterComponent } from './components/shared/footer.component';
import { UsersService } from './services/user.service';
import { Products } from './interface/products';
import { ProductListComponent } from './pages/product/product-list.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FooterComponent,
    NavbarComponent,
    ProductListComponent,
    ProductListComponent,
  ],

  template: `
    <app-navbar></app-navbar>
    <router-outlet></router-outlet>
    <div class="m-2"><router-outlet /></div>
    <app-product-list></app-product-list>

    <app-footer></app-footer>
  `,
})
export class AppComponent implements OnInit {
  name = 'Angular App';
  title = 'assignmentTwo';
  //private user: User = { id: 1, username: 'abieh', email: 'abieh@gmail.com' };
  private products: Products = {
    id: 1,
    title: 'Product 1',
    price: 100,
    description: 'This is a product',
    category: 'Electronics',
    image:
      'https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png',
  };
  constructor(private userService: UsersService) {}
  ngOnInit(): void {
    this.onGetUsers();
    // this.onGetUser();
    this.onCreateUser();
  }
  onGetUsers(): void {
    this.userService.getAllUsers().subscribe(
      (Response) => console.table(Response),
      (error) => console.log(error),
      () => console.log('done')
    );
  }

  onCreateUser(): void {
    this.userService.createProducts(this.products).subscribe(
      (Response) => console.log(Response),
      (error) => console.log(error),
      () => console.log('you are created')
    );
  }
  //type HttpResponse = { code: number; data: string; msg: string };
  //const observable = new Observable<HttpResponse>((Subscriber) => {
  //  console.log('inside subscriber');
  // Subscriber.next({ code: 200,data: 'This is the first product', msg: '',});
  // Subscriber.next({ code: 200, data: 'This is the second product', msg: '', });
  // Subscriber.next({ code: 200, data: 'This is the third product', msg: '', });
  //Subscriber.next({ code: 500, data: '', msg: 'an error occured' });
  // setTimeout(() => {
  //   Subscriber.next({ code: 200, data: 'This is the fourth product, but it is not the last one', msg: '', });
  //   Subscriber.complete();  }, 3 * 1000);
  // console.log('sunscriber done something....');    });
  //observable.subscribe({ next(response: HttpResponse) { console.log('got response', response);  },
  // error(error: any) {console.log('some thing went wrong', error);  }, complete() { console.log('complete');
  // },
  //});
}
