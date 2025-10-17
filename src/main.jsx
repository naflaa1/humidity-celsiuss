import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TemperatureCalculator from './humidity'
import DarkLightToggleButtons from './themetoggle'
import MenuWithHeading from './menu'


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <MenuWithHeading/>
    <DarkLightToggleButtons/> 
    <TemperatureCalculator/>
    
   
  
</StrictMode>
)
