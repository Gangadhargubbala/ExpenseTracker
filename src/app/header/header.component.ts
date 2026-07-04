import { Component } from '@angular/core';
import { CommonModule,Location } from '@angular/common';
import { Auth,onAuthStateChanged } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';
import{NavigationEnd, Router} from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
userName='';
showBackButton = false;
  constructor(private auth:Auth,private firestore: Firestore,private router: Router,
    private location: Location) {}
  async ngOnInit() {

  onAuthStateChanged(this.auth, async (user) => {

    if (user) {

      const userRef = doc(this.firestore,'users',user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        this.userName = userSnap.data()['fullName'];
      }
    } 

  });

  this.router.events.pipe(filter(event=> event instanceof NavigationEnd))
  .subscribe((event: any) => {
    const hideroutes=['/login','/dashboard'];
this.showBackButton=!hideroutes.includes(this.router.url);
});
  }

logout(){
this.auth.signOut();
this.router.navigate(['/login']);
}

goBack() {
  this.location.back();
}
}
