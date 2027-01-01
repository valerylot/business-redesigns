import DrinkSection from '@/components/DrinkSection'
import Footer from '@/components/Footer'
import MenuHero from '@/components/MenuHero'
import MenuSection from '@/components/MenuSection'
import MenuTabs from '@/components/MenuTabs'
import { drinkData, menuData } from '@/lib/restaurantData'

const page = () => {
  return (
    <main className="bg-cream">
        <MenuHero />
        <MenuTabs />

      {menuData.map((category) => (
        <MenuSection
          key={category.id}
          category={category}
        />
      ))}

      {drinkData.map((drink) => (
        <DrinkSection
          key={drink.id}
          drink={drink}
        />
      ))}

     <Footer></Footer>
    </main>
  )
}

export default page