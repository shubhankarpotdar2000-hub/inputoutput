import { Component, Input, OnInit } from '@angular/core';
import { IStudent } from '../shares/models/posts';

@Component({
  selector: 'app-student-card',
  templateUrl: './student-card.component.html',
  styleUrls: ['./student-card.component.scss']
})
export class StudentCardComponent implements OnInit {
@Input() student !: IStudent
  constructor() { }

  ngOnInit(): void {
  }

}
