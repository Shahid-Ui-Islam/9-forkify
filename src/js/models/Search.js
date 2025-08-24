import axios from 'axios';
import { key } from '../config';
export default class Search{
    constructor(query){
        this.query=query;
    };
    async getResults() {
    try {
        const res = await axios(`https://api.spoonacular.com/recipes/complexSearch?query=${this.query}&apiKey=${key}`);
        //console.log(res);
        this.result = res.data.results;
        //console.log('h');
         //const res1 = await axios(`https://api.spoonacular.com/recipes/${this.result[0].id}/information?apiKey=${key}`);
        // console.log(res1)     
    }
    catch (error) {
        alert(error);
    }


};

}
