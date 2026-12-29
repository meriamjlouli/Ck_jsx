import product from '../Product.js';
const Description = () => {
    return (
        <div className="flex items-center gap-2 text-sm text-slate-600">
            <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
                <p>{product.description}</p>
      </span>
        </div>
    )
}
export default Description;