export function normalizeProduct(p) {
  return {
    id: p.id,
    title: p.title,
    price: p.price,
    category: p.category,
    description: p.description,
    thumbnail: p.image,
    rating: p.rating ? p.rating.rate : "N/A",
    reviews: p.rating ? p.rating.count : 0,
  };
}
