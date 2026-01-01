import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-car',
  templateUrl: './car.component.html',
  styleUrls: ['./car.component.scss']
})
export class CarComponent implements OnInit,OnChanges {

 @Input() getMsgfromparent !:string
  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    
  }
  ngOnInit(): void {
    console.log(this.getMsgfromparent)
  }

}
