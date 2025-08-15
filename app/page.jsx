import OrbitalSkills from '@/components/orbital-skills'
import About from '@/pages/About'
import Hero from '@/pages/Hero'

const page = () => {
  return (
    <>
    <OrbitalSkills />
    <div className='flex flex-col gap-10'>
      <Hero />
      <About />
    </div>
    </>
  )
}

export default page