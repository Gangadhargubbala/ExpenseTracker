import { Injectable,inject } from '@angular/core';
import{Auth,signInWithEmailAndPassword,createUserWithEmailAndPassword} from '@angular/fire/auth';
import {Firestore,doc,setDoc} from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class AuthserviceService {
auth=inject(Auth);
firestore = inject(Firestore);


async register(
    fullName: string,
    email: string,
    password: string,
    phoneNumber: string
  ) {

    const result = await createUserWithEmailAndPassword(
      this.auth,
      email,
      password
    );

    await setDoc(
      doc(this.firestore, 'users', result.user.uid),
      {
        fullName: fullName,
        email: email,
        createdAt: new Date(),
        phoneNo: phoneNumber
      }
    );

    return result;
  }

login(email:string, password:string)
{
  return signInWithEmailAndPassword(this.auth,
    email,
    password
  );
}
}
