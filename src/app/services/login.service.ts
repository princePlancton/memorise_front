import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, user } from '@angular/fire/auth';

export interface Credentials {
  username: string,
  password: string
}

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private http = inject(HttpClient);

  user : Observable<any>;

  constructor(private auth: Auth) {
    this.user = user(this.auth);
   }

  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

    register(email: string, password: string) {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

    logout() {
    return signOut(this.auth);
  }
}
