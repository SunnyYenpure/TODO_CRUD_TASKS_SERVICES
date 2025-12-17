import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UuidService } from '../../services/uuid.service';
import { Todo1serviceService } from '../../services/todo1service.service';
import { Itodo1 } from '../../models/todos1';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo1-form',
  templateUrl: './todo1-form.component.html',
})
export class Todo1FormComponent implements OnInit {
  isInEditMode: boolean = false;

  @ViewChild('todoform') todoform!: NgForm;

  constructor(
    private _uuidservice: UuidService,
    private _todoservice1: Todo1serviceService,
    private _snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
    this._todoservice1.edittodo$.subscribe(res => {
      this.isInEditMode = true;
      this.todoform.form.patchValue(res);
    });
  }

  // ADD
  ontodoadd1() {
    if (this.todoform.valid) {
      let obj: Itodo1 = {
        ...this.todoform.value,
        todoid: this._uuidservice.uuid(),
      };

      this._todoservice1.createtodo(obj);
      this._snackbar.opensnackbar('Todo Added Successfully');

      this.todoform.reset();
    }
  }

  // ✅ UPDATE
  onTodoUpdate() {
    let updatedObj: Itodo1 = {
      ...this.todoform.value,
      todoid: this._todoservice1.EDIT_ID,
    };

    this._todoservice1.updatetodo(updatedObj);
    this._snackbar.opensnackbar('Todo Updated Successfully');

    this.isInEditMode = false;
    this.todoform.reset();
  }
}
