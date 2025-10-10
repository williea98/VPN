import { useState } from 'react'
import { TabNavigation } from '../TabNavigation'

export default function TabNavigationExample() {
  const [activeTab, setActiveTab] = useState('overview')
  
  return (
    <div>
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="p-8">
        <p className="text-muted-foreground">Active tab: {activeTab}</p>
      </div>
    </div>
  )
}
