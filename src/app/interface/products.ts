export interface Products {
    id: number
    title: string
    price: number
    description: string
    category: string
    image: string
    selected?: boolean; // Added for selection tracking
}
