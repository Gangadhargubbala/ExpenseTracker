import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, query, where, updateDoc, getDoc } from '@angular/fire/firestore';
import { Auth, authState } from '@angular/fire/auth';
import { switchMap } from 'rxjs/operators';
import { of, Observable } from 'rxjs';
import { doc, deleteDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  constructor() { }
  private firestore = inject(Firestore);
  private auth = inject(Auth);

  async saveTransaction(transaction: any) {
debugger;
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error('User not logged in');
    }

    const transactionRef = collection(this.firestore, 'transactions');

    await addDoc(transactionRef, {

      userId: user.uid,

      accountId: transaction.account.id,

      accountName: transaction.account.accountName,

      bankName: transaction.account.bankName,

      accountType: transaction.account.accountType,

      type: transaction.type,

      category: transaction.category,

      amount: Number(transaction.amount),

      description: transaction.description,

      date: transaction.date,

      createdAt: new Date()

    });
    await this.updateAccountBalance(transaction);
  }

  getTransactions(): Observable<any[]> {
    return authState(this.auth).pipe(

      switchMap(user => {

        if (!user) {
          console.log('User not logged in');
          return of([]);
        }

        const transRef = collection(this.firestore, 'transactions');

        const q = query(
          transRef,
          where('userId', '==', user.uid)
        );

        return collectionData(q, {
          idField: 'id'
        }) as Observable<any[]>;

      })

    );
  }

  async deleteTransaction(id: string) {

    const transactionDoc = doc(this.firestore, `transactions/${id}`);

    await deleteDoc(transactionDoc);

  }

  async updateAccountBalance(transaction: any) {
    const accountDocRef = doc(
      this.firestore,
      'account',
      transaction.account.id
    );

    const accountSnap = await getDoc(accountDocRef);

    if (!accountSnap.exists()) {
      throw new Error('Account not found');
    }

    const account = accountSnap.data();

    // Savings Account
    if (account['accountType'] === 'Savings') {

      let balance = Number(account['balance']);

      if (transaction.type === 'Income') {
        balance += Number(transaction.amount);
      }
      else if (transaction.type === 'Expense') {
        balance -= Number(transaction.amount);
      }

      await updateDoc(accountDocRef, {
        balance: balance
      });
    }

    // Credit Card
   else if (account['accountType'] === 'Credit Card') {

  let utilizedCredit = Number(account['utilizedCredit']);
  let balance = Number(account['balance']); // Available Credit

  if (transaction.type === 'Expense') {

    utilizedCredit += Number(transaction.amount);
    balance -= Number(transaction.amount);

  }
  else if (transaction.type === 'Income') {

    utilizedCredit -= Number(transaction.amount);
    balance += Number(transaction.amount);

    if (utilizedCredit < 0) {
      utilizedCredit = 0;
    }

    if (balance > Number(account['creditLimit'])) {
      balance = Number(account['creditLimit']);
    }
  }

  await updateDoc(accountDocRef, {
    utilizedCredit: utilizedCredit,
    balance: balance
  });
}

  }
}
