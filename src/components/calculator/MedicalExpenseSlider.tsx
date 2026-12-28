import { MEDICAL_EXPENSE_CONFIG } from '../../config/calculator'
import { formatCurrency } from '../../utils/formatCurrency'
import Slider from '../common/Slider'

interface MedicalExpenseSliderProps {
  value: number
  onChange: (value: number) => void
}

function MedicalExpenseSlider({ value, onChange }: MedicalExpenseSliderProps) {
  const { minimum, maximum, step } = MEDICAL_EXPENSE_CONFIG

  return (
    <section
      aria-labelledby="medical-expense-slider-heading"
      className="space-y-6 border-2 border-ink bg-golden p-5 shadow-brutal sm:p-6 md:p-8"
    >
      <div className="max-w-3xl space-y-3">
        <p className="font-display text-sm font-bold uppercase tracking-wider">
          Let's play the what-if game
        </p>

        <h3
          id="medical-expense-slider-heading"
          className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
        >
          What if life happens?
        </h3>

        <p className="leading-relaxed">
          Maybe you barely visit the doctor. Maybe life throws you a curveball. Move the slider to
          explore how different medical expenses could affect your annual insurance costs.
        </p>
      </div>

      <Slider
        label="Modeled annual medical expenses"
        value={value}
        min={minimum}
        max={maximum}
        step={step}
        onChange={onChange}
        formatValue={formatCurrency}
        helperText="Adjust in $100 increments. Results update automatically as you move the slider."
      />

      <div className="space-y-2 border-t-2 border-ink pt-4">
        <p className="font-display font-bold">What number am I actually adjusting?</p>

        <p className="text-sm leading-relaxed">
          This is the total eligible, covered, in-network medical cost before your insurance and you
          split the bill. It is not the amount you personally pay out of pocket.
        </p>
      </div>
    </section>
  )
}

export default MedicalExpenseSlider
