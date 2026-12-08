import { Component, OnInit,signal,inject } from '@angular/core';
import { RecipiesService } from '../../Services/recipies';
import { Recipies } from '../../Models/recipies';
import { ToastService } from '../../Services/toast-service';
import { CommonModule, KeyValuePipe } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RecipeIngredients } from '../../Models/recipe-ingredients';
import { PeopleAndRecipies } from '../../Models/people-and-recipies';

@Component({
  selector: 'app-recipe',
  imports: [KeyValuePipe,FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './recipe.html',
  styleUrl: './recipe.css',
})
export class Recipe implements OnInit{
  result = signal<Recipies[]|null>(null);
  resultPeople = signal<PeopleAndRecipies|null>(null);

  private recipeService = inject(RecipiesService);
  private toastService = inject(ToastService);
  private fb = inject(FormBuilder);

  loading = signal(true);

  groupedRecipeArr: Recipies[][] =[];

  ingredientsForm = this.fb.group({
    cucumber: [null as number | null, Validators.required],
    olives: [null as number | null, Validators.required],
    lettuce: [null as number | null, Validators.required],
    meat: [null as number | null, Validators.required],
    tomato: [null as number | null, Validators.required],
    cheese: [null as number | null, Validators.required],
    dough: [null as number | null, Validators.required],

    
  })


  ngOnInit(): void {
   this.loading.set(true);
    this.recipeService.getAllRecipes().subscribe({
      next: (r)=>{
        this.result.set(r);
        this.groupedRecipeArr = this.GroupRecipes(this.result()!,3)
        console.log(this.groupedRecipeArr);
        this.loading.set(false);
      },

      error: () => {
        this.loading.set(true);
        this.toastService.error('Could not get recipes!!')
      }
        
    });
  }

  GroupRecipes(arr: Recipies[], size:number):Recipies[][]{
     const returnresult: Recipies[][]=[];
    for(let i=0; i<arr.length;i+=size){
      returnresult.push(arr.slice(i,i+size));
      
    }
     return returnresult;
  }

  CalculateOptimal(){
    const ingQty : RecipeIngredients[] =[];
     const val = this.ingredientsForm.getRawValue();

     ingQty.push({ingredientName:'Cucumber', ingredientQTY:val.cucumber == null ? 0: val.cucumber});
     ingQty.push({ingredientName:'Olives', ingredientQTY:val.olives== null ? 0: val.olives});
     ingQty.push({ingredientName:'Lettuce', ingredientQTY:val.lettuce== null ? 0: val.lettuce});
     ingQty.push({ingredientName:'Meat', ingredientQTY:val.meat== null ? 0: val.meat});
     ingQty.push({ingredientName:'Tomato', ingredientQTY:val.tomato== null ? 0: val.tomato});
     ingQty.push({ingredientName:'Cheese', ingredientQTY:val.cheese== null ? 0: val.cheese});
     ingQty.push({ingredientName:'Dough', ingredientQTY:val.dough== null ? 0: val.dough});

      this.recipeService.getOptimalRecipies(ingQty).subscribe({
      next: (r)=>{
        this.resultPeople.set(r);
       // this.groupedRecipeArr = this.GroupRecipes(this.result()!,3)
        console.log(r);
      },
      error: () => this.toastService.error('Could not get recipes!!')
    });


  }

}
