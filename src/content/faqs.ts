import type { FAQEntry } from '../types/education'

export const faqs: FAQEntry[] = [
  {
    id: 'why-pay-for-insurance',
    question: 'Why am I paying for insurance if I still have to pay to see a doctor?',
    answer: [
      "Great question. Health insurance doesn't necessarily mean free healthcare. Your premium keeps your coverage active, but you may still have to pay deductibles, copays, and coinsurance when you receive care.",
      "One of the biggest benefits of insurance is protecting you from the financial impact of expensive medical care. It's not just about making your next doctor's appointment cheaper.",
    ],
    sourceIds: [
      'healthcare-gov-premium',
      'healthcare-gov-deductible',
      'healthcare-gov-out-of-pocket-maximum',
    ],
  },
  {
    id: 'bill-after-copay',
    question: 'I already paid my copay. Why did I get another bill?',
    answer: [
      'Ah, the sequel nobody asked for.',
      'Your copay might cover the appointment itself, but things like bloodwork, imaging, or other services performed during that appointment may be billed separately.',
      "Check your Explanation of Benefits (EOB) to see how each service was processed. Remember, your EOB isn't a bill. Compare it with your actual medical bill and make sure any payments you've already made are accounted for.",
    ],
    sourceIds: ['healthcare-gov-copayment', 'cms-explanation-of-benefits'],
  },
  {
    id: 'after-deductible',
    question: 'Once I meet my deductible, is everything free?',
    answer: [
      'Unfortunately, no. Meeting your deductible usually means your insurance starts sharing more of the cost of certain covered services with you.',
      'You may still owe copays or coinsurance until you reach your applicable out-of-pocket maximum.',
    ],
    sourceIds: [
      'healthcare-gov-deductible',
      'healthcare-gov-coinsurance',
      'healthcare-gov-out-of-pocket-maximum',
    ],
  },
  {
    id: 'after-out-of-pocket-maximum',
    question: 'What happens when I reach my out-of-pocket maximum?',
    answer: [
      'Finally, some good news.',
      'Once you reach your applicable out-of-pocket maximum, your plan generally pays 100% of covered, in-network benefits for the rest of your plan year.',
      "You'll still have to pay your premiums. Services that aren't covered by your plan and certain out-of-network expenses can still cost you money.",
    ],
    sourceIds: ['healthcare-gov-out-of-pocket-maximum', 'healthcare-gov-premium'],
  },
  {
    id: 'cheapest-premium',
    question: 'Should I just pick the plan with the cheapest premium?',
    answer: [
      "Not necessarily. A cheap monthly payment doesn't always mean a cheap year.",
      'A plan with lower premiums might leave you paying more when you actually need medical care. A plan with higher premiums might cost you less overall if you expect significant healthcare expenses.',
      'Look at the whole picture, including premiums, deductibles, copays, coinsurance, and out-of-pocket maximums. Make sure your doctors are in-network and your medications are covered, too.',
      "Our calculator can help you estimate and compare some of those costs, but there's more to choosing a plan than the numbers alone.",
    ],
    sourceIds: [
      'healthcare-gov-premium',
      'healthcare-gov-comparing-plans',
      'healthcare-gov-plan-types',
    ],
  },
  {
    id: 'lower-deductible',
    question: 'Is a lower deductible always better?',
    answer: [
      'Not automatically. A lower deductible can help reduce what you pay when you need certain medical services, but it may come with a higher premium.',
      "If you rarely need medical care, those extra premiums might cost more than the savings you'd receive from the lower deductible.",
    ],
    sourceIds: ['healthcare-gov-deductible', 'healthcare-gov-comparing-plans'],
  },
  {
    id: 'annual-reset',
    question: 'Do my deductible and out-of-pocket maximum reset every year?',
    answer: [
      'Generally, yes. When your new plan year begins, those spending totals typically reset.',
      'Your plan year might not follow the calendar year, so check your insurance documents before assuming everything resets on January 1.',
    ],
    sourceIds: [
      'healthcare-gov-deductible',
      'healthcare-gov-out-of-pocket-maximum',
      'cms-summary-of-benefits',
    ],
  },
  {
    id: 'changing-coverage',
    question: 'Can I change my health insurance whenever I want?',
    answer: [
      'Usually, no. Most employer-sponsored and Marketplace plans have a specific enrollment window when you can sign up or make changes.',
      'Certain life events, like getting married, having a baby, or losing qualifying coverage, may give you another opportunity to enroll in or change plans.',
      "These opportunities have eligibility requirements and deadlines that can vary depending on where you get your insurance. Check with your employer or Marketplace as soon as possible so you don't miss your window.",
    ],
    sourceIds: [
      'healthcare-gov-job-based-coverage',
      'healthcare-gov-open-enrollment',
      'healthcare-gov-special-enrollment',
      'healthcare-gov-qualifying-life-event',
    ],
  },
  {
    id: 'doctor-coverage',
    question: 'How do I know if my doctor accepts my insurance?',
    answer: [
      "Start by checking your insurance company's provider directory, then confirm with your insurance company and your doctor's office that the doctor is in-network.",
      "Make sure you're asking about your specific plan and network, not just the insurance company. A doctor might be in-network for one plan from an insurer but not another.",
      "Accepting your insurance isn't necessarily the same thing as being in-network. That distinction can make a big difference in what you pay.",
    ],
    sourceIds: [
      'healthcare-gov-plan-types',
      'healthcare-gov-comparing-plans',
      'healthcare-gov-uniform-glossary',
    ],
  },
  {
    id: 'finding-plan-details',
    question: 'Where do I find all the numbers I need to compare my plans?',
    answer: [
      'Meet your new best friend: the Summary of Benefits and Coverage (SBC).',
      "It's a standardized document that summarizes things like your deductible, out-of-pocket maximum, and cost-sharing responsibilities.",
      'You can usually get it from your employer, insurance company, or Marketplace plan listing. You may need a separate benefits or enrollment document to find your premium.',
    ],
    sourceIds: ['cms-summary-of-benefits', 'healthcare-gov-comparing-plans'],
  },
]
