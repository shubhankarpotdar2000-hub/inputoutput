import { Component } from '@angular/core';
import { ICar, IMovie, IStudent } from './shares/models/posts';
import { carsData, moviesData, studentsData } from './shares/models/models';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
 
  msgForcar: string = ` work hard`

  onMsgChange(){
    this.msgForcar = `I'm proud of you `
  }

  postObj ={
    title: `Angular 14 and 18`,
    content: `angular is component based architecture`,
    userId: 5,
    id: 5
  }
carsArr:Array<ICar> = carsData;
studentsArr : Array<IStudent> = studentsData
moviesArr:Array<IMovie> = moviesData
}


