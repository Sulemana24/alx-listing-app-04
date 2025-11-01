export default function PropertyCard({ property }) {
  return (
    <div className="border p-4 rounded-lg shadow-md hover:shadow-lg transition">
      <img
        src={property.image}
        alt={property.title}
        className="w-full h-48 object-cover rounded-md"
      />
      <h3 className="text-lg font-semibold mt-2">{property.title}</h3>
      <p className="text-gray-600">{property.location}</p>
      <p className="font-bold mt-2">${property.price_per_night}/night</p>
    </div>
  );
}
