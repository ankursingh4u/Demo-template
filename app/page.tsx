import type { Metadata } from 'next'
import { buildClinicConfig } from '@/lib/clinic-config'
import type { SearchParams } from '@/lib/types'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StickyCTA from '@/components/ui/StickyCTA'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import ServicesPreview from '@/components/sections/ServicesPreview'
import GallerySection from '@/components/sections/GallerySection'
import StorySection from '@/components/sections/StorySection'
import MissionSection from '@/components/sections/MissionSection'
import DoctorSection from '@/components/sections/DoctorSection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Testimonials from '@/components/sections/Testimonials'
import BookingCTA from '@/components/sections/BookingCTA'
import LocationSection from '@/components/sections/LocationSection'

interface Props { searchParams: Promise<SearchParams> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const config = buildClinicConfig(params)
  return {
    title: `${config.name} | Trusted Healthcare in ${config.city}`,
    description: `${config.name} — trusted by ${config.patients}+ patients in ${config.city}. Book your appointment instantly on WhatsApp.`,
  }
}

export default async function HomePage({ searchParams }: Props) {
  const params = await searchParams
  const config = buildClinicConfig(params)

  return (
    <>
      <Navbar clinicName={config.name} icon={config.data.icon} waLink={config.waLink} />
      <main>
        <Hero config={config} />
        <TrustBar config={config} />
        <ServicesPreview config={config} />
        <GallerySection config={config} />
        <StorySection config={config} />
        <MissionSection config={config} />
        <DoctorSection config={config} />
        <WhyChooseUs config={config} />
        <Testimonials config={config} />
        <BookingCTA config={config} />
        <LocationSection config={config} />
      </main>
      <Footer config={config} />
      <StickyCTA waLink={config.waLink} callLink={config.callLink} />
    </>
  )
}
