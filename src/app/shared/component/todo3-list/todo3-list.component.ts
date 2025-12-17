import { Component, OnInit } from '@angular/core';
import { Todo3serviceService } from '../../services/todo3service.service';
import { Itodo3 } from '../../models/todos3';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo3-list',
  templateUrl: './todo3-list.component.html',
  styleUrls: ['./todo3-list.component.scss']
})
export class Todo3ListComponent implements OnInit {
todoarr:Array<Itodo3>=[]
  constructor(private _todoservice3:Todo3serviceService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this._todoservice3.fetchalltodods().subscribe(res=>{
      console.log(res);
      this.todoarr=res
      
    })
  }
ontodoremove(id:string){
  console.log(id);
  this._todoservice3.ontodoremove(id)
  this._snackbar.opensnackbar('Todo Remove Succesfully..!!!')
  
}


onedittodo(todo:Itodo3){
console.log(todo);
this._todoservice3.edittodo$.next(todo)

}
  
}
