import type { SearchLoaderResult } from "./searchLoader";
import { useLoaderData } from "react-router-dom"
import PackageListItem from "../../components/PackageListItem";

export default function SearchPage() {
    const { searchResults } = useLoaderData() as SearchLoaderResult;

    const renderedResults = searchResults.map((result) => {
      return <PackageListItem key={result.name} pack={result} />;
    });

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold mb-4">Search Results</h1>
      <div className="space-y-4 mt-4">
        {renderedResults.length > 0 ? renderedResults : <p>No results found.</p>}
      </div>
    </div>
  )
}