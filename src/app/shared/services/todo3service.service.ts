import { Injectable } from '@angular/core';
import { of, Subject } from 'rxjs';
import { Itodo3 } from '../models/todos3';

@Injectable({
  providedIn: 'root'
})
export class Todo3serviceService {
edittodo$:Subject<Itodo3>=new Subject()


todoarr:Array<Itodo3>=[
  {
    todoitem:"Apple",
    todoid:"123"
  },
   {
    todoitem:"Banana",
    todoid:"124"
  },
   {
    todoitem:"grapes",
    todoid:"125"
  },
   {
    todoitem:"pineapple",
    todoid:"126"
  },
]

fetchalltodods(){
  return of(this.todoarr)
}


// createfunctionality

createtodo(todo:Itodo3){
  this.todoarr.unshift(todo)
}

// removefunctionali

ontodoremove(id:string){
let getindex=this.todoarr.findIndex(t=>t.todoid===id)
this.todoarr.splice(getindex,1)
console.log(this.todoarr);

}
  constructor() { }
}
