import { Injectable } from '@angular/core';
import { of, Subject } from 'rxjs';
import { Itodo2 } from '../models/todos2';

@Injectable({
  providedIn: 'root'
})
export class Todo2serviceService {
edittodo$:Subject<Itodo2>=new Subject
  todoarr:Array<Itodo2>=[
    {
      todoitem:"R-15",
      todoid:"123",
    },
     {
      todoitem:"Bullet",
      todoid:"124",
    },
     {
      todoitem:"KTM",
      todoid:"125",
    },
     {
      todoitem:"Pulser",
      todoid:"126",
    },
  ]

  fetchalltodos(){
    return of(this.todoarr)
  }

  //addtodo functionaity :-
crratetodo(todo:Itodo2){
this.todoarr.unshift(todo)
}

//remove functionality

removetodo(id:string){
let getindex=this.todoarr.findIndex(t=>t.todoid===id)
this.todoarr.splice(getindex,1)
console.log(this.todoarr);

}

// edit functioanlity

edittodo(todo:Itodo2){
console.log(todo);

}

  constructor() { }
}
