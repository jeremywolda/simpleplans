import type { InsuranceConcept } from '../types/education'

export const insuranceBasics: InsuranceConcept[] = [
  {
    id: 'premium',
    number: '01',
    title: 'Premiums',
    tagline: 'Paying for the privilege of paying.',
    definition:
      'Your premium is the recurring payment you make to keep your health insurance active.',
    explanation:
      'Think of it like a subscription. You pay for your coverage whether you use it or not. If you get insurance through your employer, your share of the premium may come directly out of your paycheck.',
    example:
      'If your premium is $200 per month, you spend $2,400 per year just to maintain your coverage, even if you never visit a doctor.',
    finePrint:
      "Your premium is only one part of your healthcare costs. A cheaper monthly premium doesn't necessarily mean a cheaper year overall.",
    color: 'lime',
    sourceIds: ['healthcare-gov-premium'],
  },
  {
    id: 'deductible',
    number: '02',
    title: 'Deductibles',
    tagline: "Everybody's favorite plot twist.",
    definition:
      'Your deductible is the amount you pay for certain covered healthcare services before your insurance starts sharing those costs.',
    explanation:
      "Think of it as a spending threshold. Once you've met your deductible, you'll typically share eligible healthcare costs with your insurance company instead of paying the entire allowed amount yourself.",
    example:
      'If your deductible is $1,500 and you receive $1,000 in covered services subject to that deductible, you generally pay $1,000 and have $500 left to meet your deductible.',
    finePrint:
      'Some services are covered before you meet your deductible. Plans may also have separate prescription deductibles or different individual and family deductible rules.',
    color: 'lavender',
    sourceIds: ['healthcare-gov-deductible'],
  },
  {
    id: 'copay',
    number: '03',
    title: 'Copays',
    tagline: 'The price of admission.',
    definition:
      'A copay is a set dollar amount you pay for a particular covered healthcare service.',
    explanation:
      'Instead of paying a percentage of the cost, you pay a predetermined amount. Different services, such as primary care visits, specialist appointments, and prescriptions, may have different copays.',
    example:
      'If your plan provides a $30 copay for a primary care visit and that copay applies, you pay $30 for the covered visit.',
    finePrint:
      "A copay doesn't necessarily cover everything that happens during an appointment. Additional tests or procedures may have separate charges. Some copays only apply after you've met your deductible.",
    color: 'coral',
    sourceIds: ['healthcare-gov-copayment', 'healthcare-gov-deductible'],
  },
  {
    id: 'coinsurance',
    number: '04',
    title: 'Coinsurance',
    tagline: "Splitting the bill with someone you didn't invite.",
    definition:
      "Coinsurance is the percentage of an eligible healthcare cost that you're responsible for paying, typically after meeting your deductible.",
    explanation:
      'Unlike a copay, coinsurance changes with the cost of the service. If your coinsurance is 20%, you generally pay 20% of the allowed cost and your insurance company pays the remaining 80%.',
    example:
      "You've met your deductible and receive a covered service with an allowed cost of $500. With 20% coinsurance, you pay $100 and your insurance pays $400.",
    finePrint:
      "Coinsurance is generally calculated using your plan's allowed amount, not necessarily the provider's original billed price. Your share may also be reduced if you're approaching your out-of-pocket maximum.",
    color: 'golden',
    sourceIds: ['healthcare-gov-coinsurance', 'healthcare-gov-out-of-pocket-maximum'],
  },
  {
    id: 'out-of-pocket-maximum',
    number: '05',
    title: 'Out-of-pocket maximums',
    tagline: 'Some good news, for once.',
    definition:
      'Your out-of-pocket maximum is the limit on what you pay toward eligible covered, in-network healthcare services during a plan year.',
    explanation:
      'Your qualifying deductible payments, copays, and coinsurance accumulate toward this limit. Once you reach it, your plan pays the full cost of covered in-network benefits for the remainder of the plan year.',
    example:
      "If your out-of-pocket maximum is $5,000 and you've already paid $4,800 in qualifying expenses, you have just $200 left before reaching your limit.",
    finePrint:
      "Premiums, non-covered services, most out-of-network expenses, and charges above your plan's allowed amount generally don't count toward this limit. It is not an absolute cap on all healthcare spending.",
    color: 'lime',
    sourceIds: ['healthcare-gov-out-of-pocket-maximum'],
  },
]
