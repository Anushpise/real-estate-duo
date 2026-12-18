import React, { useMemo, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { ServicesSection } from './components/ServicesSection'
import { FeaturedProperties } from './components/FeaturedProperties'
import { TestimonialsSection } from './components/TestimonialsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { PropertyModal } from './components/PropertyModal'
import {
  BUDGET_RANGES,
  PROPERTIES,
  PROPERTY_TYPES,
  PropertyCategory,
  PropertyItem,
} from './data/content'

export const App: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState('All Locations')
  const [selectedType, setSelectedType] = useState<'All Types' | PropertyCategory>('All Types')
  const [selectedBudget, setSelectedBudget] = useState(BUDGET_RANGES[0].label)
  const [activeProperty, setActiveProperty] = useState<PropertyItem | null>(null)

  const filteredProperties = useMemo(() => {
    const budgetObj =
      BUDGET_RANGES.find((b) => b.label === selectedBudget) ?? BUDGET_RANGES[0]

    return PROPERTIES.filter((p) => {
      const matchLoc =
        selectedLocation === 'All Locations' || p.areaZone === selectedLocation
      const matchType =
        selectedType === 'All Types' || p.category === selectedType
      const matchBudget =
        p.priceValueLakhs >= budgetObj.min && p.priceValueLakhs <= budgetObj.max
      return matchLoc && matchType && matchBudget
    })
  }, [selectedLocation, selectedType, selectedBudget])

  const hasActiveFilter =
    selectedLocation !== 'All Locations' ||
    selectedType !== 'All Types' ||
    selectedBudget !== BUDGET_RANGES[0].label

  const activeFilterLabel = [
    selectedLocation !== 'All Locations' ? selectedLocation : null,
    selectedType !== 'All Types' ? selectedType : null,
    selectedBudget !== BUDGET_RANGES[0].label ? selectedBudget : null,
  ]
    .filter(Boolean)
    .join(' · ')

  const scrollToProperties = () => {
    const el = document.querySelector('#properties')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSelectService = (serviceTitle: string) => {
    const matched = PROPERTY_TYPES.find((t) => t === serviceTitle)
    if (matched) {
      setSelectedType(matched)
      scrollToProperties()
    } else {
      const el = document.querySelector('#contact')
      el?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleResetFilters = () => {
    setSelectedLocation('All Locations')
    setSelectedType('All Types')
    setSelectedBudget(BUDGET_RANGES[0].label)
  }

  const handleEnquire = () => {
    setActiveProperty(null)
    const el = document.querySelector('#contact')
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#F6F1EA] text-[#1D2D25]">
      <Navbar />
      <main>
        <Hero
          selectedLocation={selectedLocation}
          selectedType={selectedType}
          selectedBudget={selectedBudget}
          onLocationChange={setSelectedLocation}
          onTypeChange={setSelectedType}
          onBudgetChange={setSelectedBudget}
          onSearch={scrollToProperties}
        />
        <AboutSection />
        <ServicesSection onSelectCategory={handleSelectService} />
        <FeaturedProperties
          properties={filteredProperties}
          hasActiveFilter={hasActiveFilter}
          activeFilterLabel={activeFilterLabel}
          onResetFilters={handleResetFilters}
          onSelectProperty={setActiveProperty}
        />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <PropertyModal
        property={activeProperty}
        onClose={() => setActiveProperty(null)}
        onEnquire={handleEnquire}
      />
    </div>
  )
}

export default App
