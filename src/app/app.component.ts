import { Component, OnInit } from '@angular/core';

import { DATA } from './customers';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

  title = 'kb3408-app1';
  public data: any[];

  constructor(){}

  ngOnInit(): void {
    this.data = DATA;
  }

  onColumnSelectionChange(event){
    console.log("onColumnSelectionChange!");
  }
}
