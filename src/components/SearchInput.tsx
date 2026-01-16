import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { VscSearch } from "react-icons/vsc"

export function SearchInput() {
    const [term, setTerm] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Navigate to the search page with the search term
        // navigate(`/search/?term=${term}`);
        navigate(`/search/?term=${encodeURIComponent(term)}`)
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="relative">
                <div className="absolute inset-y-0 flex items-center pl-3">
                    <VscSearch size={20} className="h-5 w-5 text-gray-500" />
                </div>
            <input
                type="text"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Search packages..."
                className="pl-10 py-2 border border-gray-300 rounded w-full shadow-none"
            />
            </div>
        </form>
        
    );
}