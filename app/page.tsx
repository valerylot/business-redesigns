import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { restaurantData } from "../lib/restaurantData";
import MenuItemCard from "@/components/MenuItemCard";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { menuData } from "../lib/restaurantData";
import Link from "next/link";


const favorites = menuData[0]
 



export default function Home() {
  return (
    <main className="bg-cream">
      <div className="bg-">
      <Image
        src="/Sunny Jalicience Taqueria Corner.png"
        alt="Jaliciense store front"
        width={100}
        height={100}
        className="w-full"
      >
      
      </Image>
      <div className="grid grid-cols-6 bg-sol border-b-2 border-b-ink font-extrabold text-2xl">
        <p>FRESH HOT TAMALES</p>
        <p>TACOS</p>
        <p>TRADICION</p>
        <p>COMUNIDAD</p>
        <p>AL PASTOR</p>
        <p>TORTAS</p>
      </div>
      <Image
       src="/Icon.png"
       alt="sun rays"
       width={100}
       height={100}
      
       className="w-full"
      
      >

      </Image>
      </div>
      <h2 className="text-chile font-extrabold text-6xl text-center mt-10">OUR FAVORITES</h2>
      <p className="text-center font-script text-2xl">lo que mas piden</p>

      <div className="grid grid-cols-4">
        <div className="bg-white w-50 h-100">
         <Image
         
         src="/01-carne-asada-fries.jpg"
         alt="Super Nachos"
         width={100}
         height={100}
         className="w-50 h-50"
         >

         </Image>
         <div className="flex flex-cols-2 gap-10">
         <h1>{favorites.items[3].name}</h1>
         <p>${favorites.items[3].price}</p>
         </div>
         <p>{favorites.items[3].description}</p>
         </div>
        <div className="bg-white w-50 h-100">
         <Image
         
         src="/01-carne-asada-fries.jpg"
         alt="Super Nachos"
         width={100}
         height={100}
         className="w-50 h-50"
         >

         </Image>
         <div className="flex flex-cols-2 gap-10">
         <h1>{favorites.items[1].name}</h1>
         <p>${favorites.items[1].price}</p>
         </div>
         <p>{favorites.items[1].description}</p>
         </div>
        <div className="bg-white w-50 h-100">
         <Image
         
         src="/01-carne-asada-fries.jpg"
         alt="Super Nachos"
         width={100}
         height={100}
         className="w-50 h-50"
         >

         </Image>
         <div className="flex flex-cols-2 gap-10">
         <h1>{favorites.items[2].name}</h1>
         <p>${favorites.items[2].price}</p>
         </div>
         <p>{favorites.items[2].description}</p>
         </div>
        <div className="bg-white w-50 h-100">
         <Image
         
         src="/01-carne-asada-fries.jpg"
         alt="Super Nachos"
         width={100}
         height={100}
         className="w-50 h-50"
         >

         </Image>
         <div className="flex flex-cols-2 gap-10">
         <h1>{favorites.items[0].name}</h1>
         <p>${favorites.items[0].price} each</p>
         </div>
         <p>{favorites.items[0].description}</p>
         </div>
      </div>
      <Link href="/menu"><p className="text-chile underline font-bold text-center mt-30">See the full menu</p></Link>


      <section>
        <div  className="bg-muted-ink w-full h-100">
        <div className="grid grid-cols-2 justify-around">
          <h1 className="text-chile"><span className="text-ink">HOW TO</span>ORDER</h1>
          <p className="">No app, no account. Walk up to the window on the highway and order, the way a taqueria should work.</p>
        </div>
        <div className="grid grid-cols-3">
          <div>
            <h1>1</h1>
            <h2>PICK YOUR DISH</h2>
            <p>Tacos, a burrito, a torta, sopes, pupusas, or a plate of super nachos</p>
          </div>
          <div>
            <h1>2</h1>
            <h2>PICK YOUR CARNE</h2>
            <p>Asada, al pastor, pollo, cabeza, lengua, birria, and more</p>
          </div>
          <div>
            <h1>3</h1>
            <h2>WALK UP OR CALL</h2>
            <p>Order at the window or call ahead: (209)904-0053</p>
          </div>
        </div>
        </div>
      </section>
      <section>
        <div>
        <Image
        src="/06-al-pastor.jpg"
        alt="al pastor"
        width={100}
        height={100}
        
        >

        </Image>
        <p>off the trompo</p>
        <Image
        src="/06-al-pastor.jpg"
        alt="al pastor"
        width={100}
        height={100}
        
        >

        </Image>
        <div>
          <h1>House Specialty</h1>
          <h2>AL PASTOR OFF THE TROMPO</h2>
          <p>Marinated pork stacked on the spit and carved to order, the way it's done in Jalisco. Get it in a taco, a burrito, a torta, or pick any carne below.</p>
          <div>
            <p>Asada</p>
            <p>Al Pastor</p>
            <p>Pollo</p>
            <p>Cabeza</p>
            <p>Lengua</p>
            <p>Tripa</p>
            <p>Chorizo</p>
            <p>Sesos</p>
            <p>Birria</p>
          </div>
        </div>
        </div>
      </section>
      <section>
      <div className="bg-chile">
       <div>
        <h1>AS SEEN ON THE SIDEWALK SIGN</h1>
        <h2>FRESH HOT TAMALES</h2>
        <p>Chicken or pork, full of juicy meat and never dry. Grab one at the window or call ahead for a dozen.</p>
        <h1>$3.50 EA - $36 DOZEN</h1>
        <Button>Call to order a dozen</Button>
       </div>
       <Image
       src="/Sunny Jalicience Taqueria Corner.png"
       alt="store front"
       width={100}
       height={100}
       
       
       >

       </Image>
      </div>
      </section>
      <section>
       <h1>WHAT PEOPLE SAY</h1>
       <div>
        <div>
          <h1>FIVE STARS</h1>
          <h2>"THE BEST TACO SPOT IN LOCKEFORD."</h2>
          <p>-- Yelp reviewer (paraphrased)</p>
        </div>
        <div>
          <h1>FIVE STARS</h1>
          <h2>"TAMALES ARE FULL OF JUICY MEAT, NEVER DRY."</h2>
          <p>-- Yelp reviewer (paraphrased)</p>
        </div>
        <div>
          <h1>FIVE STARS</h1>
          <h2>"FAST, FRIENDLY, AND YOU CAN TASTE THAT IT'S HOMEMADE"</h2>
          <p>-- Yelp reviewer (paraphrased)</p>
        </div>
       </div>
      </section>
       
      <div className="bg-ink mt-500 p-10">
        <div>
          <div className="grid grid-cols-4">
            <p className="text-sol ml-10">Hours</p>
            <p className="text-sol ml-70">Address</p>
            <p className="text-sol ml-120">Phone</p>
            <Button className={"bg-chile w-40 ml-70 border rounded-full"}>Get Directions</Button>
            </div>
          <div className="grid grid-cols-3">
            <p className="text-white font-bold text-4xl">Open Daily</p>
            <p className="text-white font-bold text-4xl">{restaurantData.address}</p>
            <p className="text-white font-bold text-4xl">{restaurantData.phone}</p>
          </div>
          <div className="grid grid-cols-3">
            <p className="text-white">{restaurantData.hours}</p>
            <p className="text-white">Lockeford,CA 95237</p>
            <p className="text-white">Call ahead for a dozen tamales</p>
          </div>
        </div>
      </div>
    </main>
  );
}
