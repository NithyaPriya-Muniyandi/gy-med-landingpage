import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import '../fonts/fonts.css'
import Footer from './Footer'
import FaqSection from './FaqSection'
import StudentSuccess from './StudentSuccess'
import TuitionComparison from './TuitionComparison'
import ProgramStructure from './ProgramStructure'
import WhyChooseTexila from './WhyChooseTexila'
import ExcellenceEducation from './ExcellenceEducation'
import ProgramDurationEligibility from './ProgramDurationEligibility'
import HeroBanner from './HeroBanner'


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HeroBanner />  
    <ProgramDurationEligibility />
    <ExcellenceEducation />
    <WhyChooseTexila />
    <ProgramStructure />
    <TuitionComparison />
    <StudentSuccess />
    <FaqSection />
    <Footer />
  </React.StrictMode>,
)
