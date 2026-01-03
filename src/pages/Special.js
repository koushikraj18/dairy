const Card = [
  {
    title: 'Our Farm',
    desc:
      'Our dairy farm is dedicated to producing fresh, high-quality milk and dairy products through ethical and sustainable farming practices. We care deeply about the health of our animals and ensure they are raised in a clean, natural, and stress-free environment. By combining traditional farming values with modern technology, we deliver nutritious and safe dairy products to our customers every day.',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEye4hJAwaGX6q_vMcGnQ6Wxh4IH3cGcLMlQ&s',
    alt: 'cows grazing in meadow',
  },
   {
    title: 'our Products',
    desc:
      'We offer a wide range of fresh dairy products, including milk, cheese, yogurt, and butter. Our products are made from the highest quality ingredients and are produced using traditional methods that preserve the natural taste and nutritional value of our dairy items.Our products are crafted with a commitment to quality, freshness, and nutrition.Natural products with great taste and health benefits.',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtfqXewx3G9UY9oyZUL3lSszso5B6W_FK0dg&s',
    alt: 'cow and calf on pasture',
  },
  {
    title: 'Sustainable Farming Practices',
    desc:
      'The farms we support are primarily small, family-owned operations dedicated to sustainable, regenerative organic farming. Prioritizing methods that enhance soil health and biodiversity. The land we farm is left in better condition than when we started, reflecting our commitment to environmental sustainability. We not only provide our customers with high-quality products but also contribute to the long-term health of our planet.',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrwm0bYf5zzK0PQpV5sbGY-yTZBnSBi-Oopw&s',
    alt: 'cow and calf on pasture',
  },
    {
    title: 'Retail',
    desc:
      'The company operates a modern dairy unit engaged in milk production and the retail sale of fresh milk and dairy products. The dairy focuses on maintaining high standards of quality, hygiene, and animal welfare to ensure safe and nutritious products. Through its retail operations, the company supplies fresh dairy products directly to consumers, catering to local market demand while emphasizing reliability, freshness, and customer satisfaction.',
    img: 'https://www.sakshi.com/styles/webp/s3/article_images/2019/06/27/vallabaha.jpg.webp?itok=WKMbrnsW',
    alt: 'cow and calf on pasture',
  },
];

export const Special = () => {
  return (
    <main>
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">About Us</h2>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        {Card.map((item, idx) => (
          <article
            key={idx}
            className=" md:max-w-xl bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs hover:shadow-lg transition-shadow duration-200"
          >
            <div className="md:flex Card-center md:max-w-xl">
              <img
                src={item.img}
                alt={item.alt}
                className="w-full h-56 md:h-40 md:w-48 object-cover md:mt-20 flex-shrink-0"
              />

              <div className="p-6">
                <p className="text-xl md:text-2xl font-semibold text-gray-900">{item.title}</p>
                <span className="mt-3 block text-gray-600 leading-relaxed">
                  {item.desc}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};


