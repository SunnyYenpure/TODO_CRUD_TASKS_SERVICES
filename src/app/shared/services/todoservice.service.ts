import { Injectable } from '@angular/core';
import { Itodo } from '../models/todos';
import { of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoserviceService {

edittodo$:Subject<Itodo>=new Subject()

EDIT_ID!:string 

  TodoArr:Array<Itodo> = [
    {
      todoitem: 'Javascript',
      todoId: '123',
    },
    {
      todoitem: 'HTML',
      todoId: '124',
    },
    {
      todoitem: 'Angular',
      todoId: '125',
    },
    {
      todoitem: 'Node.js',
      todoId: '126',
    },
  ];

  constructor() {}


  // fetchallltodos
  fetchalltodos(){
    return of(this.TodoArr)
  }

  // add todo method 
  createtodo(todo:Itodo){
this.TodoArr.unshift(todo)
  }

  // removefunctionality

removetodo(id:string){
  let getindex=this.TodoArr.findIndex(t=>t.todoId===id)
  this.TodoArr.splice(getindex,1)
  console.log(this.TodoArr);
  
}

// edit functionality
onedit(todo:Itodo){
console.log(todo);
this.EDIT_ID= todo.todoId
  this.edittodo$.next(todo);

}
// 
UpdateTodo(todo:Itodo){

  let getindex= this.TodoArr.findIndex(t=> t.todoId===todo.todoId)
  this.TodoArr[getindex]=todo
  
  
}

}

