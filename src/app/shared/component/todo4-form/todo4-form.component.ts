import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Todo4serviceService } from '../../services/todo4service.service';
import { UuidService } from '../../services/uuid.service';
import { SnackbarService } from '../../services/snackbar.service';
import { Itodo4 } from '../../models/todos4';

@Component({
  selector: 'app-todo4-form',
  templateUrl: './todo4-form.component.html',
})
export class Todo4FormComponent implements OnInit {

  isEditMode = false;

  @ViewChild('todoform') todoform!: NgForm;

  constructor(
    private _todoservice: Todo4serviceService,
    private _uuidservice: UuidService,
    private _snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
    this._todoservice.edittodo$.subscribe(res => {
      this.isEditMode = true;
      this.todoform.form.patchValue(res);
    });
  }

  // ADD
  ontodoadd3() {
    if (this.todoform.valid) {
      const obj: Itodo4 = {
        ...this.todoform.value,
        todoid: this._uuidservice.uuid(),
      };

      this._todoservice.createtodo(obj);
      this._snackbar.opensnackbar('Todo Added Successfully');

      this.todoform.reset();
    }
  }

  // ✅ UPDATE
  ontodoupdate() {
    const updatedTodo: Itodo4 = {
      ...this.todoform.value,
      todoid: this._todoservice.EDIT_ID,
    };

    this._todoservice.updatetodo(updatedTodo);
    this._snackbar.opensnackbar('Todo Updated Successfully');

    this.isEditMode = false;
    this.todoform.reset();
  }
}
