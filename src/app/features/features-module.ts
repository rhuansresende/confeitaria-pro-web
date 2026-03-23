import { NgModule } from '@angular/core';
import { FeaturesRoutingModule } from './features-routing.module';
import { NotFoundComponent } from './not-found/not-found.component';

@NgModule({
  declarations: [NotFoundComponent],
  imports: [FeaturesRoutingModule],
})
export class FeaturesModule {}
