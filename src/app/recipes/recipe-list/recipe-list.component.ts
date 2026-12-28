import { Component } from '@angular/core';

interface Recipe
{
  name:string;
  description:string;
  imgpath:string;

}
@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css'
})
export class RecipeListComponent 
{
  recipeslist:Recipe[]=[{name:"sample1",description:"sample 1 description",imgpath:"https://www.mexicanplease.com/wp-content/uploads/2022/01/grocery-list-37-easy-mexcian-recipes.jpg"}]

  

}
