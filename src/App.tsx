import { EstimateForm } from './components/EstimateForm'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Materials } from './components/Materials'
import { ServiceArea } from './components/ServiceArea'
import { business } from './data'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to main content
      </a>
      <Header />
      <main>
        <Hero />
        <Materials />
        <ServiceArea />
        <EstimateForm />
      </main>
      <Footer />
      <div className="mobile-call">
        <a className="btn btn-light" href={business.phoneHref}>
          Call {business.phoneDisplay}
        </a>
        <a className="btn btn-cedar" href="#estimate">
          Estimate
        </a>
      </div>
    </>
  )
}
