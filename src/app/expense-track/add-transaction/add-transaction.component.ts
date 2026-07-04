import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../service/account/account.service';

@Component({
  selector: 'app-add-transaction',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-transaction.component.html',
  styleUrl: './add-transaction.component.css'
})
export class AddTransactionComponent {
  constructor(private accountService: AccountService) { }
today: string = '';
  transaction = {
    date: '',
    account: null,
    type: '',
    category: '',
    amount: null,
    description: ''
  };
  accounts: any[] = [];
  expenseCategories = [
    'Food',
    'Shopping',
    'Fuel',
    'Medical',
    'Travel',
    'Bills',
    'Entertainment',
    'Education',
    'Others'
  ];

  incomeCategories = [
    'Salary',
    'Bonus',
    'Interest',
    'Refund',
    'Gift',
    'Others'
  ];
  ngOnInit() {

  this.today = new Date().toISOString().split('T')[0];

    this.accountService.getAccounts().subscribe((data: any) => {

      this.accounts = data;

      console.log(this.accounts);

    });

  }
  @Output()
  close = new EventEmitter<void>();
  @Output()
  save = new EventEmitter<any>();

  saveTransaction() {

    if (!this.transaction.date) {
      alert('Please select Date');
      return;
    }

    if (!this.transaction.account) {
      alert('Please select Account');
      return;
    }

    if (!this.transaction.type) {
      alert('Please select Transaction Type');
      return;
    }

    if (!this.transaction.category) {
      alert('Please select Category');
      return;
    }

    if (!this.transaction.amount || this.transaction.amount <= 0) {
      alert('Please enter a valid Amount');
      return;
    }

    if (!this.transaction.description.trim()) {
      alert('Please enter Description');
      return;
    }
console.log("Transaction Object");
console.log(this.transaction);

console.log("Selected Account");
console.log(this.transaction.account);

console.log("Type");
console.log(typeof this.transaction.account);
    this.save.emit(this.transaction);

  }
}
