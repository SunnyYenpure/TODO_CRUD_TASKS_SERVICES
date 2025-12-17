import { Component, OnInit } from '@angular/core';
import { Todo1serviceService } from '../../services/todo1service.service';
import { Itodo1 } from '../../models/todos1';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo1-list',
  templateUrl: './todo1-list.component.html',
})
export class Todo1ListComponent implements OnInit {
  todoarr: Array<Itodo1> = [];

  constructor(
    private _todoservice1: Todo1serviceService,
    private _snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
    this._todoservice1.fetchtodo1().subscribe(res => {
      this.todoarr = res;
    });
  }

 onremovetodo1(id: string) {

  const confirmDelete = confirm(
    'Are you sure you want to delete this todo?'
  );

  if (confirmDelete) {
    this._todoservice1.removetodo(id);
    this._snackbar.opensnackbar('Todo Removed Successfully');
  }

}


  onedit(todo: Itodo1) {
    this._todoservice1.EDIT_ID = todo.todoid;
    this._todoservice1.edittodo$.next(todo);
  }
}
