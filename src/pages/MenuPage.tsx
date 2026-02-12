import { Header } from '../components/organisms/Header';
import { CategoryTabs } from '../components/organisms/CategoryTabs';
import { SearchBar } from '../components/organisms/SearchBar';
import { ProductCard } from '../components/organisms/ProductCard';
import { useMenuPageData } from '../hooks/useMenuPageData';

export function MenuPage() {
  const {
    categorias,
    produtosExibidos,
    loading,
    error,
    tituloCategoria,
    categoriaSelecionada,
    setCategoriaSelecionada,
    busca,
    setBusca,
  } = useMenuPageData();

  return (
    <div className="h-screen bg-[#D4D4D4] flex flex-col overflow-hidden">
      <div className="sticky top-0 z-10 shrink-0 bg-[#D4D4D4]">
        <Header />
        <div className="max-w-6xl w-full mx-auto px-4 pb-4">
          <CategoryTabs
            categorias={categorias}
            selecionada={categoriaSelecionada}
            onSelect={setCategoriaSelecionada}
          />
          <div className="mt-4">
            <SearchBar value={busca} onChange={setBusca} />
          </div>
          <h2 className="mt-4 text-slate-700 font-semibold text-lg">{tituloCategoria}</h2>
          {error && (
            <p className="mt-2 text-red-600" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>

      <main className="flex-1 min-h-0 overflow-auto">
        <div className="max-w-6xl w-full mx-auto px-4 py-4">
          {loading ? (
            <p className="mt-6 text-slate-500">Carregando...</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {produtosExibidos.map((p) => (
                <ProductCard key={p.id} produto={p} />
              ))}
            </div>
          )}
          {!loading && !error && produtosExibidos.length === 0 && (
            <p className="mt-6 text-slate-500">Nenhum produto encontrado.</p>
          )}
        </div>
      </main>
    </div>
  );
}
