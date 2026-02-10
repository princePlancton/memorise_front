import { MemoService } from './../../services/memo/memo.service';
import { Component, computed, inject, model, OnInit, Signal, signal } from '@angular/core';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { PlayingCardComponent } from '../../components/playing-card/playing-card.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButton } from "@angular/material/button";
import { DashboardComponent } from '../../components/dashboard/dashboard.component';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Memo } from '../../models/memo.model';

@Component({
  selector: 'app-monster-list',
  imports: [PlayingCardComponent, DashboardComponent, SearchBarComponent, CommonModule, MatButton],
  templateUrl: './memo-list.component.html',
  styleUrl: './memo-list.component.scss'
})
export class MonsterListComponent implements OnInit {

  memoService = inject(MemoService);
  breakpointObserver = inject(BreakpointObserver)
  router = inject(Router);

  memos: Signal<Memo[]> = this.memoService.memos;

  isModeGraphique = signal<boolean>(false);
  selectedMonsterIndex = signal(1);

  activeTab: string = 'informatique';
  isMobile: boolean = false;
  count: number = 0;
  selectedMonster = computed(() => this.memos()[this.selectedMonsterIndex()])
  search = model('');
  filteredMonsters = computed(() => {
    return this.memos().filter(memo => memo.categorie.includes(this.search()) && memo.niveau > 0).sort((a, b) => a.niveau - b.niveau)
  });

  filteredMonstersToDefine = computed(() => {
    return this.memos().filter(memo => memo.niveau === undefined || memo.niveau === null || memo.niveau === 0)
  });

  filteredMonstersEsp = computed(() => {
    return this.memos().filter(memo => memo.name.includes(this.search()) && memo.isVisible).filter(memo => memo.niveau > 0 && memo.niveau !== undefined && memo.niveau !== null).sort((a, b) => a.niveau - b.niveau)
  });

  filteredMonstersAng = computed(() => {
    return this.memos().filter(memo => memo.name.includes(this.search()) && memo.isVisible).filter(memo => memo.niveau > 0 && memo.niveau !== undefined && memo.niveau !== null).sort((a, b) => a.niveau - b.niveau)
  });

  filteredMonstersGen = computed(() => {
    return this.memos().filter(memo => memo.name.includes(this.search()) && memo.isVisible).filter(memo => memo.niveau > 0 && memo.niveau !== undefined && memo.niveau !== null).sort((a, b) => a.niveau - b.niveau)
  });

  ngOnInit(): void {
    this.memoService.loadCard();
    this.breakpointObserver
      .observe([Breakpoints.Handset, Breakpoints.Small])
      .subscribe(result => {
        this.isMobile = result.matches;
      });
  }

  changeMode() {
    this.isModeGraphique.set(!this.isModeGraphique());
  }

  addMonster() {
    this.router.navigate(['memoForm']);
  }

  updateList() {
    this.filteredMonsters = computed(() => {
      return this.memos().filter(monster => monster.name.includes(this.search())).sort((a, b) => b.niveau - a.niveau)
    });
  }

    deleteCardById(id:number) {
    this.memoService.delete(id);
  }
}
