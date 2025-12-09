export interface Expense {
  id: string;
  date: string;
  description: string;
  amount: number;
  currency: 'USD' | 'ARS';
  category: string;
}

export interface Exchange {
  id: string;
  date: string;
  fromAmount: number;
  toAmount: number;
  rate: number;
  notes?: string;
}

export interface Income {
  id: string;
  date: string;
  description: string;
  amount: number;
  currency: 'USD' | 'ARS';
  source: string;
  notes?: string;
}

export interface Summary {
  totalUSD: number;
  totalARS: number;
  totalUSDSpent: number;
  totalARSSpent: number;
  exchangeCount: number;
  totalIncomeUSD?: number;
}
