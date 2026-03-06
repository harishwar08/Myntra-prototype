import { useState } from 'react'
import StatusBar from '../components/StatusBar'
import LocationRow from '../components/LocationRow'
import SearchRow from '../components/SearchRow'
import TabsBar from '../components/TabsBar'
import CategoryStrip from '../components/CategoryStrip'
import BrandCards from '../components/BrandCards'
import FeaturedBrands from '../components/FeaturedBrands'

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('All')
  const [activeCategory, setActiveCategory] = useState('Fashion')

  return (
    <>
      <StatusBar />
      <LocationRow />
      <SearchRow />
      <TabsBar activeTab={activeTab} setActiveTab={setActiveTab} />
      <CategoryStrip activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <BrandCards />
      <FeaturedBrands />
    </>
  )
}
