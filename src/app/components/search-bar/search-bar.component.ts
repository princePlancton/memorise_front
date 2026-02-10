import { AsyncPipe } from '@angular/common';
import { Component, EventEmitter, input, Input, model, output, Output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Observable, Subscriber } from 'rxjs';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss'
})
export class SearchBarComponent {

  helloworld$: Observable<string> | null = null;
  search = model<string>("initial");
  searchButtonClicked = output<number>();
  textformcontrol : FormControl<string | null>  = new FormControl('');
  text$ = this.textformcontrol.valueChanges;

  constructor(){
  }
}
