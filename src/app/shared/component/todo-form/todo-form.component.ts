import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UuidService } from '../../services/uuid.service';
import { TodoserviceService } from '../../services/todoservice.service';
import { Itodo } from '../../models/todos';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss'],
})
export class TodoFormComponent implements OnInit {
  isInEditMode: boolean = false;
  @ViewChild('todoform') todoform!: NgForm;
  constructor(
    private _uuidservice: UuidService,
    private _todoservice: TodoserviceService,
    private _snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
    this.patchData();
  }

  patchData(): void {
    this._todoservice.edittodo$.subscribe((res) => {
      console.log(res);

      if (res) {
        this.isInEditMode = true;
        this.todoform.form.patchValue(res);
      }
    });
  }

  ontodoadd() {
    if (this.todoform.valid) {
      let obj: Itodo = {
        ...this.todoform.value,
        todoId: this._uuidservice.uuid(),
      };
      this.todoform.reset();
      this._todoservice.createtodo(obj);
      this._snackbar.opensnackbar('Todo Added succesfully..!!');
      console.log(obj);
    }
  }

  onTodoUpdate() {
    let Updated_Obj: Itodo = {
      ...this.todoform.value,
      todoId: this._todoservice.EDIT_ID,
    };
    console.log(Updated_Obj);
    this._todoservice.UpdateTodo(Updated_Obj);
    this._snackbar.opensnackbar('Todos Updated Succesfully..!!')

    this.isInEditMode = false;
    this.todoform.reset();
  }
}
