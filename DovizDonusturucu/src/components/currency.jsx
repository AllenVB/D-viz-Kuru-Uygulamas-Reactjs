import React, { useState } from 'react'
import '../css/currency.css'
import { FaArrowAltCircleRight } from "react-icons/fa";

import axios from 'axios';

let BASE_URL = 'https://api.freecurrencyapi.com/v1/latest'
let API_KEY = 'fca_live_UyZPu5IYSRYJhuTULFIZ6s5xXA3YQosDkTMLmell'

function currency() {

    const [amount, setAmount] = useState(0);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('TL')
    const [result, setResult] = useState(0);




    const exchange = async () => {
        // console.log(amount)
        // console.log(fromCurrency)
        // console.log(toCurrency)
        const response = await axios.get(` ${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`)
        const result = (response.data.data[toCurrency] * amount).toFixed(2);
        setResult(result)
        console.log(result)
    }


    return (
        <div className='currency-div'>

            <div>
                <h3 style={{ color: '#fff' }}>DÖVİZ KURU UYGULAMASI</h3>
            </div>

            <div>
                <input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}

                    type="number" className='amount' />
                <select onChange={(e) => setFromCurrency(e.target.value)}
                    className='from-currency-option'>
                    <option>USD</option>
                    <option>EUR</option>
                    <option>TRY</option>
                    <option>JPY</option>
                    <option>RUB</option>
                    <option>GBP</option>
                    <option>CHF</option>
                    <option>CAD</option>

                </select>
                <FaArrowAltCircleRight style={{ fontSize: '25px', marginRight: '5px' }} />

                <select onChange={(e) => setToCurrency(e.target.value)}
                    className='to-currency-option'>
                    <option>TRY</option>
                    <option>USD</option>
                    <option>EUR</option>
                    <option>JPY</option>
                    <option>RUB</option>
                    <option>GBP</option>
                    <option>CHF</option>
                    <option>CAD</option>

                </select>
                <input value={result} onChange={(e) => setResult(e.target.value)}
                    type="number" className='result' /></div>
            <div>
                <button onClick={exchange}
                    className='exchange-button'>
                    Çevir
                </button>
            </div>

        </div>
    )
}

export default currency
