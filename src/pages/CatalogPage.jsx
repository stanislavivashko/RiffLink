import Catalog from '../components/Catalog';

export default function CatalogPage({ searchQuery,favorites, toggleFavorite }) {
  return (
    <main>
      <Catalog searchQuery={searchQuery} favorites={favorites}
        toggleFavorite={toggleFavorite}/>
    </main>
  );
}