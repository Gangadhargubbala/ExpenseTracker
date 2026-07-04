import { Injectable, inject } from '@angular/core';
import { Firestore,  collection,  collectionData, query,  where } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
private firestore = inject(Firestore);
  private auth = inject(Auth);
  constructor() { }

  getAccounts() {

  const user = this.auth.currentUser;

  if (!user) {
    return of([]);
  }

  const accountRef = collection(this.firestore, 'account');

  const q = query(
    accountRef,
    where('userId', '==', user.uid)
  );

  return collectionData(q, { idField: 'id' });

}
}
