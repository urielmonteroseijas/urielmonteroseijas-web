import { useSearchParams } from 'react-router-dom';
import { getReaderPiece } from '../data/readerCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import ContentReaderModal from '../components/reader/ContentReaderModal';
import Hilos from '../components/milvueltas/Hilos';
import LectorHilo from '../components/milvueltas/LectorHilo';
import { LECTURAS } from '../components/milvueltas/lecturas';
import './milvueltas.css';

/** Mil vueltas: el ovillo, sus cuatro hilos y el lector de cada pieza (`?ver=`). */
export default function Ensayos() {
  const [searchParams, setSearchParams] = useSearchParams();
  const pieza = getReaderPiece(searchParams.get('ver') ?? searchParams.get('pieza'));
  const lectura = pieza ? LECTURAS[pieza.id] : undefined;

  usePageMeta(
    lectura ? `${lectura.titulo} · Mil vueltas | Uriel Montero Seijas` : 'Mil vueltas · Esto no es un blog | Uriel Montero Seijas',
    lectura?.entradilla ??
      'Sin fechas ni novedades: diecisiete asuntos enredados en cuatro hilos. Los demás, la cabeza y la máquina, el oficio y la ficción que me miente.',
  );

  const abrir = (id: string) => {
    const next = new URLSearchParams(window.location.search);
    next.delete('pieza');
    next.delete('col');
    next.delete('hilo');
    next.set('ver', id);
    setSearchParams(next);
  };

  const cerrar = () => {
    const next = new URLSearchParams(window.location.search);
    next.delete('ver');
    next.delete('pieza');
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="portada mil-vueltas">
      {lectura ? (
        <LectorHilo key={lectura.id} lectura={lectura} onAbrir={abrir} />
      ) : (
        <>
          <Hilos onAbrir={abrir} pausado={Boolean(pieza)} />
          <ContentReaderModal piece={pieza} onClose={cerrar} onSelectPiece={abrir} />
        </>
      )}
    </div>
  );
}
