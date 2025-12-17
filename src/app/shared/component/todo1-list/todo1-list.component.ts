import { Component, OnInit } from '@angular/core';
import { Todo1serviceService } from '../../services/todo1service.service';
import { Itodo1 } from '../../models/todos1';

@Component({
  selector: 'app-todo1-list',
  templateUrl: './todo1-list.component.html',
  styleUrls: ['./todo1-list.component.scss'],
})
export class Todo1ListComponent implements OnInit {
  todoarr: Array<Itodo1> = [];
  constructor(private _todoservice1: Todo1serviceService) {}

  ngOnInit(): void {
    this._todoservice1.fetchtodo1().subscribe((res) => {
      console.log(res);
      this.todoarr = res;
    });
  }
  onremovetodo1(id:string){
          this._todoservice1.removetodo(id)

console.log(id);

  }

  onedit(todo:Itodo1){
this._todoservice1.edittodo$.next(todo)
  }
}
