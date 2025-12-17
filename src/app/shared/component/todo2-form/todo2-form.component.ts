import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Todo2serviceService } from '../../services/todo2service.service';
import { UuidService } from '../../services/uuid.service';
import { SnackbarService } from '../../services/snackbar.service';
import { Itodo2 } from '../../models/todos2';

@Component({
  selector: 'app-todo2-form',
  templateUrl: './todo2-form.component.html',
})
export class Todo2FormComponent implements OnInit {
  isInEditMode: boolean = false;

  @ViewChild('todoform') todoform!: NgForm;

  constructor(
    private _todoservice2: Todo2serviceService,
    private _uuidservice: UuidService,
    private _snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
    this._todoservice2.edittodo$.subscribe(res => {
      this.isInEditMode = true;
      this.todoform.form.patchValue(res);
    });
  }

  // ADD
  ontodoadd2() {
    if (this.todoform.valid) {
      let obj: Itodo2 = {
        ...this.todoform.value,
        todoid: this._uuidservice.uuid(),
      };

      this._todoservice2.crratetodo(obj);
      this._snackbar.opensnackbar('Todo Added Successfully');

      this.todoform.reset();
    }
  }

  // ✅ UPDATE
  onTodoUpdate() {
    let updatedObj: Itodo2 = {
      ...this.todoform.value,
      todoid: this._todoservice2.EDIT_ID,
    };

    this._todoservice2.updatetodo(updatedObj);
    this._snackbar.opensnackbar('Todo Updated Successfully');

    this.isInEditMode = false;
    this.todoform.reset();
  }
}
