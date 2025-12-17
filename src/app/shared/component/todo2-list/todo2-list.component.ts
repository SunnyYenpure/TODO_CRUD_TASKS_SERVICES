import { Component, OnInit } from '@angular/core';
import { Todo2serviceService } from '../../services/todo2service.service';
import { Itodo2 } from '../../models/todos2';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo2-list',
  templateUrl: './todo2-list.component.html',
  styleUrls: ['./todo2-list.component.scss']
})
export class Todo2ListComponent implements OnInit {
todoarr:Array<Itodo2>=[]
  constructor(private _todoservice2:Todo2serviceService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this._todoservice2.fetchalltodos().subscribe(res=>{
      console.log(res);
      this.todoarr=res
      
    })
  }
  onremove(id:string){
    console.log(id);
    this._todoservice2.removetodo(id)
    this._snackbar.opensnackbar('Todo Removed Succesfullyy..!!')
    
  }

  onedit(todo:Itodo2){
    console.log(todo);
    this._todoservice2.edittodo$.next(todo)
    
  }

}
