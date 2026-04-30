import { useState } from 'react'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import InputBox from './components/InputBox'
import './App.css'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('INR')
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo()
  const currencyOptions = Object.keys(currencyInfo.rates || {}).sort()
  const priceFrom = currencyInfo.rates?.[from]
  const priceTo = currencyInfo.rates?.[to]

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }

  const convert = () => {
    if (!currencyInfo.rates || priceFrom == null || priceTo == null) return;
    const rate = priceTo / priceFrom
    setConvertedAmount(amount * rate)
  }

    return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/5746260/pexels-photo-5746260.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/70 shadow-xl">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert();
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                                  label="From"
                                  amount={amount}
                                  currencyOptions={currencyOptions}
                                  onAmountChange={setAmount}
                                  onCurrencyChange={setFrom}
                                  selectedCurrency={from}
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                onClick={swap}
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amount={convertedAmount}
                                currencyOptions={currencyOptions}
                                onCurrencyChange={(currency) => setTo(currency)}
                                selectedCurrency={to}
                                amountDisabled={true}
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                            Convert {from.toUpperCase()} to {to.toUpperCase() }
                        </button>
                        <div className="mt-4 text-xs text-gray-700">
                            {currencyInfo.error ? (
                                <p className="text-red-600">Unable to load rates: {currencyInfo.error}</p>
                            ) : (
                                <p>
                                    Latest update: {currencyInfo.lastUpdated || 'Loading latest rates...'}
                                </p>
                            )}
                            <p className="mt-1 text-gray-600">
                                Base currency: {currencyInfo.base || 'USD'}
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default App
