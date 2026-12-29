import product from '../Product.js';
const Image = () => {
    return (
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-50 via-white to-amber-50 p-5 ring-1 ring-slate-200/80">
            <img src={product.image} alt={product.name} 
            className="mx-auto h-56 w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"/>
        </div>
    )
}
export default Image;