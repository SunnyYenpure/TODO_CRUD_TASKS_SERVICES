import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Todo4serviceService } from '../../services/todo4service.service';
import { UuidService } from '../../services/uuid.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo4-form',
  templateUrl: './todo4-form.component.html',
  styleUrls: ['./todo4-form.component.scss']
})
export class Todo4FormComponent implements OnInit {
isEditMode = false;
editTodoId!: string;


@ViewChild('todoform') todoform!:NgForm
  constructor(private _todoserive:Todo4serviceService,
    private _uuidservice:UuidService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this._todoserive.edittodo$.subscribe(res=>{
      console.log(res);
      this.todoform.form.patchValue(res)
      
    })
  }

  ontodoadd3(){
if(this.todoform.valid){
  let obj={...this.todoform.value,todoid:this._uuidservice.uuid()}
  this._todoserive.createtodo(obj)
  this._snackbar.opensnackbar('Todo Added SuccesFully..!!')
  this.todoform.reset()
}
  }

  // update
  ontodoupdate() {
  if (this.todoform.valid) {

    const updatedTodo = {
      todoid: this.editTodoId,   // OLD ID
      ...this.todoform.value    // NEW VALUE
    };

    this._todoserive.updatetodo(updatedTodo);
    this._snackbar.opensnackbar('Todo Updated Successfully');

    this.todoform.reset();
    this.isEditMode = false;
  }
}


}
