import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { FreeComponent } from './free/free.component';
import { ProductsComponent } from './products/products.component';
import { PreviewComponent } from './preview/preview.component';
import { DecksComponent } from './decks/decks.component';

const routes = [
  { path: '', component: HomeComponent },
  { path: 'free', component: FreeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'preview', component: PreviewComponent },
  { path: 'decks', component: DecksComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
