import { inject, Injectable, OnDestroy, Signal, signal } from '@angular/core';
import { Memo } from '../../models/memo.model';
import { Subject, takeUntil } from 'rxjs';
import { MemoApiService, MemoCreateRequest } from '../card/memo.api.service';

@Injectable({
  providedIn: 'root'
})
export class MemoService implements OnDestroy {

  private cardV2Service = inject(MemoApiService);
  private destroy$ = new Subject<void>();
  private _memos = signal<Memo[]>([]); 
  public readonly memos = this._memos.asReadonly();

  loadCard() {
    this.cardV2Service.getMemos().pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (memoCards) => { this._memos.set(memoCards); },
      error: (err) => console.error('Erreur de chargement', err)
    });
  }

  add(memo: Memo): void {
    const memoRequest = this.convertMemoToMemoCreateRequest(memo);
    this.cardV2Service.createMemo(memoRequest)
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (newMemo) => {
        this._memos.update(currentMemos => [newMemo, ...currentMemos]);
      },
      error: (err) => console.error('Erreur :', err)
    });
  }

  update(memo: Memo): void {
    this.cardV2Service.updateMemo(+memo.id, this.convertMemoToMemoCreateRequest(memo))
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (updatedMemo) => {
        this._memos.update(currentMemos => currentMemos.map(elt => elt.id === updatedMemo.id ? updatedMemo : elt));
      },
      error: (err) => console.error('Erreur :', err)
    });
  }

  patch(memo: Memo, data: Partial<Memo>): void {
    const updatedMemo = { ...memo, ...data };
    this.cardV2Service.patchMemo(memo.id, this.convertMemoToMemoCreateRequest(memo))
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: () => {
        this._memos.update(currentMemos => currentMemos.filter(elt => elt.id !== memo.id));
      },
      error: (err) => console.error('Erreur :', err)
    });
  }

  delete(id: number): void {
    this.cardV2Service.deleteMemo(id)
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: () => {
        this._memos.update(currentMemos => currentMemos.filter(memo => Number(memo.id) !== id));
      }
    });
  }

  //a supprimer plus tard
  convertMemoToMemoCreateRequest(memo: Memo): MemoCreateRequest {
    return {
      categorie: memo.type,
      niveau: memo.niveau,
      question: memo.question,
      reponse: memo.reponse,
    };
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
