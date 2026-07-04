import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Chart } from 'chart.js/auto';
import { TransactionService } from '../../service/transaction/transaction.service';

@Component({
  selector: 'app-manage-expenses',
  imports: [],
  templateUrl: './manage-expenses.component.html',
  styleUrl: './manage-expenses.component.css'
})
export class ManageExpensesComponent implements OnInit {
  constructor(private router: Router, private transactionService: TransactionService) { }

  selectedDate: Date = new Date();
  totalExpense = 0;
  transactionCount = 0;
  currentMonth: string = '';
  categoryTotals: any = {};
  chart: any;

  ngOnInit() {

    this.updateCurrentMonth();
    this.loadExpenseChart();

  }
  loadExpenseChart() {

    this.transactionService.getTransactions()
      .subscribe((transactions: any[]) => {

        this.categoryTotals = {};
        this.totalExpense = 0;
        this.transactionCount = 0;
        transactions.forEach(t => {

          const transactionDate = new Date(t.date);

          if (
            transactionDate.getMonth() !== this.selectedDate.getMonth() ||
            transactionDate.getFullYear() !== this.selectedDate.getFullYear()
          ) {
            return;
          }

          this.transactionCount++;
          this.totalExpense += Number(t.amount);

          if (!this.categoryTotals[t.category]) {
            this.categoryTotals[t.category] = 0;
          }

          this.categoryTotals[t.category] += Number(t.amount);

        });

        this.createChart();

      });

  }

  createChart() {

    if (this.chart) {
      this.chart.destroy();
    }

    const labels = Object.keys(this.categoryTotals);

    const values = Object.values(this.categoryTotals);

    this.chart = new Chart('expenseChart', {

      type: 'pie',

      data: {

        labels: labels,

        datasets: [{

          data: values,

          backgroundColor: [
            '#3B82F6',
            '#EC4899',
            '#F59E0B',
            '#8B5CF6',
            '#14B8A6',
            '#22C55E',
            '#EF4444',
            '#F97316'
          ],

          borderColor: '#ffffff',

          borderWidth: 1

        }]

      },

      options: {

        responsive: true,

        plugins: {

          legend: {
            position: 'right',
            labels: {
              color: 'white'
            }
          }

        }

      }

    });

  }
  addTransaction() {
    this.router.navigate(['/transaction']);
  }


  addAccount() {
    this.router.navigate(['/addaccount']);
  }
  updateCurrentMonth() {
    this.currentMonth = this.selectedDate.toLocaleString('default', {
      month: 'long',
      year: 'numeric'
    });
  }

  previousMonth() {
    this.selectedDate = new Date(
      this.selectedDate.getFullYear(),
      this.selectedDate.getMonth() - 1,
      1
    );

    this.updateCurrentMonth();

    this.loadExpenseChart();
  }

 nextMonth() {

  const today = new Date();

  const nextDate = new Date(
    this.selectedDate.getFullYear(),
    this.selectedDate.getMonth() + 1,
    1
  );

  // Don't allow navigation beyond the current month
  if (
    nextDate.getFullYear() > today.getFullYear() ||
    (nextDate.getFullYear() === today.getFullYear() &&
     nextDate.getMonth() > today.getMonth())
  ) {
    return;
  }

  this.selectedDate = nextDate;

  this.updateCurrentMonth();

  this.loadExpenseChart();
}


}
