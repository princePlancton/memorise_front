import { ChartType, ChartConfiguration, ChartOptions } from 'chart.js';
import { Chart, registerables } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { Component, inject, Signal, signal } from '@angular/core';
import { MonsterService } from '../../services/memo/monster.service';
import { Memo } from '../../models/memo.model';
import { DecimalPipe } from '@angular/common';
import { MemoService } from '../../services/memo/memo.service';

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  constructor() {
    Chart.register(...registerables); 
  }

  memoService = inject(MemoService);

  // todo: récupération des données depuis le back à faire
  memos: Signal<Memo[]> = this.memoService.memos;
  cartes: number = this.memos().length;
  TotalPoints: number = this.memos().reduce((somme, memo) => {return somme + memo.niveau}, 0);
  pointParCarteMoyenne: number = this.memos().length > 0 ? this.memos().reduce((somme, memo) => {return somme + memo.niveau}, 0)/this.memos().length : 0;
  carte0: number = this.memos().filter(memo => memo.niveau == 0).length;
  carteArevoir: number = this.memos().filter(memo => memo.niveau > 0 && memo.niveau < 6).length;
  carteOK: number = this.memos().filter(memo => memo.niveau >= 6).length;
  carteGood: number = this.memos().filter(memo => memo.niveau >= 10).length;
  carteVeryGood: number = this.memos().filter(memo => memo.niveau >= 15).length;


  public lineChartType: ChartType = 'line';
  public lineChartLabels: number[] = [0, 7, 9,13, 30, 40];
  public lineChartData: ChartConfiguration['data'] = {
    labels: this.lineChartLabels,
    datasets: [
      {
        data: [0, 16,42, 139, 200, 267], // ⬅️ Les points de la courbe
        label: 'Nombre de cartes ok',
        fill: true, // ⬅️ Remplit la zone sous la courbe (si vous voulez)
        tension: 0.3, // ⬅️ Permet d'adoucir la courbe (spline)
        borderColor: 'rgba(77,83,96,1)',
        backgroundColor: 'rgba(148,159,177,0.2)'
      }
    ]
  };
  public lineChartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { title: { display: true, text: 'Nombre de jour (début 21/11/2025)' } },
      y: { title: { display: true, text: 'Points' } }
    },
    plugins: {
      legend: { display: true, position: 'top' }
    }
  };
}
