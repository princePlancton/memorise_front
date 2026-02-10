import { MemoApiService } from './memo.api.service';
import { MemoCard, Utils } from './../../utils/memo.utils';
import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, doc, collectionData, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { map, Observable } from 'rxjs'; // Si vous utilisez des Observables pour la réponse
import { Memo } from '../../models/memo.model';

@Injectable({
  providedIn: 'root'
})
export class CardService {

  cardsCollection;

  constructor(
    private firestore: Firestore) {
    this.cardsCollection = collection(this.firestore, 'cards');
  }

  addCard(memo: Memo): Promise<any> {

    return addDoc(this.cardsCollection, Utils.mapMemoToMemoCard(memo))
      .then(docRef => {
        return docRef.id;
      })
      .catch(error => {
        console.error("Erreur lors de l'ajout du document: ", error);
        throw error;
      });
  }

  deleteCard(cardId: string): Promise<void> {
    const cardDocRef = doc(this.firestore, `cards/${cardId}`);
    return deleteDoc(cardDocRef)
      .then(() => {
        console.log('Document supprimé avec succès :', cardId);
      })
      .catch(error => {
        console.error('Erreur lors de la suppression du document :', error);
        throw error;
      });
  }

  updateCard(cardId: string, data: Partial<MemoCard>, memo: Memo): Promise<void> {
    const cardDocRef = doc(this.firestore, `cards/${cardId}`);
    return updateDoc(cardDocRef, data)
      .then(() => {
        console.log('Document mis à jour avec succès :', cardId);

      })
      .catch(error => {
        console.error('Erreur lors de la mise à jour du document :', error);
        throw error;
      });
  }

  getCards(): Observable<Memo[]> {
    return collectionData(this.cardsCollection, { idField: 'id' }).pipe(map(cards => (cards as MemoCard[]).map(card => {
      const memo = Utils.mapMemoCardToMemo(card as MemoCard);
      memo.id = (card as any).id;
      return memo;
    })));
  }
}
