import './App.css'
import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import ScrollTop from './components/ScrollToTop';


import SGVisionPage from './Pages/SGVisionPage.jsx';
import SGLifePage from './Pages/SGLifePage.jsx';
import SGContactPage from './Pages/SGContactPage.jsx';
import SGCareersWhyPage from './Pages/SGCareersWhyPage.jsx';
import SGLeadershipPage from './Pages/SGLeadershipPage.jsx';
import SGGovernancePage from './Pages/SGGovernancePage.jsx';
import SGProgrammesPage from './Pages/SGProgrammesPage.jsx';
import SGImpactPage from './Pages/SGImpactPage.jsx';
import SGInsightsPage from './Pages/SGInsightsPage.jsx';
import SGPartnerPage from './Pages/SGPartnerPage.jsx';
function App() {

  return (
    <ScrollTop>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/SGVisionPage' element={<SGVisionPage />} />
        {/* <Route path='/SGLifePage' element={<SGLifePage />} /> */}
        <Route path='/SGContactPage' element={<SGContactPage />} />
        <Route path='/SGCareersWhyPage' element={<SGCareersWhyPage />} />
        <Route path='/SGLeadershipPage' element={<SGLeadershipPage />} />
        <Route path='/SGGovernancePage' element={<SGGovernancePage />} />
        <Route path='/SGProgrammesPage' element={<SGProgrammesPage />} />
        <Route path='/SGImpactPage' element={<SGImpactPage />} />
        <Route path='/SGInsightsPage' element={<SGInsightsPage />} />
        <Route path='/SGPartnerPage' element={<SGPartnerPage />} />

      </Routes>
    </ScrollTop>

  )
}

export default App