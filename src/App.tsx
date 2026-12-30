import SiteHeader from './components/SiteHeader'
import Hero from './sections/Hero'
import TypeSpecimen from './dev/TypeSpecimen'

function App() {
  // Developer-only page: open the site with #specimen at the end to see the type roles.
  if (window.location.hash === '#specimen') {
    return <TypeSpecimen />
  }

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
      </main>
    </>
  )
}

export default App