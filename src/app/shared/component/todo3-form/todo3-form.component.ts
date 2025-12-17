import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Todo3serviceService } from '../../services/todo3service.service';
import { UuidService } from '../../services/uuid.service';
import { SnackbarService } from '../../services/snackbar.service';
import { Itodo3 } from '../../models/todos3';

@Component({
  selector: 'app-todo3-form',
  templateUrl: './todo3-form.component.html',
})
export class Todo3FormComponent implements OnInit {
  isInEditMode: boolean = false;

  @ViewChild('todoform') todoform!: NgForm;

  constructor(
    private _todoservice3: Todo3serviceService,
    private _uuidservice: UuidService,
    private _snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
    this._todoservice3.edittodo$.subscribe(res => {
      this.isInEditMode = true;
      this.todoform.form.patchValue(res);
    });
  }

  // ADD
  ontodoadd3() {
    if (this.todoform.valid) {
      let obj: Itodo3 = {
        ...this.todoform.value,
        todoid: this._uuidservice.uuid(),
      };

      this._todoservice3.createtodo(obj);
      this._snackbar.opensnackbar('Todo Added Successfully');

      this.todoform.reset();
    }
  }

  // ✅ UPDATE
  onTodoUpdate() {
    let updatedObj: Itodo3 = {
      ...this.todoform.value,
      todoid: this._todoservice3.EDIT_ID,
    };

    this._todoservice3.updatetodo(updatedObj);
    this._snackbar.opensnackbar('Todo Updated Successfully');

    this.isInEditMode = false;
    this.todoform.reset();
  }
}
