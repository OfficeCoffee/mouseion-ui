import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {ViewWordsTable} from './components/view-words-table/view-words-table';

@Component({
  imports: [MatButton, ViewWordsTable],
  selector: 'app-view-words-page',
  styleUrl: './view-words-page.scss',
  templateUrl: './view-words-page.html',
})
export class ViewWordsPage {
  searchTitle: string = "Results";
  viewTitle: string = "View All Words";
  routeTitle: boolean = false;
}
