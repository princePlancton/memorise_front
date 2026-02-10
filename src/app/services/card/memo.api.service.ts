import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Memo } from '../../models/memo.model';
import { catchError, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MemoApiService {

  private apiUrl = 'http://localhost:8080/api/memo';

  private http = inject(HttpClient);

  getMemos(): Observable<Memo[]> {
    return this.http.get<MemoDTO[]>(this.apiUrl).pipe(
      map(memos => memos.map(m => this.convertMemoDTOToMemo(m))),
      catchError(err => {
        console.error('Erreur lors du chargement des mémos', err);
        throw err;
      })
    );
  }

  createMemo(memoCreatRequest: MemoCreateRequest): Observable<Memo> {
    return this.http.post<MemoDTO>(this.apiUrl, memoCreatRequest).pipe(
      map(MemoDTO => this.convertMemoDTOToMemo(MemoDTO)),
      catchError(err => {
        console.error('Erreur lors de la création du mémo', err);
        throw err;
      })
    );
  }

  updateMemo(memoId : number, memoCreatRequest: MemoCreateRequest): Observable<Memo> {
    return this.http.put<MemoDTO>(`${this.apiUrl}/${memoId}`, memoCreatRequest).pipe(
      map(MemoDTO => this.convertMemoDTOToMemo(MemoDTO)),
      catchError(err => {
        console.error('Erreur lors de la mise à jour du mémo', err);
        throw err;
      })
    );
  }

    patchMemo(memoID: string, data: Partial<MemoCreateRequest>): Observable<Memo> {
    return this.http.patch<MemoDTO>(`${this.apiUrl}/${memoID}`, data).pipe(
      map(MemoDTO => this.convertMemoDTOToMemo(MemoDTO)),
      catchError(err => {
        console.error('Erreur lors de la mise à jour partielle du mémo', err);
        throw err;
      })
    );
    }

  deleteMemo(memoID: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${memoID}`).pipe(
      catchError(err => {
        console.error('Erreur lors de la suppression du mémo', err);
        throw err;
      })
    );
  }

  convertMemoDTOToMemo(MemoDTO: MemoDTO): Memo {
    const memo = new Memo();
    memo.id = MemoDTO.id.toString();
    memo.niveau = MemoDTO.niveau;
    memo.name = MemoDTO.categorie;
    memo.type = MemoDTO.categorie as any;
    memo.question = MemoDTO.question;
    memo.reponse = MemoDTO.reponse;
    memo.isVisible = MemoDTO.isvisible;
    return memo;
  }
}

export interface MemoDTO {
  id: number;
  niveau: number;
  categorie: string;
  question: string;
  reponse: string;
  isvisible: boolean;
}

export interface MemoCreateRequest {
  categorie: string;
  niveau: number;
  question: string;
  reponse: string;
}
