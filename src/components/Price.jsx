import product from '../Product.js';
const Price = () => {
    return (
        <div className="flex items-baseline justify-between border-t border-slate-100 pt-4">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
        Prix TTC
      </span>
            <p className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-2xl font-black text-transparent">{product.price}</p>
        </div>
    )
}
export default Price;