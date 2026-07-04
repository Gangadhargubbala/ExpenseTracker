import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddTransactionComponent } from '../add-transaction/add-transaction.component';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../service/transaction/transaction.service';


@Component({
  selector: 'app-transactions',
  imports: [CommonModule, FormsModule, AddTransactionComponent],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.css'
})
export class TransactionsComponent {
  constructor(private transactionService: TransactionService) { }
  transactions: any[] = [];
  showPopup = false;
  ngOnInit(): void {
    this.loadTransactions();
  }
  openPopup() {
    this.showPopup = true;
  }
  closePopup() {
    this.showPopup = false;
  }
  async saveTransaction(transaction: any) {

    try {

      console.log(transaction);

      await this.transactionService.saveTransaction(transaction);

      alert('Transaction saved successfully.');

      this.closePopup();
      this.loadTransactions();

    } catch (error) {

      console.error(error);

      alert('Failed to save transaction.');

    }

  }

  loadTransactions() {
    this.transactionService.getTransactions().subscribe({

      next: (data) => {
        this.transactions = data;
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  pageSize = 5;
  currentPage = 1;

  get totalPages(): number {
    return Math.ceil(this.transactions.length / this.pageSize);
  }

  get paginatedAccounts() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.transactions.slice(start, start + this.pageSize);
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

 async deleteTransaction(id: string) {

  const isConfirmed = confirm('Are you sure you want to delete this transaction?');

  if (!isConfirmed) {
    return;
  }

  try {

    await this.transactionService.deleteTransaction(id);

    alert('Transaction deleted successfully.');

  } catch (error) {

    console.error(error);

    alert('Failed to delete transaction.');

  }

}
}
