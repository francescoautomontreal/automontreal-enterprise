
export default function CarCard({ car }) {
  return (
    <div className="bg-zinc-900 rounded-3xl overflow-hidden">
      <img
        src={car.image}
        alt={car.model}
        className="w-full h-64 object-cover"
      />

      <div className="p-6">
        <h3 className="text-2xl font-bold text-white">
          {car.brand} {car.model}
        </h3>

        <p className="text-red-500 text-xl mt-2">
          € {car.price}
        </p>
      </div>
    </div>
  )
}
