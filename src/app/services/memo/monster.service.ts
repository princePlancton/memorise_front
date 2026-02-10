import { MemoApiService } from '../card/memo.api.service';
import { CardService } from '../card/card.service';
import { inject, Injectable, OnDestroy, OnInit, Signal, signal } from '@angular/core';
import { Memo } from '../../models/memo.model';
import { Subscription } from 'rxjs';
import { Utils } from '../../utils/memo.utils';

@Injectable({
  providedIn: 'root'
})
export class MonsterService implements OnDestroy {

  cardService = inject(CardService);
  CardV2Service = inject(MemoApiService);

  memos = signal<Memo[]>([]);
  cardObs = new Subscription();

  loadCard() {
    this.cardObs = this.cardService.getCards().subscribe(memoCards => {
      this.memos.set(memoCards);
    });
  }

  get(id: string): Memo | undefined {
    const monster = this.memos().find(monster => monster.id == id)
    return monster ? monster.copy() : undefined;
  }

  add(memo: Memo): Memo {
    this.cardService.addCard(memo)
      .then(id => {
        this.loadCard();
      })
    return memo;
  }

  delete(id: string) {
    this.cardService.deleteCard(id).then(id => this.loadCard());
    this.loadCard();
  }

  update(memo: Memo): Memo {
    const memoCopy = memo.copy();
    this.cardService.updateCard(memo.id, {
      niveau: memo.niveau, 
      name: memo.name, 
      type: Utils.mapTypeMemoToMemoCard(memo.type),
      question: memo.question,
      reponse: memo.reponse
    }, memo)
    return memoCopy;
  }

  updateMemo(memo: Memo): Memo {
    const memoCopy = memo.copy();
    this.cardService.updateCard(memo.id, {niveau: memo.niveau, majDate: Date.now()}, memo)
    return memoCopy;
  }

  ngOnDestroy(): void {
    this.cardObs.unsubscribe();
  }
}
