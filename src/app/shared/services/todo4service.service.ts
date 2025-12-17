import { Injectable } from '@angular/core';
import { of, Subject } from 'rxjs';
import { Itodo4 } from '../models/todos4';

@Injectable({
  providedIn: 'root'
})
export class Todo4serviceService {

  edittodo$:Subject<Itodo4>=new Subject()

todoarr:Array<Itodo4>=[
  {
    todoitem:'Creata',
    todoid:'123'
  },
   {
    todoitem:'Innova',
    todoid:'124'
  },
   {
    todoitem:'BMW',
    todoid:'125'
  },
   {
    todoitem:'AUDI',
    todoid:'126'
  },
]
  todos$: any;


fetchalltodos(){
  return of(this.todoarr)
}

// cretae functionality
createtodo(todo:Itodo4){
this.todoarr.unshift(todo)
}

// remove functionality

removetodo(id:string){
  let getindex=this.todoarr.findIndex(t=>t.todoid===id)
  this.todoarr.splice(getindex,1)

}


// edit todo functionality
onedittodo(todo:Itodo4){
console.log(todo);

}

// update

// update todo
updatetodo(updatedTodo: Itodo4) {
  const index = this.todoarr.findIndex(
    t => t.todoid === updatedTodo.todoid
  );

  if (index !== -1) {
    this.todoarr[index] = updatedTodo;
    this.todos$.next(this.todoarr); // list refresh
  }
}


  constructor() { }
}
