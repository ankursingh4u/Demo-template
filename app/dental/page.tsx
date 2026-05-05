import type { Metadata } from 'next'
import { buildClinicConfig } from '@/lib/clinic-config'
import type { SearchParams } from '@/lib/types'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StickyCTA from '@/components/ui/StickyCTA'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import ServicesPreview from '@/components/sections/ServicesPreview'
import DoctorSection from '@/components/sections/DoctorSection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Testimonials from '@/components/sections/Testimonials'
import GallerySection from '@/components/sections/GallerySection'
import BookingCTA from '@/components/sections/BookingCTA'
import LocationSection from '@/components/sections/LocationSection'

interface Props { searchParams: Promise<SearchParams> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const config = buildClinicConfig(params, 'dental')
  return {
    title: `Best Dental Clinic in ${config.city} | ${config.name}`,
    description: `Top-rated dental clinic in ${config.city}. Expert dentists, affordable pricing, and instant WhatsApp booking.`,
  }
}

export default async function DentalPage({ searchParams }: Props) {
  const params = await searchParams
  const config = buildClinicConfig(params, 'dental')
  return (
    <>
      <Navbar clinicName={config.name} icon={config.data.icon} waLink={config.waLink} />
      <main>
        <Hero config={config} />
        <TrustBar config={config} />
        <ServicesPreview config={config} />
        <GallerySection config={config} />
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

