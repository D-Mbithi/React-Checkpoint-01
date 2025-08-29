 const ProductCard = (props) => {
    return (
        <>
            <div className="max-w-sm rounded overflow-hidden shadow-lg justify-self-center">
                <img
                    className="w-full"
                    src={props.image_url}
                    alt={props.name}/>
                <div className="px-6 py-4">
                <h2 className="font-bold text-xl mb-2">{props.name}</h2>
                <p className="text-gray-700 text-base">{props.description}</p>
                <p className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">${props.price}</p>
                </div>
            </div>
        </>
    )
 }

 export default ProductCard;
