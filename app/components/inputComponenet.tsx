import React from 'react'

export default function InputComponent() {
  return (
    <div className='grid grid-cols-5 gap-4 p-4'>
      <div className='loan-containers'>
        <label>disbursement date</label>
        <input type="date" />
      </div>
      <div  className='loan-containers'>
        <label>as of date</label>
        <input type="date" />
      </div>
      <div  className='loan-containers'>
        <label>Approved Amount</label>
        <input type="number" />
      </div>
      <div  className='loan-containers'>
        <label>loan period</label>
        <input type="number" />
      </div>
      <div  className='loan-containers'>
        <label>fixed payment</label>
        <input type="number" />
      </div>
    </div>
  )
}
