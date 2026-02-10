import { Router } from '@angular/router';
import { Memo } from '../../models/memo.model';
import { Component, computed, inject, input, OnChanges, OnInit, output, SimpleChanges } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MemoTypeProperties } from '../../utils/memo.utils';
import { MemoService } from '../../services/memo/memo.service';
import { CustomPipePipe } from '../../pipe/custom-pipe.pipe';

@Component({
  selector: 'app-playing-card',
  imports: [MatIconModule, CustomPipePipe],
  standalone: true,
  templateUrl: './playing-card.component.html',
  styleUrl: './playing-card.component.scss',
})
export class PlayingCardComponent implements OnInit{

  update = output<void>();
  deleteCardById = output<number>();
  memo = input.required<Memo>();

  router = inject(Router);
  memoService = inject(MemoService);
  breakpointObserver = inject(BreakpointObserver);

  isMobile: boolean = false;
  memoTypeColor = computed(() => MemoTypeProperties[this.memo().type].color);
  modeRecto = true;

  flipCard() {
    this.modeRecto = !this.modeRecto;
  }

  vote(note: number){
    this.memo().updateNiveau(note);
    this.memoService.patch(this.memo(), {niveau: this.memo().niveau });
  }

  openCard(){
    this.router.navigate(['memoForm', this.memo().id]);
  }

  deleteCard() {
    this.deleteCardById.emit(+this.memo().id);
  }

  ngOnInit(): void {
      this.breakpointObserver
      .observe([Breakpoints.Handset, Breakpoints.Small])
      .subscribe(result => {
        this.isMobile = result.matches;
      });
  }
}
