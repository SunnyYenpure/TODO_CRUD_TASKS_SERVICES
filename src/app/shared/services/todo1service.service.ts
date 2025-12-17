import { Injectable } from '@angular/core';
import { Itodo1 } from '../models/todos1';
import { of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Todo1serviceService {
edittodo$:Subject<Itodo1>=new Subject

todoarr:Array<Itodo1>=[
  {
    todoitem:'I-Phone',
    todoid:'123',
  },
   {
    todoitem:'Samsung',
    todoid:'124',
  },
   {
    todoitem:'Oppo',
    todoid:'125',
  },
    {
    todoitem:'Realme',
    todoid:'126',
  },
]

fetchtodo1(){
  return of(this.todoarr)
}

//addtodo 
createtodo(todo1:Itodo1){
  this.todoarr.unshift(todo1)
}

//remove functinality 
removetodo(id:string){
  let getindex=this.todoarr.findIndex(t=>t.todoid===id)
  this.todoarr.splice(getindex,1)
  console.log(this.todoarr);
  
}

// edit functionality
onedit(todo:Itodo1){
  console.log(todo);
  
}


  constructor() { }
}
