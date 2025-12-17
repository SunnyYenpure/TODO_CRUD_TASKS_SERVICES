import { Injectable } from '@angular/core';
import { Itodo1 } from '../models/todos1';
import { of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Todo1serviceService {
  edittodo$: Subject<Itodo1> = new Subject<Itodo1>();
  EDIT_ID!: string;

  todoarr: Array<Itodo1> = [
    { todoitem: 'I-Phone', todoid: '123' },
    { todoitem: 'Samsung', todoid: '124' },
    { todoitem: 'Oppo', todoid: '125' },
    { todoitem: 'Realme', todoid: '126' },
  ];

  fetchtodo1() {
    return of(this.todoarr);
  }

  // ADD
  createtodo(todo: Itodo1) {
    this.todoarr.unshift(todo);
  }

  // REMOVE
  removetodo(id: string) {
    let index = this.todoarr.findIndex(t => t.todoid === id);
    if (index > -1) {
      this.todoarr.splice(index, 1);
    }
  }

  // ✅ UPDATE
  updatetodo(updatedTodo: Itodo1) {
    let index = this.todoarr.findIndex(
      t => t.todoid === updatedTodo.todoid
    );

    if (index > -1) {
      this.todoarr[index] = updatedTodo;
    }
  }
}
