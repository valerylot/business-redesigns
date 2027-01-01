export interface DrinkSize{
    size: string;
    price: number;
}

export interface DrinkCategory{
    name: string;
    items: MenuItem[];
}

export interface DrinkMenu{
    id: number;
    name: string;
    categories: DrinkCategory[];
}

export interface MenuItem{
    id: number;
    name: string;
    description?: string;
    price?: number;
    priceUnit?: string;
    image?: string;
    sizes?: DrinkSize[];
    favorite?: boolean;
    extraCharge?: number;
}

export interface MenuCategory{
    id: number;
    name: string;
    items: MenuItem[];
}

export interface RestaurantInfo{
    name: string;
    address: string;
    city: string;
    phone: string;
    days: string;
    hours: string;

}

export interface NavLinks{
    name: string;
    href: string;
}

export interface ContactPageInfo{
    id: number;
    label: string;
    title: string;
    description: string;
    linkDesc?: string;
    href?: string;
    image: string;
}

export interface ContactBottomInfo{
    id: number;
    title: string;
    description: string;
    altDesc: string;
}