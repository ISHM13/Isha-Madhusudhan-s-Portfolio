/**
 * Project View Card Component for Design Page
 * TO INCLUDE:
    * 1) 
 */

export default function ItemCard({item, onViewDetails}) {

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
        <div className="bg-[#18181B] border border-[#27272A] w-[294px] h-auto p-1 mx-[24px] my-[24px] flex-col items-center gap-y-4 ">
            {/* Image */}
            <div className="aspect-square bg-[] mb-4 overflow-hidden">
                <img
                    src={item_photo_url}
                    alt={item_name}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration 500"
                />
            </div>

            <div className=" flex-col items-left gap-y-2">
                {/* Item Name */}
                <h3 className="text-[#E4E4E7] font-normal [14px] text-left">
                    {item_name}
                </h3>

                {/* Seller */}
                <p className="text-[#71717B] font-[12px] normal text-left"> 👤 {seller_username} </p>

                {/* Location */}
                <p className="text-[#52525C] font-[12px] normal text-left"> 📍 {seller_city}, {seller_country} </p>
            </div>

            <div className="bg-[#09090B] border border-[#27272A] h-auto flex gap-x-3 mx-2 my-2 p-4">
                
                <div className="flex-col gap-y-1">
                    
                    <div className="font-[18px] bold text-[#FF6467] text-left"> ${item_price?.toLocaleString()} </div>

                    <div className="text-[#52525C] font-[12px] normal uppercase text-left"> 📈 Best Price </div>

                </div>

                <div className="red-badge-box bg-[#82181A] text-[#FF6467] h-auto w-auto font-[12px] bold uppercase flex left-5 gap-1 m-3">
                        <span className="text-center"> {item_stock} left </span>
                </div>
            </div>

            {/* CTA */}
            <div className="w-full flex justify-center">
                <button 
                    className="view-details-button text-center p-2 m-4 uppercase mx-2 tracking-widest transition-all"
                    onClick={onViewDetails}
                >
                    View Details
                </button>
            </div>

        </div>
    )
}