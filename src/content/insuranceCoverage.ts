import type { CoverageTopic } from '../types/education'

export const coverageOptions: CoverageTopic[] = [
  {
    id: 'employer-sponsored',
    title: 'Employer-sponsored insurance',
    summary: 'One of the perks of having a job. Hopefully.',
    paragraphs: [
      "Some employers offer health insurance as part of your benefits. They'll often pick up a portion of the cost, and your share comes out of your paycheck.",
      "When it's time to choose a plan, your employer may give you a handful of options. That's where understanding premiums, deductibles, and all that other fun stuff comes in handy.",
    ],
    keyPoints: [
      'Your employer may help pay for your coverage.',
      'You may be able to cover your spouse and children, too.',
      'You typically choose or change plans during open enrollment or after certain major life events.',
    ],
    finePrint:
      'Ask your employer for a Summary of Benefits and Coverage (SBC). Think of it as a cheat sheet for what your plan covers and what you might have to pay.',
    sourceIds: ['healthcare-gov-job-based-coverage', 'cms-summary-of-benefits'],
  },
  {
    id: 'marketplace',
    title: 'Marketplace insurance',
    summary: 'Shopping for insurance without the help of HR.',
    paragraphs: [
      "If you don't get insurance through work, you can shop for your own plan through the Health Insurance Marketplace. Think of it as an online storefront for health insurance.",
      'Depending on your circumstances, you might qualify for financial assistance that makes your coverage more affordable.',
      'Marketplace plans come in categories called Bronze, Silver, Gold, and Platinum. These describe how costs are generally shared, not how good your doctors are.',
    ],
    keyPoints: [
      'You choose and purchase your own insurance plan.',
      'Financial assistance may be available if you qualify.',
      'HealthCare.gov can direct you to the Marketplace that serves your state.',
    ],
    finePrint:
      'You can explore Marketplace coverage even if your employer offers insurance, but access to qualifying, affordable employer coverage may affect your eligibility for financial assistance.',
    sourceIds: ['healthcare-gov-marketplace-comparison', 'healthcare-gov-comparing-plans'],
  },
]

export const coverageTopics: CoverageTopic[] = [
  {
    id: 'plan-types',
    title: 'PPOs, HMOs, EPOs, POS plans & HDHPs',
    summary: 'Welcome to the alphabet soup.',
    paragraphs: [
      'These letters tell you different things about how your insurance works. Some describe which doctors you can see. Others describe how much you might have to pay before insurance starts helping with certain costs.',
      "Let's break them down without making your head explode.",
    ],
    keyPoints: [
      'PPO (Preferred Provider Organization): More freedom to choose your doctors. You can generally see specialists without a referral and go outside your network, but it usually costs more.',
      'HMO (Health Maintenance Organization): Usually requires you to stick with a specific group of doctors. You may need your primary care doctor to refer you to a specialist.',
      'EPO (Exclusive Provider Organization): Generally only covers care within its network, except in emergencies. Check your plan for referral requirements.',
      'POS (Point of Service): Usually gives you some out-of-network options, but requires referrals to see specialists.',
      'HDHP (High-Deductible Health Plan): As the name suggests, a plan with a higher deductible. You may have to pay more upfront when you need care.',
    ],
    finePrint:
      "An HDHP isn't a type of doctor network. You can have a PPO that's also an HDHP. And just because a plan has a high deductible doesn't automatically mean you qualify to contribute to an HSA.",
    sourceIds: [
      'healthcare-gov-plan-types',
      'irs-publication-969',
      'irs-hsa-eligibility-expansion',
    ],
  },
  {
    id: 'individual-family-coverage',
    title: 'Individual vs. family coverage',
    summary: 'More people. More math. Sorry.',
    paragraphs: [
      'Individual coverage is insurance for one person. Family coverage can include you and eligible family members.',
      "Family plans can have two sets of numbers: an individual deductible and a family deductible. Here's where things get a little interesting.",
      "Imagine a family plan with a $1,000 individual deductible and a $3,000 family deductible. Whether one person can unlock cost-sharing benefits after spending $1,000 depends on how the plan's deductible is structured.",
    ],
    keyPoints: [
      'Embedded deductible: Each family member can meet their own deductible. If one person reaches their individual deductible, insurance can start sharing their eligible costs even if the family deductible has not been met.',
      'Aggregate deductible: The family generally works toward one combined deductible before insurance starts sharing costs for services subject to that deductible.',
    ],
    finePrint:
      "Your deductible and out-of-pocket maximum aren't the same thing, and their family coverage rules can work differently. Check both in your plan documents.",
    sourceIds: [
      'healthcare-gov-deductible',
      'healthcare-gov-out-of-pocket-maximum',
      'cms-summary-of-benefits',
    ],
  },
  {
    id: 'health-spending-accounts',
    title: 'HSAs & FSAs',
    summary: 'Piggy banks for your medical bills.',
    paragraphs: [
      'Would it be nice to set aside money for healthcare and get some tax benefits in the process? Absolutely.',
      'Both HSAs and FSAs can help you do that. The catch is that they play by different rules.',
    ],
    keyPoints: [
      "HSA (Health Savings Account): If you're eligible, you can put money aside with tax advantages to pay for qualifying healthcare expenses. Whatever you don't spend this year stays yours next year. You can even take the account with you when you change jobs.",
      "FSA (Flexible Spending Account): Usually offered through your employer. You choose how much money to set aside for qualifying expenses. The nice part? Your full annual health FSA election is generally available during your coverage period, even if you haven't contributed all of it yet.",
    ],
    finePrint:
      'Not everyone qualifies to contribute to an HSA. Certain high-deductible plans and qualifying Bronze and Catastrophic plans can work with HSAs, but other eligibility rules apply. FSAs generally have spending deadlines, although some employers offer limited carryovers or extra time to spend the money.',
    sourceIds: ['irs-publication-969', 'irs-hsa-eligibility-expansion'],
  },
  {
    id: 'networks-prescriptions',
    title: 'Provider networks & prescriptions',
    summary: 'Not every doctor is on the guest list.',
    paragraphs: [
      'Your insurance plan works with certain doctors, hospitals, and other healthcare providers. That group is called your network.',
      "Your plan may also have a list of covered medications called a formulary. Fancy word. Pretty simple concept. It's essentially your insurance plan's list of covered prescription drugs.",
    ],
    keyPoints: [
      'In-network: Doctors and other providers that have an agreement with your insurance plan. You generally pay less for covered care.',
      'Out-of-network: Providers that do not have that agreement. You might pay more, or your insurance might not cover the service at all.',
      'Prescription tiers: Your plan may group medications into different pricing levels. Some medications might cost you very little, while others could cost considerably more.',
    ],
    finePrint:
      "Before choosing a plan, check whether your doctors and medications are covered. A great-looking deductible doesn't mean much if the care you need isn't covered.",
    sourceIds: ['healthcare-gov-plan-types', 'healthcare-gov-uniform-glossary'],
  },
  {
    id: 'medical-bills-eob',
    title: 'Medical bills & explanations of benefits',
    summary: 'Wait, do I actually owe this?',
    paragraphs: [
      "After visiting a doctor, you might get paperwork from your insurance company AND your doctor's office. Before you panic, they're not necessarily asking you to pay twice.",
      'An Explanation of Benefits, or EOB, is a breakdown of how your insurance company handled a claim. It is not a bill.',
      "Think of it as your insurance company's explanation of who is responsible for paying what.",
    ],
    keyPoints: [
      'Provider charge: What your doctor or hospital originally charged.',
      'Allowed amount: The amount your insurance plan recognizes for the covered service.',
      'Insurance payment: What your insurance company paid toward the claim.',
      'Patient responsibility: What the processed claim indicates you may owe, before accounting for payments you have already made.',
    ],
    finePrint:
      "Compare your EOB with your actual medical bill and any payments you've already made. If the numbers don't add up, contact your healthcare provider or insurance company and ask for an explanation.",
    sourceIds: ['cms-explanation-of-benefits', 'healthcare-gov-uniform-glossary'],
  },
]
