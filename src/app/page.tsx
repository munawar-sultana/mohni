// src/app/page.tsx
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-orange-50 text-center p-6">
      <h1 className="text-5xl font-extrabold text-orange-600 mb-4">
        FoodBazaar
      </h1>

      {/* Banner / Front Image */}
      <div className="mb-6">
        <Image
          src="/food.jpg" // اپنی image کا نام public فولڈر میں رکھیں
          alt="FoodBazaar Banner"
          width={400}
          height={250}
          className="rounded-xl shadow-lg"
        />
      </div>

      <p className="text-lg text-gray-700 max-w-xl">
        Welcome to FoodBazaar — your favorite place for fresh, delicious, and
        healthy food.  
        Explore tasty deals and order with just a click!
      </p>

      <button className="mt-6 px-6 py-3 bg-orange-500 text-white rounded-xl shadow hover:bg-orange-600">
        Order Now
      </button>
    </main>
  );
}
