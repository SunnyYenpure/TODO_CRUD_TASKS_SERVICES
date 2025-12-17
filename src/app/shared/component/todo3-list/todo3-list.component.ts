import { Component, OnInit } from '@angular/core';
import { Todo3serviceService } from '../../services/todo3service.service';
import { Itodo3 } from '../../models/todos3';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo3-list',
  templateUrl: './todo3-list.component.html',
})
export class Todo3ListComponent implements OnInit {
  todoarr: Array<Itodo3> = [];

  constructor(
    private _todoservice3: Todo3serviceService,
    private _snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
    this._todoservice3.fetchalltodods().subscribe(res => {
      this.todoarr = res;
    });
  }

 ontodoremove(id: string) {

  const confirmDelete = confirm(
    'Are you sure you want to delete this todo?'
  );

  if (confirmDelete) {
    this._todoservice3.ontodoremove(id);
    this._snackbar.opensnackbar('Todo Removed Successfully');
  }

}

  onedittodo(todo: Itodo3) {
    this._todoservice3.EDIT_ID = todo.todoid;
    this._todoservice3.edittodo$.next(todo);
  }
}
