import type { packageSummary } from "../api/types/packageSummary";
import { Link } from "react-router-dom";

interface PackageListItemProps {
    pack: packageSummary;
}

export default function PackageListItem({ pack }: PackageListItemProps) {

    const renderedKeywords = (pack.keywords || []).map((keyword) => {
        return <div key={keyword} className='py-1 px-2 text-sm bg-slate-200 rounded'>
            {keyword}
        </div>
     });

    return (
        <div className="border p-4 rounded flex justify-between items-center mb-4 text-left">
            <div className="flex flex-col gap-2">
                <Link to={`/packages/${pack.name}`} className="text-xl font-bold">
                {pack.name}
                </Link>
                <p className="text-sm text-gray-500">
                {pack.description}
                </p>
                <div className="flex gap-2">
                {renderedKeywords}
                </div>
            </div>
            <div className="mr-6">
                <Link to={`/packages/${pack.name}`} className="py-2 px-3 rounded bg-black text-white text-lg hover:bg-gray-600">
                View
                </Link>
            </div>
        </div>
    )

}