import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Todo3serviceService } from '../../services/todo3service.service';
import { UuidService } from '../../services/uuid.service';
import { Itodo2 } from '../../models/todos2';
import { Itodo3 } from '../../models/todos3';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo3-form',
  templateUrl: './todo3-form.component.html',
  styleUrls: ['./todo3-form.component.scss']
})
export class Todo3FormComponent implements OnInit {
@ViewChild('todoform') todoform!:NgForm
  constructor(private _todoservice3:Todo3serviceService,
    private _uuidservice:UuidService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this._todoservice3.edittodo$.subscribe(res=>{
      console.log(res);
      this.todoform.form.patchValue(res)
      
    })
  }


  ontodoadd3(){
if(this.todoform.valid){
  let obj:Itodo3={...this.todoform.value,todoid:this._uuidservice.uuid()}
  this._todoservice3.createtodo(obj)
  this._snackbar.opensnackbar('Todo Added Succesfully..!!!')
   this.todoform.reset();
  console.log(obj);
  
}
  }
}
