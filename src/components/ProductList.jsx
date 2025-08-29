import ProductCard from "./ProductCard";
import products from "../product";
import HelloCard from "./HelloCard";

const ProductList = () => {
    return (
        <>
            <section className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
                {products.map((product) => (<ProductCard key={product.name} {...product} />))}
            </section>
            <section className="grid max-w-6xl mx-auto">
                <HelloCard/>
            </section>
        </>
    )
}
export default ProductList;
