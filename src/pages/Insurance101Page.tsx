import EducationHero from '../components/education/EducationHero'
import SectionNavigation from '../components/education/SectionNavigation'
import InsuranceBasics from '../components/education/InsuranceBasics'
import CostExample from '../components/education/CostExample'
import InsuranceCoverage from '../components/education/InsuranceCoverage'
import Glossary from '../components/education/Glossary'
import FrequentlyAskedQuestions from '../components/education/FrequentlyAskedQuestions'
import CalculatorCTA from '../components/education/CalculatorCTA'

function Insurance101Page() {
  return (
    <>
      <EducationHero />
      <SectionNavigation />
      <InsuranceBasics />
      <CostExample />
      <InsuranceCoverage />
      <Glossary />
      <FrequentlyAskedQuestions />
      <CalculatorCTA />
    </>
  )
}

export default Insurance101Page
