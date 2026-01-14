/* Item Details (expanded page with transaction information) */

/**
 * To do:
    * Limited time offer banner at the very top
    * Pagination (back button to homepage)
    * Warning: this many ppl viewing the page banner (red banner can be reused)
    * Large picture (left)
    * Review Boxes (left)
    * Item Name
    * Badges (hot, verified, trusted)
    * price
    * seller
    * in stock
    * secure, instant, rated badges
    * Buy Now CTA
 */

import { useState } from 'react';

export default function ItemDetails({item, setCurrentPage}) {

    const [isOverlayOpen, setIsOverlayOpen] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const {
        id,
        item_name, 
        item_price,
        item_photo_url,
        item_description,
        item_stock,
        seller_username,
        seller_country,
        seller_city
    } = item

    return (
         <div className= "min-h-screen min-w-screen font overflow-y-scroll overflow-x-hidden">

            {/* Top Banner */}
            <div className="top-banner max-w-auto mx-auto">
                <span className="text-[#71717B] text-[12px]"> ★ </span>
                <span className="text-[#71717B] text-[12px] uppercase"> Limited Time Offer </span>
                <span className="text-[#71717B] text-[12px]"> ★ </span>
                <span className="text-[#71717B] text-[12px] uppercase"> Act Fast </span>
                <span className="text-[#71717B] text-[12px]"> ★ </span>
                <span className="text-[#71717B] text-[12px] uppercase"> Only {item_stock} left </span>
            </div>

            {/* Pagination (back button to homepage) */}
            <button 
                className="next-options-button uppercase my-8 mx-12"
                onClick={() => setCurrentPage('MarketHome')}
            >
                {'<'} Back to Deals
            </button>

            {/* Warning: this many ppl viewing the page banner */}
            <div className="bg-[#460809] text-[#FF6467] text-center uppercase py-4 text-sm mx-12">
                    ⚠️ Warning: 47 people viewing this right now ⚠️
            </div>

            {/** Need to split into 2 columns: 
                * Left: Large picture + Review Box
                * Right: Item Info, Badges (hot, verified, trusted), CTA (Buy Now), etc
             */}

            <div className="flex flex-row my-2 mx-8 gap-[32px] place-items-start">

                {/* Left Column: */}

                <div className="w-auto flex flex-col justify-evenly gap-2 place-content-start">

                    <img
                        src={item_photo_url}
                        alt={item_name}
                        className="w-[542px] h-[542px] border border-[#27272A] m-4"
                    />

                    <div className="w-[544px] h-auto bg-[#18181B] border border-[#27272A] flex-row items-left gap-[8px] p-4 m-4">

                        <div className="text-[#9F9FA9] font-[IBM Plex Mono] [12px] uppercase">
                            ⭐️⭐️⭐️⭐️⭐️ 4.9/5.0 (2,847 Reviews)
                        </div>

                        <div className="text-[#9F9FA9] font-[IBM Plex Mono] [12px]">
                            "Best seller ever!!! Fast shipping no problems!!!!" - Anonymous_Buyer_88
                        </div>

                    </div>

                </div>

                {/* Right Column: */}

                <div className="w-auto flex flex-col gap-4 my-4 place-content-center">

                    {/* Item Header */}
                    <div className="w-[544px] h-auto flex flex-col gap-2 bg-[#18181B] border border-[#27272A] p-4">
                        <h1 className="text-white text-[24px] font-bold uppercase">
                            {item_name}
                        </h1>
                        <div className="text-[#FF6467] text-2xl font-bold">
                            ${item_price?.toLocaleString()}
                        </div>
                        
                        {/* Badges Section */}
                        <div className="flex gap-2 py-4 border-y border-[#27272A]">
                            <div className="red-badge-box px-2 py-1 text-[10px]">HOT</div>
                            <div className="green-badge-box px-2 py-1 text-[10px]">VERIFIED</div>
                            <div className="gray-badge-box px-2 py-1 text-[10px]">TRUSTED</div>
                        </div>
                    </div>

                    {/* Price + Info Box */}
                    <div className="bg-[#18181B] border border-[#27272A] p-4 flex flex-col w-[544px] h-auto gap-auto">

                        <div className="flex flex-row gap-64">
                            <div className="text-[#71717B] font-[14px] my-4 mx-6 uppercase">
                            Price
                            </div>

                            <div className="flex flex-col gap-1 place-items-end">
                                
                                <div className="text-[#FF6467] text-[30px] w-auto black uppercase">
                                    ${item_price}
                                </div>

                                <div className="text-[#52525C] w-auto font-[12px] uppercase">
                                    Lowest on market
                                </div>

                            </div>
                        </div>

                        <div className="w-[494] h-auto inner-black-box flex flex-col m-4 p-4">

                            <div className="text-[#52525C] font-[12px] uppercase my-2 mx-6">
                                Seller:
                            </div>

                            <div className="text-[#D4D4D8] font-[14px] my-2">
                                👤 {seller_username}
                            </div>

                            <div className="text-[#F0B100] font-[12px] uppercase my-2 mx-6">
                                ⭐️⭐️⭐️⭐️⭐️ 100% Positive
                            </div>

                        </div>

                        <div className="w-[494] h-auto inner-black-box flex flex-col m-4 p-4">

                            <div className="text-[#52525C] font-[12px] uppercase my-2 mx-6">
                                Ships From:
                            </div>

                            <div className="text-[#D4D4D8] font-[14px] my-2">
                                📍 {seller_city}, {seller_country}
                            </div>

                        </div>

                        <div className="w-[494] h-auto inner-black-box flex flex-col m-4 p-4">

                            <div className="text-[#52525C] font-[12px] uppercase my-2 mx-6">
                                In Stock:
                            </div>

                            <div className="text-[#FF6467] font-[14px] black uppercase my-2">
                                📦 Only {item_stock} left
                            </div>

                        </div>

                        <div className="flex flex-row gap-2 place-content-center">

                           <div className="gray-badge-box flex flex-col items-center gap-1 w-[159.3px] h-[58px] mt-5 p-2">
                                <span>🔑</span>
                                <span>Secure</span>
                            </div>

                            <div className="gray-badge-box flex flex-col items-center gap-1 w-[159.3px] h-[58px] mt-5 p-2">
                                <span>⚡️</span>
                                <span>Instant</span>
                            </div>

                            <div className="gray-badge-box flex flex-col items-center gap-1 w-[159.3px] h-[58px] mt-5 p-2">
                                <span>⭐️</span>
                                <span>Rated</span>
                            </div>

                        </div>

                    </div>

                    {/* CTA Button */}
                    <button 
                        className="bg-[#E7000B] text-[#FFFFFF] border border-[#FB2C36] font-bold py-4 px-8 mt-4 hover:bg-[#d0010b] transition-colors uppercase tracking-widest w-[544px]"
                        onClick={() => setIsOverlayOpen(true)}
                    >
                        ☆ Buy Now ☆
                    </button>
                
                    <p className="text-[#52525C] text-[10px] text-center uppercase tracking-tighter">
                        🔒 Secure Crypto Transaction
                    </p>
                </div>

            </div>

            {/* Pop Up Add to Cart Page */}
            {isOverlayOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm p-4 overflow-auto">
                    
                    {/* Actual PopUp Content */}
                    <div className="bg-[#18181B] border border-[#27272A] bg-shadow-sm w-[448px] h-auto p-4">
                        
                        <div className="flex gap-4 justify-between items-center mb-6">
                            <h2 className="text-[#FF6467] font-black tracking-tighter uppercase">
                                ⚠️ Checkout
                            </h2>

                            <button 
                                onClick={() => setIsOverlayOpen(false)}
                                className="gray-badge-box hover:text-white hover:border-white"
                            >
                                X
                            </button>
                        </div>

                        <div className="bg-[#460809] text-[#FF6467] border border-[#82181A] text-center py-2 m-4 w-[398px] h-auto">
                            ★ LIMITED TIME OFFER ★
                        </div>
                        
                        <div className="w-[494] h-auto inner-black-box flex flex-col m-2 p-4 gap-0.5">

                            <div className="text-[#52525C] font-[12px] uppercase">
                                Item:
                            </div>

                            <div className="text-white font-[14px] black uppercase">
                                {item_name}
                            </div>

                        </div>

                        <div className="w-[494] h-auto inner-black-box flex flex-col m-2 p-4 gap-0.5">

                            <div className="text-[#52525C] font-[12px] uppercase">
                                Seller:
                            </div>

                            <div className="text-white font-[14px] black uppercase">
                                {seller_username}
                            </div>

                            <div className="text-[#F0B100] font-[12px] uppercase">
                                ⭐️⭐️⭐️⭐️⭐️ Verified
                            </div>

                        </div>

                        <div className="w-[494] h-auto inner-black-box flex flex-col m-2 p-4 gap-0.5">

                            <div className="text-[#52525C] font-[12px] uppercase">
                                Shipping From:
                            </div>

                            <div className="text-white font-[14px] black uppercase">
                                {seller_city}, {seller_country}
                            </div>

                        </div>

                        <div className="w-[494] h-auto inner-black-box flex flex-col m-2 p-4 gap-0.5">
                            <div className="text-[#52525C] font-[12px] uppercase mb-2">
                                Quantity
                            </div>

                            <div className="flex items-center gap-4">
                                {/* Minus Button */}
                                <button 
                                    className="w-8 h-8 border border-[#3F3F46] bg-[#27272A] text-white hover:border-white hover:bg-[#81818a] disabled:opacity-50"
                                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                                    disabled={quantity <= 1}
                                >
                                    -
                                </button>

                                {/* Display Current Quantity */}
                                <span className="text-white font-bold w-6 text-center">{quantity}</span>

                                {/* Plus Button */}
                                <button 
                                    className="w-8 h-8 border border-[#3F3F46] bg-[#27272A] text-white hover:border-white hover:bg-[#81818a] disabled:opacity-50"
                                    onClick={() => setQuantity(prev => Math.min(item_stock, prev + 1))}
                                    disabled={quantity >= item_stock}
                                >
                                    +
                                </button>

                                <span className="text-[#52525C] text-[10px] uppercase ml-auto">
                                    Max: {item_stock}
                                </span>
                            </div>
                        </div>

                        {/* Total Price Box */}
                        <div className="w-[494] h-auto inner-black-box flex flex-col p-x-4 place-content-center">
                            <div className="flex flex-row justify-between items-center m-2 p-4"> 
                                <div className="text-[#52525C] font-[12px] uppercase">
                                Total Cost:
                                </div>

                                <div className="text-[#FF6467] text-xl font-black">
                                    ${(item_price * quantity).toLocaleString()}
                                </div>
                            </div>
                        
                            <div className="flex flex-col gap-3 place-content-center p-6">
                                <button 
                                    className="w-[364px] h-[62px] border border-[#FB2C36] bg-[#E7000B] text-white font-bold py-4 uppercase tracking-widest hover:bg-[#d0010b] items-center"
                                    onClick={() => alert("Proceeding to payment gateway...")}
                                >
                                   ☆ Confirm Purchase ☆
                                </button>
                                <button 
                                    onClick={() => setIsOverlayOpen(false)}
                                    className="text-[#52525C] text-[10px] uppercase hover:underline"
                                >
                                    Abort and return to listing
                                </button>
                            </div>
                        </div>

                        <div className="w-[398px] h-auto bg-[#18181B] border border-[#82181A] place-content-cente p-4 m-4 text-white font-[12px] font-[Inter] text-center">
                            ⚠️ ALL SALES FINAL! NO REFUNDS! NO TRACKING! CRYPTO ONLY!
                        </div>

                    </div>
                </div>
            )}
            
         </div>
    );

}