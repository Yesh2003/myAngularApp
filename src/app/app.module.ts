import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { BackendComponent } from './backend/backend.component';
import { AlertComponent } from './alert/alert.component';
import { SucessComponent } from './sucess/sucess.component';
import { InterpolationopsComponent } from './interpolationops/interpolationops.component';
import { ArmstrongnumberComponent } from './armstrongnumber/armstrongnumber.component';
import { NgdirectivescheckComponent } from './ngdirectivescheck/ngdirectivescheck.component';
import { HeaderComponent } from './header/header.component';
import { RecipesComponent } from './recipes/recipes.component';
import { RecipeListComponent } from './recipes/recipe-list/recipe-list.component';
import { RecipeDetailsComponent } from './recipes/recipe-details/recipe-details.component';
import { RecipeItemComponent } from './recipes/recipe-list/recipe-item/recipe-item.component';
import { ShoppingListComponent } from './shopping-list/shopping-list.component';
import { ShoppingEditComponent } from './shopping-list/shopping-edit/shopping-edit.component';
import { PipesDemoComponent } from './pipes-demo/pipes-demo.component';
import { RemovenumsPipe } from './removenums.pipe';
import { ChildComponent } from './child/child.component';
import { ServerElementComponent } from './server-element/server-element.component';
import { CockpitComponent } from './cockpit/cockpit.component';
import { HomeComponent } from './home/home.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { NotfoundpageComponent } from './notfoundpage/notfoundpage.component';
import { Routes, RouterModule } from '@angular/router';
import { TestingservicesService } from './testingservices.service';
import { UsersComponent } from './users/users.component';
import { Home1Component } from './home1/home1.component';
import { User1Component } from './user1/user1.component';
import { ObservableobjectsComponent } from './observableobjects/observableobjects.component';
import { SubjectsComponent } from './subjects/subjects.component';
import { ListshowComponent } from './listshow/listshow.component';
import { BehaviorSubjectComponent } from './behavior-subject/behavior-subject.component';
import { ReplaySubjectComponent } from './replay-subject/replay-subject.component';
import { AsyncSubjectComponent } from './async-subject/async-subject.component';
import { OperatorsComponent } from './operators/operators.component';
import { DebounceUsageComponent } from './debounce-usage/debounce-usage.component';
import { FormComponentComponent } from './form-component/form-component.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AgGridComponent } from './ag-grid/ag-grid.component';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalPopUpComponent } from './modal-pop-up/modal-pop-up.component';
import { DropdownComponent } from './dropdown/dropdown.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { GetdataComponent } from './getdata/getdata.component';
import { TestTranslateComponent } from './test-translate/test-translate.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
export function HttpLoaderFactory(httpClient: HttpClient) {
  return new TranslateHttpLoader(httpClient, './assets/i18n/', '.json');
}
const ro: Routes =
  [
    { path: 'home', component: HomeComponent },
    { path: '', component: Home1Component },
    { path: 'aboutus', component: AboutusComponent },
    { path: 'user/:id', component: User1Component },
    { path: 'users', component: UsersComponent },
    { path: 'users/:id/:name', component: UsersComponent },
  ]

@NgModule
  (
    {
      declarations:
        [
          AppComponent,
          BackendComponent,
          AlertComponent,
          SucessComponent,
          InterpolationopsComponent,
          ArmstrongnumberComponent,
          NgdirectivescheckComponent,
          HeaderComponent,
          RecipesComponent,
          RecipeListComponent,
          RecipeDetailsComponent,
          RecipeItemComponent,
          ShoppingListComponent,
          ShoppingEditComponent,
          PipesDemoComponent,
          RemovenumsPipe,
          ChildComponent,
          ServerElementComponent,
          CockpitComponent,
          HomeComponent,
          AboutusComponent,
          NotfoundpageComponent,
          UsersComponent,
          Home1Component,
          User1Component,
          ObservableobjectsComponent,
          SubjectsComponent,
          ListshowComponent,
          BehaviorSubjectComponent,
          ReplaySubjectComponent,
          AsyncSubjectComponent,
          OperatorsComponent,
          DebounceUsageComponent,
          FormComponentComponent,
          AgGridComponent,
          AgGridComponent,
          ModalPopUpComponent,
          DropdownComponent,
          GetdataComponent,
          TestTranslateComponent,

        ],

      imports:
        [
          BrowserModule,
          HttpClientModule,
          ReactiveFormsModule
          , FormsModule, RouterModule.forRoot(ro),
          NgMultiSelectDropDownModule.forRoot(),
          BsDropdownModule.forRoot(),
          BrowserAnimationsModule,
          TranslateModule.forRoot({
            loader: {
              provide: TranslateLoader,
              useFactory: HttpLoaderFactory,
              deps: [HttpClient]
            }
          })

        ],
      providers: [TestingservicesService],
      bootstrap: [AppComponent]   //we have installed bootstrap so we have to say that it should be to serverComponent also
    }
  )
export class AppModule {

}
