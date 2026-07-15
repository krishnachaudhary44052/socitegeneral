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
function App() {

  return (
    <ScrollTop>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/SGVisionPage' element={<SGVisionPage />} />
        <Route path='/SGLifePage' element={<SGLifePage />} />
        <Route path='/SGContactPage' element={<SGContactPage />} />
        <Route path='/SGCareersWhyPage' element={<SGCareersWhyPage />} />

      </Routes>
    </ScrollTop>

  )
}

export default App