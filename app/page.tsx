import ProductCard from "@/components/ProductCard";
import { Product } from "@/context/CartContext";

// 8 dummy grocery products with Unsplash images
const products: Product[] = [
  {
    id: 1,
    name: "Apple",
    price: 120,
    category: "Fruits",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Banana",
    price: 40,
    category: "Fruits",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Orange",
    price: 80,
    category: "Fruits",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Tomato",
    price: 30,
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "Carrot",
    price: 25,
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Milk",
    price: 60,
    category: "Dairy",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop",
  },
  {
    id: 7,
    name: "Cheese",
    price: 220,
    category: "Dairy",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=300&fit=crop",
  },
  {
    id: 8,
    name: "Potato Chips",
    price: 50,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=400&h=300&fit=crop",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800">Fresh Groceries 🥦</h1>
        <p className="text-gray-500 mt-2">Order fresh produce delivered to your door</p>
      </div>

      {/* Responsive Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
