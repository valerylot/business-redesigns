import Footer from '@/components/Footer'
import ContactCard from '@/components/ContactCard'
import ContactHero from '@/components/ContactHero'
import ContactMap from '@/components/ContactMap'
import { contactData } from '@/lib/restaurantData'
import ContactBottomSection from '@/components/ContactBottomSection'

const page = () => {
  return (
    <main className="w-full min-h-screen">
      <ContactHero />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-5 w-auto px-6 items-stretch">
        {contactData.map((item) => (
          <ContactCard
            key={item.id}
            {...item}
          />
        ))}
      </div>
      <ContactMap />
      <ContactBottomSection />




    </main>
  )
}

export default page