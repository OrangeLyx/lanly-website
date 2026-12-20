import Home from './pages/Home'
import About from './pages/About'
import FoodIndustryApplications from './pages/FoodIndustryApplications'
import FoodOvenDesigns from './pages/FoodOvenDesigns'
import Contact from './pages/Contact'
import Service from './pages/Service'
import FoodOvenDetails from './pages/FoodOvenDetails'
import { ovenDetailsPath } from './data/foodOvenDesigns'
import BagelsBakingOvens from './pages/BagelsBakingOvens'
import IndustrialOvenDesigns from './pages/IndustrialOvenDesigns'

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/about') return <About />
  if (path === '/food-industry') return <FoodIndustryApplications />
  if (path === '/food-oven-designs') return <FoodOvenDesigns />
  if (path === ovenDetailsPath) return <FoodOvenDetails />
  if (path === '/contact-us') return <Contact />
  if (path === '/service') return <Service />
  if (path === '/industrial-oven-designs') return <IndustrialOvenDesigns />
  if (path === '/food-industry/bagels-baking-ovens') return <BagelsBakingOvens />
  return <Home />
}
