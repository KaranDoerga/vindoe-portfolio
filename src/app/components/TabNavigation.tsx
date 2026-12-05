'use client'

import { useState, useEffect } from 'react'
import DeveloperTab from './DeveloperTab'
import BeatsTab from './BeatsTab'
import AboutTab from './AboutTab'
import Header from './Header'
import ThemeToggle from './ThemeToggle'

type TabType = 'developer' | 'beats' | 'about'

export default function TabNavigation() {
  const [activeTab, setActiveTab] = useState<TabType>('about')

  // Handle URL hash on mount and hash changes
  useEffect(() => {
    const getTabFromHash = (): TabType => {
      const hash = window.location.hash.slice(1) as TabType
      if (['developer', 'beats', 'about'].includes(hash)) {
        return hash
      }
      return 'about'
    }

    setActiveTab(getTabFromHash())

    const handleHashChange = () => {
      setActiveTab(getTabFromHash())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleTabClick = (tab: TabType) => {
    setActiveTab(tab)
    window.location.hash = tab
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Mobiel: alleen het logo bovenaan, de tabs staan onderin */}
      <header className="border-b border-gray-800 bg-black md:hidden">
        <div className="relative flex h-16 items-center justify-center">
          <Header />
          <ThemeToggle className="absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </header>

      {/* Desktop: logo links, tabs rechts, de balk blijft bovenaan staan bij scrollen */}
      <header className="sticky top-0 z-40 hidden border-b border-gray-800 bg-black md:block">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Header />
          <div className="flex h-full items-center gap-3">
          <nav aria-label="Hoofdnavigatie" className="flex h-full space-x-2">
            {(
              [
                ['about', 'About Me'],
                ['developer', 'Developer'],
                ['beats', 'Beats'],
              ] as const
            ).map(([tab, label]) => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                aria-current={activeTab === tab ? 'page' : undefined}
                className={`flex h-full cursor-pointer items-center border-b-2 px-4 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'border-red-500 text-red-500'
                    : 'border-transparent text-gray-400 hover:border-gray-600 hover:text-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
          <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Tab Content */}
      <main className="flex-1 pb-32 md:pb-20">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div key={activeTab} className="tab-enter">
            {activeTab === 'developer' && <DeveloperTab />}
            {activeTab === 'beats' && <BeatsTab />}
            {activeTab === 'about' && <AboutTab />}
          </div>

          <p className="mt-16 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Vindoe
          </p>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-12 left-0 right-0 border-t border-gray-200 bg-white md:hidden dark:border-gray-800 dark:bg-gray-950">
        <div className="grid grid-cols-3">
          <button
            onClick={() => handleTabClick('about')}
            className={`flex cursor-pointer flex-col items-center py-3 text-xs font-medium transition-colors ${
              activeTab === 'about'
                ? 'text-red-600'
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <span>About Me</span>
          </button>
          <button
            onClick={() => handleTabClick('developer')}
            className={`flex cursor-pointer flex-col items-center py-3 text-xs font-medium transition-colors ${
              activeTab === 'developer'
                ? 'text-red-600'
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <span>Developer</span>
          </button>
          <button
            onClick={() => handleTabClick('beats')}
            className={`flex cursor-pointer flex-col items-center py-3 text-xs font-medium transition-colors ${
              activeTab === 'beats'
                ? 'text-red-600'
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <span>Beats</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
