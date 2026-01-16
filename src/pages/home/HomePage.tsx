import type { HomeLoaderResult } from "./homeLoader"
import { useLoaderData } from "react-router-dom"
import { Link } from "react-router-dom";

export default function HomePage() {

  const { featuredPackages } = useLoaderData() as HomeLoaderResult;

  const renderedPackages = featuredPackages.map( (pkg) => {
    return (
      <div key={pkg.name} className="flex flex-col justify-between gap-4 border rounded shadow p-4 m-4">
        <div className="flex flex-col">
          <h2 className="text-2xl font-semibold">{pkg.name}</h2>
          <p className="text-gray-600">{pkg.description}</p>
          <p className="text-sm text-gray-500">{pkg.maintainers.length} Maintainers</p>
        </div>
        <Link to={`/packages/${pkg.name}`} className="border rounded border-gray-900 text-center py-2 font-bold hover:bg-gray-100">View</Link>
      </div>
    )
  });

  return (
    <div className="container py-12 space-y-8">
      <div className="space-y-6 text-center">
        <h1 className="text-4xl font-bold">The NPM Registry</h1>
        <p className="mx-auto max-w-[600px] text-gray-500">
          The package manager for JavaScript and the world's largest software registry.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 items-stretch gap-4">{renderedPackages}</div>
    </div>
    
  )
}