import OrbitalSkills from '@/components/orbital-skills'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import Experience from '@/pages/Experience'
import Hero from '@/pages/Hero'
import Work from '@/pages/Work'

const page = () => {
  return (
    <>
    <OrbitalSkills />
    <div className='flex flex-col gap-10'>
      <Hero />
      <About />
      <Work />
      <Experience />
      <Contact />
    </div>
    </>
  )
}

export default page