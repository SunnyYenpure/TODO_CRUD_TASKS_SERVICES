import { Component, OnInit } from '@angular/core';
import { Todo4serviceService } from '../../services/todo4service.service';
import { Itodo4 } from '../../models/todos4';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo4-list',
  templateUrl: './todo4-list.component.html',
  styleUrls: ['./todo4-list.component.scss']
})
export class Todo4ListComponent implements OnInit {

  isEditMode: boolean = false;
editTodoId!: string;

todoarr:Array<Itodo4>=[]
  constructor(private _todoservice:Todo4serviceService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
     this._todoservice.fetchalltodos().subscribe(res=>{
      console.log(res);
      this.todoarr=res
      
     })
      // this.todoarr=res
      
   
  }

  todoremove(id:string){
    console.log(id);
    this._todoservice.removetodo(id)
    this._snackbar.opensnackbar('Todo Removed SuccesFully..!!!')
    
  }

  // edit

  onedit(todo:Itodo4){
this._todoservice.edittodo$.next(todo)
  }

}
