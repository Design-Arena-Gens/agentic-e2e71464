import type { Food } from '../types';

const FoodCard: React.FC<{ food: Food }> = ({ food }) => (
  <article className="flex flex-col overflow-hidden rounded-2xl border border-earth-dark/20 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
    {food.image && (
      <img src={food.image} alt={food.name} className="h-48 w-full object-cover" loading="lazy" />
    )}
    <div className="flex flex-1 flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-xl text-earth-forest">{food.name}</h3>
        {food.isFeatured && (
          <span className="rounded-full bg-earth-forest/10 px-3 py-1 text-xs font-semibold uppercase text-earth-forest">
            Featured
          </span>
        )}
      </div>
      <p className="text-sm text-earth-dark">{food.description}</p>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-earth-dark">Benefits</p>
        <ul className="mt-2 flex flex-wrap gap-2 text-xs text-earth-forest">
          {food.benefits.map((benefit) => (
            <li key={benefit} className="rounded-full bg-earth-forest/10 px-3 py-1">
              {benefit}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto text-xs text-earth-dark">
        <p className="font-semibold uppercase tracking-wide">Recommended for</p>
        <p className="mt-1 capitalize">{food.diseases.join(', ') || 'General wellness'}</p>
      </div>
    </div>
  </article>
);

export default FoodCard;
