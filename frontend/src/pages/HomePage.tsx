import { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import FoodCard from '../components/FoodCard';
import Footer from '../components/Footer';
import api from '../lib/api';
import type { Food, Remedy } from '../types';

const HomePage: React.FC = () => {
  const [featuredFoods, setFeaturedFoods] = useState<Food[]>([]);
  const [remedy, setRemedy] = useState<Remedy | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const [foodsRes, remedyRes] = await Promise.all([
        api.get<{ foods: Food[] }>('/recommendations/featured'),
        api.get<{ remedy: Remedy }>('/recommendations/remedy-of-the-day'),
      ]);
      setFeaturedFoods(foodsRes.data.foods);
      setRemedy(remedyRes.data.remedy);
    };
    fetchData().catch(console.error);
  }, []);

  return (
    <div className="pt-20">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Hero />
        <section className="mt-16">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-3xl text-earth-forest">Featured Foods</h2>
            <p className="text-sm text-earth-dark">Curated Ayurvedic staples for balance and vitality</p>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredFoods.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-earth-dark/20 bg-white p-8 shadow-lg md:p-12">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-earth-dark">Remedy of the Day</p>
              <h2 className="mt-4 font-heading text-3xl text-earth-forest">
                {remedy ? remedy.title : 'Wisdom Brewing'}
              </h2>
              <p className="mt-4 text-earth-dark">{remedy?.description}</p>
              <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-earth-dark">How to use</p>
              <p className="mt-2 text-earth-deep">{remedy?.use}</p>
            </div>
            <div className="rounded-3xl bg-earth-forest/10 p-8 text-earth-forest">
              <p className="text-sm uppercase tracking-[0.2em]">Ayurvedic Insight</p>
              <p className="mt-4 text-lg">
                Ayurveda teaches that balance emerges when food, breath, and mind align with nature&apos;s rhythms.
                AnnapurnaAI crafts personalised pathways so you can live attuned to your unique constitution.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-earth-dark/20 bg-earth-dark/10 p-10 shadow-inner">
          <h2 className="font-heading text-3xl text-earth-forest">About Ayurveda</h2>
          <p className="mt-4 text-earth-deep">
            Ayurveda, the science of life, recognises that nourishment extends beyond calories—it is the synergy of taste,
            aroma, season, and inner harmony. AnnapurnaAI bridges time-tested healing foods with modern lifestyle insights,
            guiding you to choose meals that respect your dosha balance, support healing, and awaken vitality.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Know Your Dosha',
                description: 'Discover whether Vata, Pitta, or Kapha dominates your constitution and how to pacify imbalances.',
              },
              {
                title: 'Seasonal Eating',
                description: 'Align your meals to the cycles of nature to fortify immunity and emotional resilience.',
              },
              {
                title: 'Mindful Rituals',
                description: 'Gentle daily practices in breath, sleep, and hydration anchor your healing trajectory.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-earth-dark/10 bg-white p-6 shadow-sm">
                <h3 className="font-heading text-xl text-earth-forest">{item.title}</h3>
                <p className="mt-2 text-sm text-earth-dark">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default HomePage;
