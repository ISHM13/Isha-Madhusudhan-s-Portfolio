/**
 * Dark Vault Homepage: Hero Section + All Item overview cards
 * 
 * TODO: Pagination
 */

import { useState } from 'react';
import ItemCard from '../components/ItemCard';
import ItemDetails from './ItemDetails';


export default function MarketHome({items}) {

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(items.length / itemsPerPage);

    const [selectedItem, setSelectedItem] = useState(null);
    if (selectedItem) {
        return (
            <ItemDetails
                item={selectedItem}
                setCurrentPage={() => setSelectedItem(null)}
            />
        );
    }

    return (
        <div className= "min-h-screen font overflow-y-scroll overflow-x-clip">
                {/* Top Banner (verified sellers only) */}
                <div className="top-banner max-w-auto mx-auto">
                    
                    {/* TODO: make this badge a button --> verified item */}
                    <div className="green-badge-box flex items-left gap-1">
                        <span>✓</span>
                        <span>Verified</span>
                    </div>

                    <span className="text-[#71717B] text-[12px]">*** VERIFIED SELLERS ONLY *** 100% ANONYMOUS *** NO TRACKING *** FAST SHIPPING WORLDWIDE ***</span>

                    {/* TODO: make this badge a button --> verified item */}
                    <div className="red-badge-box flex items-left gap-1">
                        <span>Hot</span>
                    </div>
                </div>
            

                {/* Main Page header: */}
                <div className="w-auto h-[204px] border border-[#27272A] bg-[#18181B] overflow-x-clip mt-8 mx-8">
                    <header className="p-8 pt-12 overflow-clip">
                    
                        <h1 className="text-5xl font-bold tracking-tighter text-white mb-2">
                            THE DARK VAULT <span className="text-00C950]">.</span>
                        </h1>

                        <p className="flex items-center gap-2 text-[11px] text-[#71717B] tracking-widest uppercase">
                            <span>Stolen Goods</span>
                            <span className="text-[#3F3F46]">•</span>
                            <span>No Questions Asked</span>
                            <span className="text-[#3F3F46]">•</span>
                            <span className="text-[#71717B]">Crypto Only</span>
                        </p>

                        {/* Badges: */}
                        <div className="flex items-left gap-x-2">
                            <div className="gray-badge-box flex items-center gap-1 max-w-auto max-h-[30px] mt-5 p-2">
                                <span>✓</span>
                                <span>Secure</span>
                            </div>

                            <div className="gray-badge-box flex items-center gap-1 max-w-auto max-h-[30px] mt-5 p-2">
                                <span>✓</span>
                                <span>Instant</span>
                            </div>

                            <div className="green-badge-box flex items-center gap-1 max-w-auto max-h-[30px] mt-5 p-2">
                                <span>✓</span>
                                <span>3,847 online</span>
                            </div>
                        </div>

                    </header>
                </div>

                {/* Alert Banner: */}
                <div className="bg-[#460809] text-[#FF6467] text-center py-2 text-sm mt-8 mx-8">
                    ★ LIMITED TIME OFFERS ★ BUY NOW ★ ANONYMOUS PAYMENT ★ WORLDWIDE SHIPPING ★
                </div>

                {/* Grid of Items */}
                <main className="p-8 grid grid-cols-1 md:grid-cols-4 gap 2">
                    {currentItems.map((singleItem) => (
                        <ItemCard 
                            key={singleItem.id} 
                            item={singleItem}
                            onViewDetails={() => setSelectedItem(singleItem)}
                        />
                    ))}
                </main>

                {/* More Options (next buttons) */}
                <div className="flex justify-center items-center flex-row gap-x-4 mb-8">
                    <button 
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                        className={`${currentPage === 1 ? 'button-not-available' : 'next-options-button'} items-center m-2`}
                    >
                        {'<'} Prev
                    </button>

                    {/* Dynamic Page Numbers */}
                    {[...Array(totalPages)].map((_, index) => (
                        <button
                            key={index + 1}
                            onClick={() => setCurrentPage(index + 1)}
                            className={`next-options-button items-center ${currentPage === index + 1 ? 'border-white text-white' : ''}`}
                        >
                            {index + 1}
                        </button>
                    ))}

                    <button 
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                        className={`${currentPage === totalPages ? 'button-not-available' : 'next-options-button'} items-center m-2`}
                    >
                        Next {'>'}
                    </button>
                </div>

                
                {/* Footer */}
                <footer className="bg-[#18181B] border border-[#27272A] mt-8 mx-8 place-items-center p-8">
                    {/* Badges: */}
                        <div className="flex items-center gap-x-2">
                            <div className="gray-badge-box flex items-center gap-1 w-auto h-auto mt-5 p-2">
                                <span>Legit</span>
                            </div>

                            <div className="gray-badge-box flex items-center gap-1 w-auto h-auto mt-5 p-2">
                                <span>Trusted</span>
                            </div>

                            <div className="gray-badge-box flex items-center gap-1 w-auto h-auto mt-5 p-2">
                                <span>Verified</span>
                            </div>
                        </div>

                </footer>
        </div>
    );
}