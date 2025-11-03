import React, { useState, useCallback } from 'react';
// import { ChevronDown, Globe } from 'lucide-react';

// Data simulating a list of countries with flags (using emojis for simplicity)
const COUNTRY_DATA = [
    { name: "Argentina", code: "AR", flag: "🇦🇷" },
    { name: "Australia", code: "AU", flag: "🇦🇺" },
    { name: "Austria", code: "AT", flag: "🇦🇹" },
    { name: "Belarus", code: "BY", flag: "🇧🇾" },
    { name: "Belgium", code: "BE", flag: "🇧🇪" },
    { name: "Bolivia", code: "BO", flag: "🇧🇴" },
    { name: "Brazil", code: "BR", flag: "🇧🇷" },
    { name: "Canada", code: "CA", flag: "🇨🇦" },
    { name: "Chile", code: "CL", flag: "🇨🇱" },
    { name: "China", code: "CN", flag: "🇨🇳" },
    { name: "Colombia", code: "CO", flag: "🇨🇴" },
    { name: "Costa Rica", code: "CR", flag: "🇨🇷" },
    { name: "Dominican Republic", code: "DO", flag: "🇩🇴" },
    { name: "Ecuador", code: "EC", flag: "🇪🇨" },
    { name: "El Salvador", code: "SV", flag: "🇸🇻" },
    { name: "France", code: "FR", flag: "🇫🇷" },
    { name: "Germany", code: "DE", flag: "🇩🇪" },
    { name: "Guatemala", code: "GT", flag: "🇬🇹" },
    { name: "Honduras", code: "HN", flag: "🇭🇳" },
    { name: "Hong Kong", code: "HK", flag: "🇭🇰" },
    { name: "India", code: "IN", flag: "🇮🇳" },
    { name: "Ireland", code: "IE", flag: "🇮🇪" },
    { name: "Israel", code: "IL", flag: "🇮🇱" },
    { name: "Italy", code: "IT", flag: "🇮🇹" },
    { name: "Japan", code: "JP", flag: "🇯🇵" },
    { name: "Kazakhstan", code: "KZ", flag: "🇰🇿" },
    { name: "Korea", code: "KR", flag: "🇰🇷" },
    { name: "Malaysia", code: "MY", flag: "🇲🇾" },
    { name: "Mexico", code: "MX", flag: "🇲🇽" },
    { name: "Netherlands", code: "NL", flag: "🇳🇱" },
    { name: "New Zealand", code: "NZ", flag: "🇳🇿" },
    { name: "Nicaragua", code: "NI", flag: "🇳🇮" },
    { name: "Panama", code: "PA", flag: "🇵🇦" },
    { name: "Paraguay", code: "PY", flag: "🇵🇾" },
    { name: "Peru", code: "PE", flag: "🇵🇪" },
    { name: "Philippines", code: "PH", flag: "🇵🇭" },
    { name: "Poland", code: "PL", flag: "🇵🇱" },
    { name: "Portugal", code: "PT", flag: "🇵🇹" },
    { name: "Puerto Rico", code: "PR", flag: "🇵🇷" },
    { name: "Singapore", code: "SG", flag: "🇸🇬" },
    { name: "Spain", code: "ES", flag: "🇪🇸" },
    { name: "Switzerland", code: "CH", flag: "🇨🇭" },
    { name: "Taiwan", code: "TW", flag: "🇹🇼" },
    { name: "Turkey", code: "TR", flag: "🇹🇷" },
    { name: "United Kingdom", code: "GB", flag: "🇬🇧" },
    { name: "United States", code: "US", flag: "🇺🇸" },
    { name: "Uruguay", code: "UY", flag: "🇺🇾" },
    { name: "Venezuela", code: "VE", flag: "🇻🇪" },
];

const CountryItem = React.memo(({ country, onSelect }) => {
    return (
        <button
            onClick={() => onSelect(country)}
            className="flex items-center p-2 rounded-lg text-gray-700 hover:bg-blue-50 transition-colors duration-150 w-full text-left"
            aria-label={`Select ${country.name}`}
        >
            <span className="text-xl mr-2">{country.flag}</span>
            <span className="text-sm md:text-base whitespace-nowrap">{country.name}</span>
        </button>
    );
});

// A custom Hook to split the array into columns for the layout
const useColumnSplit = (data, numColumns) => {
    const columns = Array.from({ length: numColumns }, () => []);
    data.forEach((item, index) => {
        columns[index % numColumns].push(item);
    });
    return columns;
};


const CountrySelectorPopup = ({ onSelect, onClose }) => {
    // Determine the number of columns based on screen size (mimicking a grid layout)
    const numColumns = 4;
    const columns = useColumnSplit(COUNTRY_DATA, numColumns);

    const handleItemClick = (country) => {
        onSelect(country);
        onClose();
    };

    return (
        <div className="absolute bottom-full right-0 mb-3 w-screen max-w-4xl p-4 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 transform origin-bottom-right">
            {/* Header for the popup (mimicking the eBay links) */}
            <div className="flex justify-start text-sm text-gray-500 mb-4 border-b pb-2 space-x-6 overflow-x-auto whitespace-nowrap">
                <span className="font-semibold text-gray-700">Sell</span>
                <span className="font-semibold text-gray-700">ebay companies</span>
                <span className="font-semibold text-gray-700">About eBay</span>
                <span className="font-semibold text-gray-700">Help & Contact</span>
                <span className="font-semibold text-gray-700">More Links...</span>
            </div>

            {/* Country Grid - Responsive layout: 2 columns on small, 3 on medium, 4 on large */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2 max-h-96 overflow-y-auto pr-2">
                {columns.map((col, colIndex) => (
                    <div key={colIndex} className="flex flex-col space-y-1">
                        {col.map(country => (
                            <CountryItem
                                key={country.code}
                                country={country}
                                onSelect={handleItemClick}
                            />
                        ))}
                    </div>
                ))}
            </div>

            {/* Footer links (mimicking the bottom section) */}
            <div className="mt-4 pt-3 border-t text-xs text-gray-500 flex flex-col items-end">
                <span>Verified Rights Owner (VeRO) Program</span>
                <span>eCI Licenses</span>
            </div>
        </div>
    );
};

export default function Aapp() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(
        COUNTRY_DATA.find(c => c.code === 'US') // Default to United States
    );

    const toggleDropdown = useCallback(() => {
        setIsDropdownOpen(prev => !prev);
    }, []);

    const handleCountrySelect = useCallback((country) => {
        setSelectedCountry(country);
        setIsDropdownOpen(false); // Close dropdown on selection
    }, []);

    return (
        // The main container to position the dropdown control (fixed/absolute bottom-right)
        <div className="min-h-screen bg-gray-100 p-8 flex justify-center items-center">
            <h1 className="text-2xl font-bold text-gray-800 absolute top-8 left-8">
                Country Selector Demo
            </h1>

            {/* Control button and popup container (fixed to bottom right corner) */}
            <div className="fixed bottom-6 right-6 z-40">
                <div className="relative">
                    {/* The Trigger Button - Mimics the 'United States' box */}
                    <button
                        onClick={toggleDropdown}
                        className="flex items-center bg-white p-3 border border-gray-300 rounded-lg shadow-md hover:bg-gray-50 transition-colors"
                        aria-expanded={isDropdownOpen}
                        aria-controls="country-selector-popup"
                    >
                        {selectedCountry ? (
                            <>
                                <span className="text-xl mr-2">{selectedCountry.flag}</span>
                                <span className="font-semibold text-sm mr-2">{selectedCountry.name}</span>
                            </>
                        ) : (
                            // <Globe className="w-5 h-5 mr-2" />
                            null
                        )}
                        {/* <ChevronDown
                            className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
                                isDropdownOpen ? 'rotate-180' : 'rotate-0'
                            }`}
                        /> */}
                    </button>

                    {/* The Popup/Modal */}
                    {isDropdownOpen && (
                        <CountrySelectorPopup
                            onSelect={handleCountrySelect}
                            onClose={() => setIsDropdownOpen(false)}
                        />
                    )}
                </div>
            </div>

            {/* Optional backdrop for when the dropdown is open */}
            {isDropdownOpen && (
                <div
                    className="fixed inset-0 bg-black opacity-10 z-30"
                    onClick={() => setIsDropdownOpen(false)}
                    aria-hidden="true"
                ></div>
            )}
        </div>
    );
}
