import { Injectable } from '@angular/core';
import { of, Subject } from 'rxjs';
import { Itodo2 } from '../models/todos2';

@Injectable({
  providedIn: 'root',
})
export class Todo2serviceService {
  edittodo$: Subject<Itodo2> = new Subject<Itodo2>();
  EDIT_ID!: string;

  todoarr: Array<Itodo2> = [
    { todoitem: 'R-15', todoid: '123' },
    { todoitem: 'Bullet', todoid: '124' },
    { todoitem: 'KTM', todoid: '125' },
    { todoitem: 'Pulser', todoid: '126' },
  ];

  fetchalltodos() {
    return of(this.todoarr);
  }

  // ADD
  crratetodo(todo: Itodo2) {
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
  updatetodo(updatedTodo: Itodo2) {
    let index = this.todoarr.findIndex(
      t => t.todoid === updatedTodo.todoid
    );

    if (index > -1) {
      this.todoarr[index] = updatedTodo;
    }
  }
}
