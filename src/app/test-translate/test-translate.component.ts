import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-test-translate',
  templateUrl: './test-translate.component.html',
  styleUrl: './test-translate.component.css'
})
export class TestTranslateComponent {
  constructor(public trans: TranslateService) {

    trans.addLangs(['en', 'fr']);
    trans.setDefaultLang('en');
    // const browserLang = translate.getBrowserLang();
    // translate.use(browserLang.match(/en|fr/) ? browserLang : 'en');
    // translate.use('en');

  }
}
