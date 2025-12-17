import { Component, OnInit, ViewChild } from '@angular/core';
import { Todo2serviceService } from '../../services/todo2service.service';
import { NgForm } from '@angular/forms';
import { UuidService } from '../../services/uuid.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo2-form',
  templateUrl: './todo2-form.component.html',
  styleUrls: ['./todo2-form.component.scss']
})
export class Todo2FormComponent implements OnInit {
// @ViewChild(todoform) todoform!:NgForm
@ViewChild('todoform') todoform!: NgForm;

  constructor(private _todoservice2:Todo2serviceService,
    private _uuidservice:UuidService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this._todoservice2.edittodo$.subscribe(res=>{
      console.log(res);
      this.todoform.form.patchValue(res)
      
    })
  }
ontodoadd2(){
if(this.todoform.valid){
  let obj={...this.todoform.value,todoid:this._uuidservice.uuid()}
  this._todoservice2.crratetodo(obj)
  this._snackbar.opensnackbar('Todo Added Succesfullyy..!!')
  this.todoform.reset()
  console.log(obj);
  
}
}
}
