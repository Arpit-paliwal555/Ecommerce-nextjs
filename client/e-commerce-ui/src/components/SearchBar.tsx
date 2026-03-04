import { Home, Search } from "lucide-react";
const SearchBar = () => {
    return (
        <div className="relative">
            <input type="text" className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="Search..." />
            <Search className="lucide lucide-search-icon lucide-search absolute right-3 top-2.5 text-gray-500 md:flex" />
        </div>
    );
}

export default SearchBar;