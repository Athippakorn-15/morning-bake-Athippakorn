function ProductCard({ name, description, price, image }) {
  return (
    <article className="rounded-lg bg-white p-6
                        shadow-sm transition-shadow
                        hover:shadow-md">


      <img src={image} alt={name} className="mb-4 h-48 w-full object-cover" />

      <h3 className="text-xl font-bold text-teal-700">
        {name}
      </h3>

      <p className="mt-3 text-gray-600">
        {description}
      </p>

      <p className="text-2xl font-bold text-teal-700">
        ฿{price.toFixed(2)}
      </p>

    </article>
  )
}

export default ProductCard