 //9c8b06d329136da358c2d00e76946b0111ce2c48
import Search from "./models/Search";
import * as searchView from './views/searchView'
import * as recipeView from './views/recipeView';
import { elements,renderLoader,clearLoader } from "./views/base";
import Recipe from "./models/Recipe";
import List from "./models/List";
import * as listView from './views/listView';
import Likes from "./models/Likes";
import * as likesView from './views/likesView'
//**golobal state of the app
// search object
// current resipe object
// shopping list object
//  liked recipes*/
const state={};
const controlSearch=async()=>{
    //get query from view
    const query=searchView.getInput();
    // console.log(query);
    if(query){
        
        // new search object and add to state
        state.search=new Search(query);
        //prepare ui for results
        searchView.clearInput();
        searchView.clearResults();
        renderLoader(elements.searchRes)
        //search for recipes
        try{
        await state.search.getResults();
        //render on ui
        clearLoader();
        // console.log(state.search.result);
        searchView.renderResults(state.search.result);}
        catch(error){
            alert('something went wrong');
            clearLoader();
        }
    }
}
elements.searchForm.addEventListener('submit',e=>{
    e.preventDefault();
    controlSearch();

});
const search=new Search('pizza');
console.log(search);
search.getResults();
elements.searchResPages.addEventListener('click',e=>{
    const btn=e.target.closest('.btn-inline');
    if(btn){
        const goToPage=parseInt(btn.dataset.goto,10);
        searchView.clearResults();
        searchView.renderResults(state.search.result,goToPage);

    }
});


//recipe controller
const controlRecipe=async()=>{
    const id=window.location.hash.replace('#','');
    if(id){
        //clear previous recipe
        recipeView.clearRecipe();
        renderLoader(elements.recipe);
        //prepare ui for changes
        // create new recipe object
        //highlight selected search item
        if(state.search){searchView.highlightSelected(id);};
        state.recipe=new Recipe(id);
        //get recipe data 
        try{
        await state.recipe.getRecipe();
        // cal time and servings
        state.recipe.calTime();
        state.recipe.calServings();
        //render recipe
        //  console.log(state.recipe);
        recipeView.renderRecipe(state.recipe,state.likes.isLiked(id));
        clearLoader();
    }
        catch(error){
            alert('error processing recipe')
        }
    }

};
//testing


//window.addEventListener('hashchange',controlRecipe);
['hashchange','load'].forEach(event=>window.addEventListener(event,controlRecipe));
//handling recipe buttons clicks
// list
const controlList=()=>{
    //create a new list if there is none yet
    if(!state.list)state.list=new List();
    //add each to list
    state.recipe.ingredients.forEach(el=>{
       const item= state.list.additem(el.amount, el.measures.us.unitShort,el.originalName);
       listView.renderItem(item);
    })
}
// handle delete and update item list
elements.shopping.addEventListener('click',e=>{
    const id=e.target.closest('.shopping__item').dataset.item;
    //handle delete event
    if(e.target.matches('.shopping__delete,.shopping__delete *')){
        state.list.deleteItem(id);
        //delete from ui
        listView.deleteItem(id);
    }else if(e.target.matches('.shopping__count--value')){
        const val=parseFloat(e.target.value);
        state.list.updateCount(id,val);

    }

});
//like controller
const controlLike=()=>{
    if(!state.likes)state.likes=new Likes();
    const currentID=state.recipe.id
    //user has not yet liked 
    if(!state.likes.isLiked(currentID)){
        //add like to state
        const newlike=state.likes.addLike(currentID,state.recipe.title,'abc',state.recipe.img)
        //toggle the button
        likesView.toggleLikeBtn(true);
        // add like to ui list
        likesView.renderLike(newlike)

        //user has liked 
    }
    else{
        //remove like 
        state.likes.deleteLike(currentID);
        //toggle the button
        likesView.toggleLikeBtn(false)
        // remove from ui
        likesView.deleteLike(currentID);
    }
    likesView.toggleLikeMenu(state.likes.getNumlikes());
};
//restore like recipes on page loads
window.addEventListener('load',()=>{
    state.likes = new Likes();
    state.likes.readStorage();
    //toggle the like button
    likesView.toggleLikeMenu(state.likes.getNumlikes());
    //render recipes in menu
    state.likes.likes.forEach(el=>likesView.renderLike(el))
})

elements.recipe.addEventListener('click',e=>{
    if(e.target.matches('.btn-decrease,.btn-decrease *')){
        //decrease is clicked
        if(state.recipe.servings>1){
        state.recipe.updateServings('dec');
        recipeView.updateServingsIngredients(state.recipe);
        }
    };
    if (e.target.matches('.btn-increase,.btn-increase *')) {
        //increase is clicked
        state.recipe.updateServings('inc');
        recipeView.updateServingsIngredients(state.recipe);
    }
    else if (e.target.matches('.recipe__btn--add,.recipe__btn--add *')){
        controlList();
    }
    else if(e.target.matches('.recipe__love,.recipe__love *')){
        controlLike();
    }
  
});


