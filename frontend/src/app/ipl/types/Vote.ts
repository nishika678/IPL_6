
export class Vote {
voteId:number;
email:string;
category:string;
cricketerId:number;
teamId:number;

constructor(
    voteId: number,
    email: string,
    category: string,
    cricketerId: number,
    teamId: number
) {
    this.voteId = voteId;
    this.email = email;
    this.category = category;
    this.cricketerId = cricketerId;
    this.teamId = teamId;
}
displayInfo():void{
    console.log(`${this.voteId}`);
    console.log(`${this.email}`);
}
}