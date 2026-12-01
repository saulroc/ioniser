import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { HighScorePageRoutingModule } from './high-score-routing.module';

import { HighScorePage } from './high-score.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HighScorePageRoutingModule
  ],
  declarations: [HighScorePage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HighScorePageModule {}
