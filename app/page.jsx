import OrbitalSkills from '@/components/orbital-skills'
import About from '@/pages/About'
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
    </div>
    </>
  )
}

export default page