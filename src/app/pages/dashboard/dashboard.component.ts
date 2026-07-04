import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth,onAuthStateChanged } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  userName='';
  constructor(private router:Router,private auth:Auth,private firestore: Firestore){}

 
expenseTracker()
{
this.router.navigate(['/manageexpenses']);
}

expenseSplit()
{
  alert("This feature is under development. Please check back later.");
// this.router.navigate(['/split']);
}


}
