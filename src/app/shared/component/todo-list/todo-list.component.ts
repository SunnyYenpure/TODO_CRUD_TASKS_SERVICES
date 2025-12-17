import { Component, OnInit } from '@angular/core';
import { TodoserviceService } from '../../services/todoservice.service';
import { Itodo } from '../../models/todos';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss'],
})
export class TodoListComponent implements OnInit {
  todosarr: Array<Itodo> = [];
  // NOTODOS: TemplateRef<NgIfContext<boolean>>|null;
  constructor(
    private _todoservice: TodoserviceService,
    private _snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
    this._todoservice.fetchalltodos().subscribe((res) => {
      console.log(res);
      this.todosarr = res;
    });
  }

  onremovetodo(id: string) {

  const confirmDelete = confirm(
    'Are you sure you want to delete this todo?'
  );

  if (confirmDelete) {
    console.log(id);
    this._todoservice.removetodo(id);
    this._snackbar.opensnackbar('Todo removed successfully..!!!');
  }

}


  onedit(todo: Itodo) {
    console.log(todo);
    this._todoservice.EDIT_ID = todo.todoId;
    this._todoservice.edittodo$.next(todo);
  }
}
