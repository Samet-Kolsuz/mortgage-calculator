import React, { useState } from 'react'
import './App.css'
import VectorIcon from './assets/Vector.svg'
import AltKisim from './assets/Layer_1.svg'

const App = () => {

  const initialState ={
    mortgageAmount: 0,
    mortgageTerm: 0,
    interestRate: 0,
    mortgageType: null
  }

  const [mortgageAmount, setmortgageAmount] = useState(initialState.mortgageAmount)
  const [mortgageTerm, setmortgageTerm] = useState(initialState.mortgageTerm)
  const [interestRate, setinterestRate] = useState(initialState.interestRate)
  const [mortgageType, setMortgageType] = useState(initialState.mortgageType)

  let Calculate = ()=>{
    if(mortgageType === 'repayment'){
      let monthlyPayment = (mortgageAmount * (interestRate/100) * Math.pow(1 + (interestRate/100), mortgageTerm*12)) / (Math.pow(1 + (interestRate/100), mortgageTerm*12) - 1);
      console.log(monthlyPayment);
    }
      else if(mortgageType === 'interest-only'){
        let monthlyPayment = (mortgageAmount * (interestRate/100)) / 12;
        console.log(monthlyPayment);
      }
  }



  return (
    <div>
      <div className='section-container'>
        <div className='baslik-container'>
          <h1>Mortgage Calculator</h1>
          <button>Clear All</button>
        </div>
        <div className='input-container'>
          <div className='input-item1'>
            <label htmlFor="Mortgage-amount">Mortgage Amount</label>
            <div className='input1-detail'>
              <p>£</p>
              <input type="number" id='loan-amount' value={mortgageAmount} onChange={(e)=>setmortgageAmount(e.target.value)} />
            </div>
          </div>
          <div className='input-item2-container'>
            <div className='input-item2'>
              <label htmlFor="Mortgage Term">Mortgage Term</label>
              <div className='input2-detail'>
                <input type="number" id='mortgage-term' value={mortgageTerm} onChange={(e)=>setmortgageTerm(e.target.value)} />
                <p>years</p>
              </div>
            </div>
            <div className='input-item2'>
              <label htmlFor="Interest Rate">Interest Rate</label>
              <div className='input2-detail'>
                <input type="number" id='interest-rate' value={interestRate} onChange={(e)=>setinterestRate(e.target.value)} />
                <p>%</p>
              </div>
            </div>
          </div>
        </div>
        <div className='radio'>
          <h3>Mortgage Type</h3>
          <div className='types'>
            <div className='border'>
            <div className='type-1'>
              <input type="radio" id='monthly' name='payment-type' checked={mortgageType === 'repayment'} onChange={() => setMortgageType('repayment')} />
              <label htmlFor="Repayment">Repayment</label>
            </div>
            </div>
            <div className='border'>
            <div className='type-2'>
              <input type="radio" id='biweekly' name='payment-type' checked={mortgageType === 'interest-only'} onChange={() => setMortgageType('interest-only')} />
              <label htmlFor="Interest-Only">Interest Only</label>
            </div>
            </div>

          </div>
        </div>
        <div className='button-container'>
          <img src={VectorIcon} alt="" />
          <button onClick={Calculate}>Calculate Repayments</button>
        </div>
      </div>

      <div className='alt-kisim'>
        <img src={AltKisim} alt="" />
        <h3>Results shown here</h3>
        <p>Complete the form and click “calculate repayments” to see what your monthly repayments would be.</p>
      </div>
    </div>
  )
}

export default App