import { Injectable } from '@angular/core';
import { of, Subject } from 'rxjs';
import { Itodo3 } from '../models/todos3';

@Injectable({
  providedIn: 'root',
})
export class Todo3serviceService {
  removetodo(id: string) {
    throw new Error('Method not implemented.');
  }
  edittodo$: Subject<Itodo3> = new Subject<Itodo3>();
  EDIT_ID!: string;

  todoarr: Array<Itodo3> = [
    { todoitem: 'Apple', todoid: '123' },
    { todoitem: 'Banana', todoid: '124' },
    { todoitem: 'Grapes', todoid: '125' },
    { todoitem: 'Pineapple', todoid: '126' },
  ];

  fetchalltodods() {
    return of(this.todoarr);
  }

  // ADD
  createtodo(todo: Itodo3) {
    this.todoarr.unshift(todo);
  }

  // REMOVE
  ontodoremove(id: string) {
    let index = this.todoarr.findIndex(t => t.todoid === id);
    if (index > -1) {
      this.todoarr.splice(index, 1);
    }
  }

  // ✅ UPDATE
  updatetodo(updatedTodo: Itodo3) {
    let index = this.todoarr.findIndex(
      t => t.todoid === updatedTodo.todoid
    );

    if (index > -1) {
      this.todoarr[index] = updatedTodo;
    }
  }
}
