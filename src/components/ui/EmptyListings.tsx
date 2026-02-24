import { useRouter } from "next/navigation";


interface EmptyListingsProps {
    title:string,
    subtitle:string
    filter?:boolean
}

export default function EmptyListings({ title, subtitle, filter }: EmptyListingsProps) {
    const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center max-w-sm mx-auto">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900">
        {title}
          </h2>
          <p className="my-4 text-gray-600">{subtitle}</p>
          {filter && (
            <button
              className="bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/80"
              onClick={() => router.push("/")}
            >
             Clear Filter
            </button>
          )}
    </div>
  );
}
