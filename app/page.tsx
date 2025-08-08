'use client'
import {useState} from 'react'
import { deduction_portioning, due_balances, reducing_balance_partial,total_outstanding_balance } from './actions/product';
import InputComponent from './components/inputComponenet';

export default function Home() {
  const amount = 10000;
// const totalPeriod = 12;       // 12-month loan
// const monthsToSimulate = 6;   // but we want interest in first 6 months

// const partilInterest = reducing_balance_partial(amount, totalPeriod, monthsToSimulate);
// const [value, setValue] = useState(partilInterest);
const [repaymnent, setRepayment] = useState(total_outstanding_balance());
const [payement, setPayment] = useState(deduction_portioning(amount));
const [duebalances, setDueBalances] = useState(due_balances());
console.log(repaymnent);
console.log(payement);
console.log(duebalances);

  return (
    <main className='max-w-6xl mx-auto'>
      <h2 className='text-center text-3xl font-bold capitalize'>input section</h2>
    <InputComponent />
    
    <p>{repaymnent.principal_amaount_due}</p>
    <p>{repaymnent.interest_due}</p>
    <p>{repaymnent.processing_fee_due}</p>
    <p>{repaymnent.insurance_fee_due}</p>
    <p>{repaymnent.total_repayment}</p>
    {/* <LoanResult /> */}
    </main>
  )
}
