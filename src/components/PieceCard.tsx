import { Link } from 'react-router';
import { gemLine, METALS, metalsOf, type Piece } from '@/data/pieces';
import { piecePrice } from '@/lib/money';
import Pic from './Pic';

const SIZES = '(min-width: 1440px) 306px, (min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw';

/** `plain` = the home page: the picture and the name, centred. */
export default function PieceCard({ piece, plain, eager }: { piece: Piece; plain?: boolean; eager?: boolean }) {
  const worn = piece.photos.find((p) => /\bworn\b/.test(p.alt)) ?? piece.photos[1];
  return (
    <Link to={`/product/${piece.slug}`} className="group block">
      <div className="relative overflow-hidden bg-paper">
        <Pic photo={piece.photos[0]} sizes={SIZES} eager={eager} />
        {worn && (
          <span aria-hidden className="absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:hover)]:block">
            <Pic photo={{ ...worn, alt: '' }} sizes={SIZES} />
          </span>
        )}
      </div>
      {plain ? (
        <h3 className="mt-3.5 text-balance text-center font-sans text-[14px] leading-snug tracking-[.02em] sm:text-[15px]">{piece.name}</h3>
      ) : (
        <div className="mt-3 border-b pb-4">
          <h3 className="font-sans text-[14px] font-medium leading-snug sm:text-[15px]">{piece.name}</h3>
          <p className="mt-1 text-[13px] leading-snug text-quiet">{gemLine(piece)}, {metalsOf(piece).map((m) => METALS[m].short).join(' or ')}</p>
          <p className="mt-1.5 text-[14px] sm:text-[15px]">{piecePrice(piece)}</p>
        </div>
      )}
    </Link>
  );
}
