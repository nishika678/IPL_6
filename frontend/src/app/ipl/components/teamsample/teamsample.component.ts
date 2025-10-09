import { Component } from "@angular/core";

@Component({
    selector:'app-team',
    templateUrl:'./teamsample.component.html',
    standalone : true,
    styleUrls:['./teamsample.component.scss']
})
export class TeamSampleComponent  {
    team={
teamId:1,
teamName:'',
location:'',
ownerName:'',
establishmentYear:1
    };
}
