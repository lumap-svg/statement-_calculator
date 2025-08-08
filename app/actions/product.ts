function reducing_balance_partial(amount: number, totalPeriod: number, monthsToSimulate: number) {
  const rate = 0.1;
  let interest = 0;
  const principal_payment: number = Math.ceil(amount / totalPeriod);

  for (let i = 1; i <= monthsToSimulate && amount > 0; i++) {
    interest += amount * rate;
    amount -= principal_payment;
  }

  return interest;
}
function total_outstanding_balance(){
    const principal_amaount_due = 10000; 
    const processing_fee_due = Math.max(600, principal_amaount_due * 0.03); 
    const total_installment_period = 144;
    const insurance_fee_due = Math.ceil(total_installment_period/ 12)*principal_amaount_due *0.03;
    // Return the total outstanding balance
    const interest_due = reducing_balance_partial(principal_amaount_due, total_installment_period, total_installment_period);
    const total_repayment = principal_amaount_due + interest_due + processing_fee_due + insurance_fee_due;
    console.log(`Total outstanding balance: ${total_repayment}`);
    return {principal_amaount_due, interest_due, processing_fee_due, insurance_fee_due, total_repayment};

}
function deduction_portioning(amount: number){
    const fixed_payment = 1450;
    const principal_payment: number = Math.ceil(amount / 12);
    const processing_fee_paid = (Math.max(600, principal_payment * 0.03)/12);
    const insurance_fee_paid = amount * 0.03 / 12;
    const interest_payment = fixed_payment - principal_payment- processing_fee_paid - insurance_fee_paid;
    return {principal_payment, interest_payment, processing_fee_paid, insurance_fee_paid};

}
function due_balances(){
    const current_paid_installment = 6
    const {principal_payment,interest_payment,processing_fee_paid,insurance_fee_paid} = deduction_portioning(10000);
    const {principal_amaount_due,processing_fee_due,insurance_fee_due, total_repayment} = total_outstanding_balance();
    const interest_due = reducing_balance_partial(principal_amaount_due, 12, current_paid_installment+1);
    const balance_due = principal_amaount_due -current_paid_installment * principal_payment;
    const int_due = interest_due - current_paid_installment * interest_payment;
    const proc_fee_due = processing_fee_due - current_paid_installment * processing_fee_paid;
    const ins_fee_due = insurance_fee_due - current_paid_installment * insurance_fee_paid;
    return {balance_due, int_due, proc_fee_due, ins_fee_due, total_repayment}
}
export {  total_outstanding_balance , reducing_balance_partial ,deduction_portioning, due_balances}; 
