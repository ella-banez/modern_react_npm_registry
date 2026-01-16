import type { DetailsLoaderResult } from "./detailsLoader"
import { useLoaderData } from "react-router-dom"

export default function DetailsPage() {

  const {details} = useLoaderData() as DetailsLoaderResult;

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold my-4">
      {details.name}
      </h1>

      <div className="text-lg font-bold">
        <h3>Description</h3>
      </div>
      <div className="p-3 bg-gray-200 rounded">
        {details.description}
      </div>

      <div className="text-lg font-bold">
        <h3>License</h3>
      </div>
      <div className="p-3 bg-gray-200 rounded">
        {details.license}
      </div>

      <div className="text-lg font-bold">
        <h3>Author</h3>
      </div>
      <div className="p-3 bg-gray-200 rounded">
        {details.author?.name} {details.author?.email}
      </div>

      <div className="text-lg font-bold">
        <h3>Maintainers</h3>
      </div>
      <div className="p-3 bg-gray-200 rounded">
        {details.maintainers.map((maintainer) => (
          <div key={maintainer.email}>
            {maintainer.name} - {maintainer.email}
          </div>
        ))}
      </div>

      <div className="text-lg font-bold">
        <h3>Keywords</h3>
      </div>
      <div className="p-3 bg-gray-200 rounded">
        {details.keywords?.map((keyword) => (
          <div key={keyword}>
            {keyword}
          </div>
        ))}
      </div>
    </div>
  )
}