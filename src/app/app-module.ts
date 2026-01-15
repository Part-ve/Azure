
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

// Feature components (class names must be PascalCase)
import { Orders } from './orders/orders';
import { Products } from './products/products';
import { MovieTicket } from './movie-ticket/movie-ticket';
import { MovieList } from './movielist/movielist';
// import { ProductList } from './product-list/product-list';
// import { CartList } from './cart-list/cart-list';
       // ✅ use your actual class name

@NgModule({
  declarations: [
    App,
    Orders,
    Products,
    MovieTicket,
    MovieList,
    
    // or CartItem if that's your child component
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [MovieList] // ✅ Bootstrap the app shell (recommended)
})
export class AppModule { }
