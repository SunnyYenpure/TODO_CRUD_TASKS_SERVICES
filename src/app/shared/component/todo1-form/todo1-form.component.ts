import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UuidService } from '../../services/uuid.service';
import { Todo1serviceService } from '../../services/todo1service.service';
import { Itodo1 } from '../../models/todos1';

@Component({
  selector: 'app-todo1-form',
  templateUrl: './todo1-form.component.html',
  styleUrls: ['./todo1-form.component.scss']
})
export class Todo1FormComponent implements OnInit {

  @ViewChild('todoform') todoform!:NgForm
  constructor(private _uuidservice:UuidService,
    private _todoservice1:Todo1serviceService
  ) { }

  ngOnInit(): void {
    this._todoservice1.edittodo$.subscribe(res=>{
      console.log(res);
      this.todoform.form.patchValue(res)
      
    })
  }


ontodoadd1(){
  if(this.todoform.valid){
let obj1:Itodo1={...this.todoform.value,todoid:this._uuidservice.uuid()}
this.todoform.reset()
this._todoservice1.createtodo(obj1)
console.log(obj1);

  }
}
}
