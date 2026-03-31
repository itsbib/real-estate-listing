import { getListingById } from "@/lib/api";

interface Agent {
  name: string;

  //other keys
}

interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  suburb: string;
  propertyType: string;
  agent: Agent;
  internalNotes?: string;
}

interface ListingPageProps {
  params: Promise<{ id: string }>;
  searchParams?: { isAdmin?: string };
}

export default async function ListingDetail({
  params,
  searchParams,
}: ListingPageProps) {
  const { id } = await params;

  const resolvedSearchParams = await searchParams;

  const isAdmin = resolvedSearchParams?.isAdmin === "true";

  const listing: Listing | null = await getListingById(id, isAdmin);

  if (!listing) {
    return <p className="text-center text-gray-500 mt-10">Listing not found</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{listing.title}</h1>
      <p className="mb-2">{listing.description}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <p>
          <span className="font-semibold">Price:</span> Rs.{listing.price}
        </p>
        <p>
          <span className="font-semibold">Bedrooms:</span> {listing.bedrooms}
        </p>
        <p>
          <span className="font-semibold">Bathrooms:</span> {listing.bathrooms}
        </p>
        <p>
          <span className="font-semibold">Suburb:</span> {listing.suburb}
        </p>
        <p>
          <span className="font-semibold">Property Type:</span>{" "}
          {listing.propertyType}
        </p>
        <p>
          <span className="font-semibold">Agent:</span> {listing.agent.name}
        </p>

        {isAdmin && listing.internalNotes && (
          <p className="text-red-500 col-span-1 sm:col-span-2">
            <span className="font-semibold">Internal Notes:</span>{" "}
            {listing.internalNotes}
          </p>
        )}
      </div>

      <a
        href={`/`}
        className="inline-block mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        Back to Search
      </a>
    </div>
  );
}
