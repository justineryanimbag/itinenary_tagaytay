import React, { useMemo, useState } from 'react'
import { Minus, Plus } from 'lucide-react'

export default function BudgetCalculator() {
  const [people, setPeople] = useState(2)
  const [nights, setNights] = useState(1)
  const [style, setStyle] = useState('mid')
  const rates = { light: 1800, mid: 3200, luxe: 6000 }
  const total = useMemo(() => (people * nights * rates[style]) + (people * 900), [people, nights, style])

  return (
    <section className="budget-section" id="budget">
      <div className="budget-heading">
        <p className="eyebrow">Plan wisely</p>
        <h2>Weekend<br />budget</h2>
      </div>
      <div className="budget-panel">
        <div className="budget-controls">
          <label>
            <span>Travelers</span>
            <div className="stepper">
              <button onClick={() => setPeople(Math.max(1, people - 1))} aria-label="Decrease travelers"><Minus size={16} /></button>
              <strong>{people}</strong>
              <button onClick={() => setPeople(Math.min(8, people + 1))} aria-label="Increase travelers"><Plus size={16} /></button>
            </div>
          </label>
          <label>
            <span>Nights</span>
            <select value={nights} onChange={(event) => setNights(Number(event.target.value))} aria-label="Number of nights">
              <option value="1">1 night</option>
              <option value="2">2 nights</option>
              <option value="3">3 nights</option>
            </select>
          </label>
          <fieldset>
            <legend>Travel style</legend>
            <div className="style-options">
              {['light', 'mid', 'luxe'].map((option) => (
                <button key={option} className={style === option ? 'active' : ''} onClick={() => setStyle(option)}>{option}</button>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="budget-total">
          <span>Estimated trip total</span>
          <strong>₱{total.toLocaleString()}</strong>
          <small>≈ ₱{Math.round(total / people).toLocaleString()} per person</small>
        </div>
      </div>
    </section>
  )
}
