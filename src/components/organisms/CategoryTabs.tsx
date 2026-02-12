import { useState } from 'react';
import { X } from 'lucide-react';
import type { Categoria } from '../../types/produto';

interface CategoryTabsProps {
    categorias: Categoria[];
    selecionada: string;
    onSelect: (grupo: string) => void;
}

const opcaoTodas: Categoria = { grupo: '', label: 'Todas' };
const MAX_NO_GRID = 11;
const COLS = 4;
const ROWS = 3;
const TOTAL_CELLS = COLS * ROWS;

function Pill({
    cat,
    selecionada,
    onSelect,
}: {
    cat: Categoria;
    selecionada: string;
    onSelect: (grupo: string) => void;
}) {
    const ativa = selecionada === cat.grupo;
    return (
        <button
            type="button"
            onClick={() => onSelect(cat.grupo)}
            className={`w-full h-10 px-2 rounded-[5px] font-medium text-center touch-manipulation transition-colors truncate ${ativa ? 'bg-white text-slate-900 font-bold border-2 border-slate-300' : 'btn-azul'
                }`}
        >
            {cat.label}
        </button>
    );
}

export function CategoryTabs({ categorias, selecionada, onSelect }: CategoryTabsProps) {
    const noGrid = categorias.slice(0, MAX_NO_GRID);
    const noModal = categorias.slice(MAX_NO_GRID);
    const [modalAberta, setModalAberta] = useState(false);

    const celulas: (Categoria | 'mais' | null)[] = [];
    for (let i = 0; i < TOTAL_CELLS; i++) {
        if (i < noGrid.length) celulas.push(noGrid[i]);
        else if (i === MAX_NO_GRID) celulas.push('mais');
        else celulas.push(null);
    }

    const handleSelectModal = (grupo: string) => {
        onSelect(grupo);
        setModalAberta(false);
    };

    return (
        <div className="bg-[#D4D4D4] p-4">
            <div className="grid grid-cols-4 grid-rows-3 gap-2 mx-auto">
                {celulas.map((item, i) => {
                    if (item === null) return <div key={`empty-${i}`} />;
                    if (item === 'mais') {
                        return (
                            <button
                                key="mais-categorias"
                                type="button"
                                onClick={() => setModalAberta(true)}
                                className="w-full h-10 px-2 rounded-[5px] font-bold text-slate-900 bg-white border-2 border-slate-400 touch-manipulation hover:bg-slate-50 text-center truncate"
                            >
                                + Categorias
                            </button>
                        );
                    }
                    return (
                        <Pill key={item.grupo} cat={item} selecionada={selecionada} onSelect={onSelect} />
                    );
                })}
            </div>

            {modalAberta && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
                    onClick={() => setModalAberta(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-categorias-titulo"
                >
                    <div
                        className="bg-white rounded-xl shadow-xl max-h-[80vh] w-full  flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between p-4 border-b border-slate-200">
                            <h2 id="modal-categorias-titulo" className="text-lg font-bold text-slate-800">
                                Mais categorias
                            </h2>
                            <button
                                type="button"
                                onClick={() => setModalAberta(false)}
                                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 touch-manipulation"
                                aria-label="Fechar"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-4 overflow-y-auto">
                            {noModal.length === 0 ? (
                                <p className="text-slate-500 text-sm">Nenhuma outra categoria.</p>
                            ) : (
                                <div className="grid grid-cols-4 gap-2">
                                    {noModal.map((cat) => {
                                        const ativa = selecionada === cat.grupo;
                                        return (
                                            <button
                                                key={cat.grupo}
                                                type="button"
                                                onClick={() => handleSelectModal(cat.grupo)}
                                                className={`w-full h-10 px-2 rounded-[5px] font-medium text-center touch-manipulation transition-colors truncate ${ativa ? 'bg-white text-slate-900 font-bold border-2 border-slate-300' : 'btn-azul'}`}
                                            >
                                                {cat.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
