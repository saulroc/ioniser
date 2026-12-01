import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ContactPageRoutingModule } from './contact-routing.module';

import { ContactPage } from './contact.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ContactPageRoutingModule
  ],
  declarations: [ContactPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ContactPageModule {}
