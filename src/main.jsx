import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import '../fonts/fonts.css'
import Footer from './Footer'
import FaqSection from './FaqSection'
import StudentSuccess from './StudentSuccess'
import TuitionComparison from './TuitionComparison'
import ProgramStructure from './ProgramStructure'
import About from './About'
import CompetitionStructure from './CompetitionStructure'
import ProgramDurationEligibility from './ProgramDurationEligibility'
import HeroBanner from './HeroBanner'
import WhoCan from './WhoCan'
import OtherFee from './OtherFee'
import SubjectAreas from './SubjectAreas'
import RulesRegulations from './RulesRegulations'
import TopSection from './TopSection'
import Online from './Online'
import Form from './Form'
import OrganisingPartners from './OrganisingPartners'
import CallToAction from './CallToAction'



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HeroBanner />
    <TopSection/>
    <About/>
    <SubjectAreas />
    <WhoCan />
    <CompetitionStructure />
  
    <OtherFee/>
    <Form/>
    <Online/>
    <RulesRegulations />
    <OrganisingPartners/>
    <CallToAction/>
    <Footer />
  </React.StrictMode>,
)
