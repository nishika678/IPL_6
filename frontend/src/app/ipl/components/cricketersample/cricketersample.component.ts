import { Component } from "@angular/core";
import { Cricketer } from "../../types/Cricketer";



@Component({
    selector:'app-cricket',
    templateUrl:'./cricketersample.component.html',
    standalone : true,
    styleUrls:['./cricketersample.component.html']
})
export class CricketerSampleComponent {
    

  cricketer = new Cricketer(1,1,"Virat",32,"Indian",14,"Batsman",580,50);


  }

