import { LOCALE_ID, NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { AppRoutingModule } from './app-routing.module';
import { BrowserModule } from '@angular/platform-browser';
import { CoreModule } from './core/core-module';
import { FeaturesModule } from './features/features-module';
import { SharedModule } from './shared/shared-module';
import { ReactiveFormsModule } from '@angular/forms';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { environment } from '../environments/environment';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { CustomPaginatorIntl } from './shared/components/paginator/CustomPaginatorIntl';

registerLocaleData(localePt, 'pt-BR');

export const MY_DATE_FORMATS = {
  parse: {
    dateInput: 'DD/MM/YYYY', // entrada
  },
  display: {
    dateInput: 'DD/MM/YYYY', // input no campo
    monthYearLabel: 'MM YYYY',
    dateA11yLabel: 'DD/MM/YYYY',
    monthYearA11yLabel: 'MM YYYY',
  },
};

@NgModule({
  declarations: [
    AppComponent
  ],
  exports: [],
  imports: [
    AppRoutingModule,
    BrowserModule,
    CoreModule,
    FeaturesModule,
    SharedModule,
    ReactiveFormsModule,
  ],
  providers: [
    provideHttpClient(withInterceptors([authInterceptor])),
    {
      provide: LOCALE_ID,
      useValue: 'pt-BR',
    },
    {
      provide: MAT_DATE_LOCALE,
      useValue: 'pt-BR',
    },
    {
      provide: MAT_DATE_FORMATS,
      useValue: MY_DATE_FORMATS,
    },
    {
      provide: 'ENVIRONMENT',
      useValue: environment,
    },
    {
      provide: MatPaginatorIntl,
      useClass: CustomPaginatorIntl,
    },
  ],
  bootstrap: [
    AppComponent
  ],
})
export class AppModule {}
