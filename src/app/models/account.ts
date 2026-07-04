export interface Account {
  id?: string;
  userId: string;
  accountName: string;
  accountType: string;
  bankName: string;
  balance: number;
  creditLimit: number;
  createdAt: Date;
}