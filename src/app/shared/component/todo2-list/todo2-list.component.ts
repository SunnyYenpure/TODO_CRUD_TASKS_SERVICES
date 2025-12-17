import { Component, OnInit } from '@angular/core';
import { Todo2serviceService } from '../../services/todo2service.service';
import { Itodo2 } from '../../models/todos2';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo2-list',
  templateUrl: './todo2-list.component.html',
})
export class Todo2ListComponent implements OnInit {
  todoarr: Array<Itodo2> = [];

  constructor(
    private _todoservice2: Todo2serviceService,
    private _snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
    this._todoservice2.fetchalltodos().subscribe(res => {
      this.todoarr = res;
    });
  }

onremove(id: string) {

  const confirmDelete = confirm(
    'Are you sure you want to delete this todo?'
  );

  if (confirmDelete) {
    this._todoservice2.removetodo(id);
    this._snackbar.opensnackbar('Todo Removed Successfully');
  }

}

  onedit(todo: Itodo2) {
    this._todoservice2.EDIT_ID = todo.todoid;
    this._todoservice2.edittodo$.next(todo);
  }
}
