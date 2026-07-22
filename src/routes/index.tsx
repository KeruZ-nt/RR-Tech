import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import { Hero } from '../components/Hero'
import { Banner } from '../components/Banner'
import { Stats } from '../components/Stats'
import { Services } from '../components/Services'
import { About } from '../components/About'
import { Promesa } from '../components/Promesa'
import { Values } from '../components/Values'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  // Force clean URL and scroll to top on every reload
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-rr-navy-dark">
      <Hero />
      <Services />
      <Stats />
      <Banner />
      <About />
      <Promesa />
      <Values />
    </div>
  )
}
