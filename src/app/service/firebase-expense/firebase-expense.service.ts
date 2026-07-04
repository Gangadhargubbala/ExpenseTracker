import { Injectable,inject } from '@angular/core';
import { Firestore,collection,addDoc,collectionData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FirebaseExpenseService {
firestore=inject(Firestore);
   addExpense(expense: any) {
    const expenseRef = collection(this.firestore, 'expenses');
    return addDoc(expenseRef, expense);
  }
   getExpenses(): Observable<any[]> {
    const expenseRef = collection(this.firestore, 'expenses');
    return collectionData(expenseRef, { idField: 'id' }) as Observable<any[]>;
  }

}
