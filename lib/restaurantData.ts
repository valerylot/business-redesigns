import { ContactBottomInfo, ContactPageInfo, DrinkMenu, MenuCategory, MenuItem, NavLinks, RestaurantInfo } from "@/types/taqueria"

export const restaurantData: RestaurantInfo = {
        name: "Jaliciense Taqueria",
        address: "13429 E Hwy 88",
        city: "Lockeford",
        phone: "(209) 904-0053",
        days: "Mon-Sun",
        hours: "9:00 am - 11:00 pm"
}


export const navData: NavLinks[] = [
    {
        name: "Home",
        href: "/"
    },
    {
        name: "Menu",
        href: "/menu"
    },
    {
        name: "Contact",
        href: "/contact"
    }
]

export const menuData: MenuCategory[] = [
    {
        id: 1,
        name: "Food",
        items: [
            {
                id: 1,
                name: "Tacos",
                description: "Double corn tortilla, onion, cilantro, lime.",
                price: 3,
                priceUnit: "ea",
                image: "/04-tacos.jpg",
                favorite: true
            },
            {
                id: 2, 
                name: "Tortas",
                description: "Toasted bolillo, beans, avocado, jalapeno.",
                price: 12,
                image: "/02-torta.jpg",
                favorite: true
            },
            {
                id: 3,
                name: "Burritos",
                description: "Rice, beans, carne, salsa roja.",
                price: 12,
                image: "/03-burrito.jpg",
                favorite: true
            },
            {
                id: 4,
                name: "Super Nachos",
                description: "Asada, melted queso, crema, pico.",
                price: 14,
                image: "/o.jpg",
                favorite: true
            },
            {
                id: 5,
                name: "Quesadillas",
                description: "Flour tortilla, Oaxaca cheese, your carne.",
                price: 11,
            },
            {
                id: 6,
                name: "Nachos",
                description: "Chips, queso, beans, jalapenos.",
                price: 10,
                image: "/01-carne-asada-fries.jpg"
            },
            {
                id: 7,
                name: "Sopes",
                description: "Thick masa base, beans, carne, crema, queso fresco.",
                price: 4.50,
                priceUnit: "ea"
            },
            {
                id: 8,
                name: "Pupusas",
                description: "Stuffed masa cakes with curtido and salsa.",
                price: 4,
                priceUnit: "ea"
            },
            {
                id: 9,
                name: "Tamales",
                description: "Chicken or pork. $36 a dozen.",
                price: 3.50,
                priceUnit: "ea"
            }
        ]
    },
    {
        id: 2,
        name: "Carne",
        items: [
            {
                id: 1,
                name: "Asada",
                description: "Grilled, chopped steak"
            },
            {
                id: 2,
                name: "Al Pastor",
                description: "Marinated pork off the trompo"
            },
            {
                id: 3,
                name: "Pollo",
                description: "Grilled chicken"
            },
            {
                id: 4,
                name: "Cabeza",
                description: "Slow-steamed beef"
            },
            {
                id: 5,
                name: "Lengua",
                description: "Tender braised tongue",
                extraCharge: 1
            },
            {
                id: 6,
                name: "Tripa",
                description: "Crispy tripe"
            },
            {
                id: 7,
                name: "Chorizo",
                description: "Spiced pork sausage"
            },
            {
                id: 8,
                name: "Sesos",
                description: "Traditional soft",
                extraCharge: 1
            },
            {
                id: 9,
                name: "Birria",
                description: "Stewed beef, consome",
                extraCharge: 1
            }
        ]
    }
]

export const drinkData: DrinkMenu[] = [
    {
        id: 3,
        name: "Drinks",
        categories: [
            {
                name: "Sodas",
                items: [
                    {
                        id: 1,
                        name: "Coca-Cola",
                        sizes: [
                            {
                                size: "can",
                                price: 2.50
                            },
                            {
                                size: "bottle",
                                price: 3.50
                            }
                        ]
                    },
                    {
                        id: 2,
                        name: "Sidral Mundet",
                        sizes: [
                            {
                                size: "can",
                                price: 2.50
                            },
                            {
                                size: "bottle",
                                price: 3.50
                            }
                        ]
                    },
                    {
                        id: 3,
                        name: "Fanta",
                        sizes: [
                            {
                                size: "can",
                                price: 2.50
                            },
                            {
                                size: "bottle",
                                price: 3.50
                            }
                        ]
                    }
                ]
            },
            {
                name: "Aguas Frescas",
                items: [
                    {
                        id: 1,
                        name: "Horchata",
                        sizes: [
                            {
                                size: "med",
                                price: 4
                            },
                            {
                                size: "lg",
                                price: 6
                            }
                        ]
                    },
                    {
                        id: 2,
                        name: "Jamaica",
                        sizes: [
                            {
                                size: "med",
                                price: 4
                            },
                            {
                                size: "lg",
                                price: 6
                            }
                        ]
                    },
                    {
                        id: 3,
                        name: "Tamarindo",
                        sizes: [
                            {
                                size: "med",
                                price: 4
                            },
                            {
                                size: "lg",
                                price: 6
                            }
                        ]
                    },
                ]
            }
        ]
    }
]

export const contactData: ContactPageInfo[] = [
    {
        id: 1,
        label: "Open",
        title: "Every Day",
        description: "9:00 am - 11:00 pm",
        image: "/Contact-Clock.png"
    },
    {
        id: 2,
        label: "Address",
        title: "13429 E Hwy 88",
        description: "Lockeford, CA 95237",
        linkDesc: "Open in Google Maps",
        href: "https://www.google.com/maps/place/13429+CA-88,+Lockeford,+CA+95237/@38.163036,-121.150958,17z/data=!3m1!4b1!4m6!3m5!1s0x809a9ded81d832a3:0xebf790863872564a!8m2!3d38.163036!4d-121.150958!16s%2Fg%2F11xd16kdds?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
        image: "/Contact-Location.png"
    },
    {
        id: 3,
        label: "Phone",
        title: "(209) 904-0053",
        description: "Call ahead for big orders",
        linkDesc: "Tap to call",
        href: "tel:+12099040053",
        image: "/Contact-Phone.png"
    }
]

export const goodToKnowData: ContactBottomInfo[] = [
    {
        id: 1,
        title: "Walk-Up Window",
        description: "Order at the window or the sidewalk cart.",
        altDesc: "Order at the window or the stainless cart on the sidewalk. Seating is limited."
    },
    {
        id: 2,
        title: "Tamales By The Dozen",
        description: "Call a day ahead for dozens.",
        altDesc: "Call a day ahead for dozens of chicken or pork tamales."
    },
    {
        id: 3,
        title: "Paying",
        description: "Cash and card (confirm wth the restaurant).",
        altDesc: "Cash and card accepted (confirm with the restaurant)."
    }
]