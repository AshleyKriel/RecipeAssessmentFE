import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../enviroments/environment';
import { RecipeIngredients} from '../Models/recipe-ingredients'
import { PeopleAndRecipies } from '../Models/people-and-recipies';
import { Recipies } from '../Models/recipies';

@Injectable({
  providedIn: 'root',
})
export class RecipiesService {

    private readonly http = inject(HttpClient);
    private readonly api  = environment.apiUrl;

    getAllRecipes() {
    return this.http.get<Recipies[]>(
      `${this.api}/Recipe/GetAllRecipes`
    );
   }

  getOptimalRecipies(ingredients:RecipeIngredients[]) {
    return this.http.post<PeopleAndRecipies>(
      `${this.api}/Recipe/GetOptimalRecipies`,ingredients
    );
   }

}
