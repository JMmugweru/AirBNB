import ListingCard from "../components/listings/ListingCard";

const listings = [
  {
    id: 1,
    title: "Traditional Riad in the Medina",
    location: "Marrakesh, Morocco",
    image: "/images/image1.jpeg",
    price: 95,
  },
  {
    id: 2,
    title: "Luxury Ocean View Apartment",
    location: "Cape Town, South Africa",
    image: "/images/image2.jpeg",
    price: 180,
  },
  {
    id: 3,
    title: "Cozy Studio Near City Center",
    location: "Lisbon, Portugal",
    image: "/images/image3.jpeg",
    price: 75,
  },
  {
    id: 4,
    title: "Modern Loft with Skyline View",
    location: "New York, USA",
    image: "/images/image4.jpeg",
    price: 220,
  },
  {
    id: 5,
    title: "Beachfront Bungalow",
    location: "Zanzibar, Tanzania",
    image: "/images/image5.jpeg",
    price: 140,
  },
  {
    id: 6,
    title: "Rustic Mountain Cabin",
    location: "Banff, Canada",
    image: "/images/image6.jpeg",
    price: 160,
  },
];

export default function Home() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {listings.map((listing) => {
        return <ListingCard key={listing.id} listing={listing} />;
      })}
    </div>
  );
}
