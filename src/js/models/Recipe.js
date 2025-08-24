import axios from 'axios';
import { key } from '../config';
export default class Recipe{
    constructor(id){
        this.id=id;
    }
    async getRecipe(){
        try{
            const res = await axios(`https://api.spoonacular.com/recipes/${this.id}/information?apiKey=${key}`);
            console.log(res);
            this.title=res.data.title;
            this.author='abc';
            this.img=res.data.image;
            this.url=res.data.sourceUrl;
            this.ingredients=res.data.extendedIngredients;
        }
        catch(error){
            console.log(error);
            alert('something went wrong');
        }};
        calTime(){
            const numIng=this.ingredients.length;
            const periods=Math.ceil(numIng/3);
            this.time=periods*15;
        };
        calServings(){
            this.servings=4;
        };
        // parseIngredients(){
        //      this.newIngredients=this.ingredients.map(el=>{
        //         //uniform units
        //         // let ingredient=el.tolowerCase();
        //         // unitslong.forEach((unit,i)=> {
        //         //     ingredient=ingredient.replace(unit,unitshort[i])
                    
        //         // });
        //         // parse ingredients into count, unit and ingredient
        //         let objIng={
        //             count:'2',
        //             unit:el.measures.us.unitShort,
        //             ingredient:el.originalName
        //         }
        //         return objIng
        //     });
        // };
        updateServings(type){
            //servings
            const newServings=type==='dec'?this.servings-1:this.servings+1;

            //inredients
            this.ingredients.forEach(ing => {
                ing.amount=ing.amount*(newServings/this.servings);

                
            });

            this.servings=newServings;
        }
    };

