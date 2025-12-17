import { Injectable } from '@angular/core';
import { of, Subject } from 'rxjs';
import { Itodo4 } from '../models/todos4';

@Injectable({
  providedIn: 'root'
})
export class Todo4serviceService {

  edittodo$: Subject<Itodo4> = new Subject<Itodo4>();
  EDIT_ID!: string;

  todoarr: Array<Itodo4> = [
    { todoitem: 'Creta', todoid: '123' },
    { todoitem: 'Innova', todoid: '124' },
    { todoitem: 'BMW', todoid: '125' },
    { todoitem: 'Audi', todoid: '126' },
  ];

  fetchalltodos() {
    return of(this.todoarr);
  }

  // ADD
  createtodo(todo: Itodo4) {
    this.todoarr.unshift(todo);
  }

  // REMOVE
  removetodo(id: string) {
    const index = this.todoarr.findIndex(t => t.todoid === id);
    if (index > -1) {
      this.todoarr.splice(index, 1);
    }
  }

  // ✅ UPDATE
  updatetodo(updatedTodo: Itodo4) {
    const index = this.todoarr.findIndex(
      t => t.todoid === updatedTodo.todoid
    );

    if (index > -1) {
      this.todoarr[index] = updatedTodo;
    }
  }
}
