import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth, onAuthStateChanged } from '@angular/fire/auth';
import { Firestore, doc, getDoc, collectionData, deleteDoc, query, where  } from '@angular/fire/firestore';
import { Account } from '../../models/account';
import { FormsModule } from '@angular/forms';
import { collection, addDoc } from 'firebase/firestore';
import { HttpClient } from '@angular/common/http';
import { FirebaseExpenseService } from '../../service/firebase-expense/firebase-expense.service';
import { getAuth } from 'firebase/auth';

@Component({
  selector: 'app-add-account',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-account.component.html',
  styleUrl: './add-account.component.css'
})
export class AddAccountComponent {
  constructor(private firestore: Firestore, private auth: Auth,
    private http: HttpClient, private router: Router, private firebaseExpenseService: FirebaseExpenseService) { }
  accountName = '';
  bankName = '';
  accountType = '';
  submitted = false;
  amount: number = 0;
  utilizedCredit: number = 0;
  banks: any[] = [];
  accounts: any[] = [];

  ngOnInit() {
    this.loadAccounts();
    this.http.get<any>('bank.json').subscribe({
      next: (data) => {
        this.banks = data.Banks.sort((a: any, b: any) =>
          a.name.localeCompare(b.name));   // ✅ Correct        
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  async saveAccount() {
    this.submitted = true;
    const user = this.auth.currentUser;
    if (
      !this.accountName ||
      !this.bankName ||
      !this.accountType ||
      (this.accountType === 'Savings' && this.amount <= 0) ||
      (this.accountType === 'Credit Card' && this.amount <= 0)
    ) {
      return;
    }
    if (!user) {
      alert('User not logged in');
      return;
    }
    try {
      const accountRef = collection(this.firestore, 'account');
      await addDoc(accountRef, {
        userId: user.uid,
        accountName: this.accountName,
        bankName: this.bankName,
        accountType: this.accountType,
        balance: this.accountType === 'Savings' ? this.amount : this.amount - this.utilizedCredit,
        creditLimit: this.accountType === 'Credit Card' ? this.amount : 0,
        utilizedCredit: this.accountType === 'Credit Card' ? this.utilizedCredit : 0,
        createdAt: new Date()
      });
      alert('Account added successfully.');
      this.resetForm();
      this.loadAccounts();
      this.submitted = false;
    } catch (error) {
      console.error(error);
      alert('Failed to add account.');
    }
  }

  loadAccounts() {
    const user = getAuth().currentUser;

  if (!user) {
    return;
  }
    const accountref = collection(this.firestore, 'account');

    const q = query(accountref, where('userId', '==', user.uid));
    collectionData(q, { idField: 'id' }).subscribe((data: any[]) => {
      this.accounts = data.sort((a, b) => b.createdAt.toDate() - a.createdAt.toDate());
    });
  }

  updateAccount() {

  }
  resetForm() {
    this.accountName = '';
    this.bankName = '';
    this.accountType = '';
    this.amount = 0;
  }

  onAccountTypeChange() {
    this.amount = 0;

  }

  pageSize = 5;
  currentPage = 1;

  get totalPages(): number {
    return Math.ceil(this.accounts.length / this.pageSize);
  }

  get paginatedAccounts() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.accounts.slice(start, start + this.pageSize);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  addTransaction() {
    this.router.navigate(['transaction']);
  }


  async deleteAccount(id: string) {

    const confirmDelete = confirm("Are you sure you want to delete this account?");

    if (!confirmDelete) {
      return;
    }

    try {

      const accountRef = doc(this.firestore, 'account', id);

      await deleteDoc(accountRef);

      alert("Account deleted successfully.");

      // Optional, because collectionData updates automatically
      this.loadAccounts();

    } catch (error) {

      console.error(error);

      alert("Unable to delete account.");

    }

  }
}
