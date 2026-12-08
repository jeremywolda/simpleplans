import type { GlossaryEntry } from '../types/education'

export const glossaryEntries: GlossaryEntry[] = [
  {
    id: 'aggregate-deductible',
    term: 'Aggregate deductible',
    definition:
      'One combined family deductible. Everyone contributes toward the same amount, which generally must be met before insurance starts sharing costs for services subject to the deductible.',
    aliases: ['Non-embedded deductible'],
    keywords: ['family', 'combined', 'household'],
    sourceIds: [
      'healthcare-gov-deductible',
      'cms-summary-of-benefits',
      'cms-family-deductible-guidance',
    ],
  },
  {
    id: 'allowed-amount',
    term: 'Allowed amount',
    definition:
      "The amount your insurance plan recognizes for a covered service. It isn't necessarily the price your doctor originally charged.",
    aliases: ['Approved amount', 'Negotiated rate'],
    keywords: ['price', 'medical bill', 'cost'],
    sourceIds: ['healthcare-gov-uniform-glossary'],
  },
  {
    id: 'claim',
    term: 'Claim',
    definition:
      'A request for payment sent to your insurance company for healthcare services you receive.',
    keywords: ['bill', 'payment', 'reimbursement'],
    sourceIds: ['healthcare-gov-uniform-glossary'],
  },
  {
    id: 'coinsurance',
    term: 'Coinsurance',
    definition:
      "Your percentage of a covered medical expense. If your coinsurance is 20%, you're generally responsible for 20% of the allowed cost when coinsurance applies.",
    keywords: ['percentage', 'split', 'cost sharing'],
    sourceIds: ['healthcare-gov-coinsurance'],
  },
  {
    id: 'copay',
    term: 'Copay',
    definition: "A set dollar amount you pay for a covered service, like $30 for a doctor's visit.",
    aliases: ['Copayment', 'Co-pay'],
    keywords: ['fixed fee', 'appointment', 'prescription'],
    sourceIds: ['healthcare-gov-copayment'],
  },
  {
    id: 'cost-sharing',
    term: 'Cost sharing',
    definition:
      'The part of your covered healthcare costs that you pay yourself, usually through deductibles, copays, and coinsurance.',
    keywords: ['expenses', 'patient responsibility'],
    sourceIds: ['healthcare-gov-uniform-glossary'],
  },
  {
    id: 'deductible',
    term: 'Deductible',
    definition:
      'The amount you pay for certain covered services during a plan year before your insurance starts splitting those costs with you.',
    keywords: ['threshold', 'upfront', 'medical expenses'],
    sourceIds: ['healthcare-gov-deductible'],
  },
  {
    id: 'embedded-deductible',
    term: 'Embedded deductible',
    definition:
      'A family deductible structure that lets one family member meet their own deductible and begin sharing eligible costs with insurance before the entire family deductible is met.',
    keywords: ['family', 'individual', 'household'],
    sourceIds: [
      'healthcare-gov-deductible',
      'cms-summary-of-benefits',
      'cms-family-deductible-guidance',
    ],
  },
  {
    id: 'epo',
    term: 'Exclusive Provider Organization (EPO)',
    definition:
      'A type of insurance plan that generally only covers care from doctors and hospitals within its network, except in emergencies.',
    aliases: ['EPO'],
    keywords: ['network', 'plan type', 'doctor'],
    sourceIds: ['healthcare-gov-plan-types'],
  },
  {
    id: 'eob',
    term: 'Explanation of Benefits (EOB)',
    definition: "Your insurance company's breakdown of how it processed a claim. It is NOT a bill.",
    aliases: ['EOB'],
    keywords: ['statement', 'paperwork', 'medical bill'],
    sourceIds: ['cms-explanation-of-benefits'],
  },
  {
    id: 'fsa',
    term: 'Flexible Spending Account (FSA)',
    definition:
      'An employer-sponsored account that lets you set aside money with tax advantages for qualifying expenses. Health FSAs generally have spending deadlines, and unused money may be lost.',
    aliases: ['FSA', 'Health FSA'],
    keywords: ['tax', 'savings', 'use it or lose it'],
    sourceIds: ['irs-publication-969'],
  },
  {
    id: 'formulary',
    term: 'Formulary',
    definition: "A fancy word for your insurance plan's list of covered prescription medications.",
    aliases: ['Drug list'],
    keywords: ['medication', 'pharmacy', 'prescription'],
    sourceIds: ['healthcare-gov-uniform-glossary', 'cms-prescription-coverage'],
  },
  {
    id: 'hmo',
    term: 'Health Maintenance Organization (HMO)',
    definition:
      'A type of insurance plan that generally limits coverage to a specific network of doctors, except in emergencies. You may need a referral to see a specialist.',
    aliases: ['HMO'],
    keywords: ['network', 'plan type', 'referral'],
    sourceIds: ['healthcare-gov-plan-types'],
  },
  {
    id: 'marketplace',
    term: 'Health Insurance Marketplace',
    definition:
      'A place to shop for your own health insurance. Depending on your circumstances, you might qualify for help paying for coverage.',
    aliases: ['Marketplace', 'Exchange', 'ACA Marketplace'],
    keywords: ['Obamacare', 'individual insurance', 'subsidy'],
    sourceIds: ['healthcare-gov-marketplace-comparison', 'healthcare-gov-comparing-plans'],
  },
  {
    id: 'hsa',
    term: 'Health Savings Account (HSA)',
    definition:
      "A tax-advantaged piggy bank for qualifying healthcare expenses. You must meet certain requirements to contribute, but unused money stays yours year after year, even if you're no longer eligible to contribute.",
    aliases: ['HSA'],
    keywords: ['savings', 'tax', 'rollover', 'account'],
    sourceIds: ['irs-publication-969', 'irs-hsa-eligibility-expansion'],
  },
  {
    id: 'hdhp',
    term: 'High-Deductible Health Plan (HDHP)',
    definition:
      'A plan with a higher deductible. Certain HDHPs meet federal requirements that can allow eligible people to contribute to an HSA. A high deductible alone does not guarantee HSA eligibility.',
    aliases: ['HDHP', 'High deductible plan'],
    keywords: ['deductible', 'HSA', 'plan type'],
    sourceIds: ['irs-publication-969', 'irs-hsa-eligibility-expansion'],
  },
  {
    id: 'in-network',
    term: 'In-network',
    definition:
      'Doctors, hospitals, and other providers that have an agreement with your insurance plan. You generally pay less for covered care when you stick with them.',
    aliases: ['In network'],
    keywords: ['doctor', 'provider', 'hospital'],
    sourceIds: ['healthcare-gov-uniform-glossary'],
  },
  {
    id: 'open-enrollment',
    term: 'Open enrollment',
    definition:
      'The regular window of time when you can sign up for health insurance or change your coverage.',
    keywords: ['deadline', 'sign up', 'annual', 'benefits'],
    sourceIds: ['healthcare-gov-job-based-coverage', 'healthcare-gov-open-enrollment'],
  },
  {
    id: 'out-of-network',
    term: 'Out-of-network',
    definition:
      "Doctors and other providers that don't have an agreement with your insurance plan. You may pay more, or your plan might not cover the service at all.",
    aliases: ['Out of network', 'OON'],
    keywords: ['doctor', 'provider', 'hospital'],
    sourceIds: ['healthcare-gov-plan-types', 'healthcare-gov-uniform-glossary'],
  },
  {
    id: 'out-of-pocket-maximum',
    term: 'Out-of-pocket maximum',
    definition:
      "The limit on what you pay toward eligible covered, in-network care during your plan year. Premiums don't count.",
    aliases: ['OOP max', 'OOPM', 'Out-of-pocket limit', 'Out of pocket maximum'],
    keywords: ['spending limit', 'maximum cost', 'cap'],
    sourceIds: ['healthcare-gov-out-of-pocket-maximum'],
  },
  {
    id: 'pos',
    term: 'Point of Service (POS)',
    definition:
      'A type of insurance plan that generally gives you some out-of-network options but requires referrals to see specialists.',
    aliases: ['POS'],
    keywords: ['network', 'plan type', 'referral'],
    sourceIds: ['healthcare-gov-plan-types'],
  },
  {
    id: 'ppo',
    term: 'Preferred Provider Organization (PPO)',
    definition:
      'A type of insurance plan that generally gives you more freedom to choose your doctors. Going outside your network usually costs more.',
    aliases: ['PPO'],
    keywords: ['network', 'plan type', 'flexibility'],
    sourceIds: ['healthcare-gov-plan-types'],
  },
  {
    id: 'premium',
    term: 'Premium',
    definition:
      'The recurring payment you make to keep your health insurance active, whether you use it or not.',
    keywords: ['monthly', 'paycheck', 'subscription', 'payment'],
    sourceIds: ['healthcare-gov-premium'],
  },
  {
    id: 'premium-tax-credit',
    term: 'Premium tax credit',
    definition:
      'A tax credit that helps eligible people pay for Marketplace health insurance. You can use some or all of your estimated credit in advance to lower your monthly premium. This is called an advance premium tax credit, or APTC.',
    aliases: ['PTC', 'APTC', 'Premium subsidy', 'Advance premium tax credit'],
    keywords: ['financial assistance', 'discount', 'Marketplace'],
    sourceIds: ['healthcare-gov-marketplace-comparison', 'healthcare-gov-premium-tax-credit'],
  },
  {
    id: 'prescription-tier',
    term: 'Prescription tier',
    definition:
      'A pricing group your insurance plan assigns to medications. Different groups can have different copays or coinsurance amounts.',
    aliases: ['Drug tier', 'Formulary tier'],
    keywords: ['medication', 'pharmacy', 'generic', 'brand name'],
    sourceIds: ['healthcare-gov-uniform-glossary', 'cms-prescription-coverage'],
  },
  {
    id: 'prior-authorization',
    term: 'Prior authorization',
    definition:
      'When your insurance plan requires approval before certain treatments, tests, or medications can be covered. Approval is not a guarantee of payment.',
    aliases: ['Preauthorization', 'Precertification'],
    keywords: ['approval', 'permission', 'treatment'],
    sourceIds: ['healthcare-gov-uniform-glossary'],
  },
  {
    id: 'qualifying-life-event',
    term: 'Qualifying life event',
    definition:
      'A major life change, like getting married, having a baby, or losing certain health coverage, that may let you enroll in or change insurance outside the usual enrollment window.',
    aliases: ['QLE'],
    keywords: ['marriage', 'baby', 'job loss', 'enrollment'],
    sourceIds: ['healthcare-gov-job-based-coverage', 'healthcare-gov-qualifying-life-event'],
  },
  {
    id: 'referral',
    term: 'Referral',
    definition:
      'A request from your doctor for you to see a specialist or receive certain services. Some insurance plans require one before they will cover that care.',
    keywords: ['specialist', 'primary care', 'doctor'],
    sourceIds: ['healthcare-gov-uniform-glossary'],
  },
  {
    id: 'special-enrollment-period',
    term: 'Special enrollment period',
    definition:
      'An opportunity to sign up for or change health insurance outside the regular enrollment window if you meet certain requirements.',
    aliases: ['SEP'],
    keywords: ['life event', 'deadline', 'coverage change'],
    sourceIds: ['healthcare-gov-job-based-coverage', 'healthcare-gov-special-enrollment'],
  },
  {
    id: 'sbc',
    term: 'Summary of Benefits and Coverage (SBC)',
    definition:
      'Your health insurance cheat sheet. A standardized document that summarizes what a plan covers and what you might have to pay.',
    aliases: ['SBC'],
    keywords: ['plan document', 'benefits', 'comparison'],
    sourceIds: ['cms-summary-of-benefits'],
  },
]
