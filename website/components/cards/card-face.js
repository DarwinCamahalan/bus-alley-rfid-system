import { cn } from '@/lib/utils'
import ruralArt from '@/public/images/rural-transit-bg.png'
import superFiveArt from '@/public/images/superfive-bg.png'

const FACES = {
  'Rural Transit': { art: ruralArt, className: 'bg-[#ee0000] text-white' },
  'Super Five': { art: superFiveArt, className: 'bg-white text-black ring-1 ring-black/10' },
}

// Each pair is a <div> straight inside the <dl>: nesting one wrapper inside
// another put every dt and dd outside a definition list as far as a screen
// reader is concerned.
function Row({ label, value, small }) {
  return (
    <div>
      <dt className="text-[0.68rem] font-semibold tracking-wide uppercase opacity-80">{label}</dt>
      <dd className={cn('tabular font-semibold', small ? 'text-[0.8rem]' : 'text-[0.95rem]')}>{value}</dd>
    </div>
  )
}

/**
 * One authenticated card: the company's own card art with the record on top.
 *
 * The record is a real definition list, so the whole face cannot be a <button>
 * (a button may only hold phrasing content, and the list made every dt and dd
 * an orphan). The button is a transparent layer over the card instead, which
 * also keeps its accessible name and the text on the card from disagreeing.
 */
export function CardFace({ card, number, trips, onOpen }) {
  const face = FACES[card.busCompany] || FACES['Super Five']
  const rural = card.busCompany === 'Rural Transit'

  return (
    <article
      data-lift
      className={cn(
        'relative flex aspect-[192/280] w-full max-w-60 flex-col rounded-[0.9em] bg-cover bg-bottom bg-no-repeat p-4 text-left shadow-[0_2px_6px_rgb(0_0_0/40%)] transition-transform duration-150 hover:-translate-y-1 focus-within:-translate-y-1',
        face.className
      )}
      style={{ backgroundImage: `url(${face.art.src})` }}
    >
      <div className="flex items-center gap-2 pr-12 text-sm">
        <span className="tabular font-semibold">{number}</span>
        <span
          className={cn(
            'rounded-[3px] border px-1.5 text-[0.7rem] leading-5 font-semibold',
            rural ? 'border-white/80' : 'border-black/70',
            trips === 0 && 'border-dashed'
          )}
        >
          {trips > 0 ? 'Active' : 'Registered'}
        </span>
      </div>
      <p className="mt-3 text-lg font-semibold">{card.busCompany}</p>
      {/* Date and time run down the left of the card rather than side by side:
          in two columns the time ran into the tip of the Rural Transit flame,
          which is drawn bottom right of the card art. */}
      <dl className="mt-3 space-y-2.5">
        <Row label="ID" value={card.cardID} />
        <Row label="Plate No." value={card.plateNumber} />
        <Row label="Date" value={card.date} small />
        <Row label="Time" value={card.time} small />
      </dl>

      <button
        type="button"
        onClick={() => onOpen(card)}
        className="absolute inset-0 rounded-[0.9em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="sr-only">
          Manage card {card.cardID}, {card.busCompany}, plate {card.plateNumber}
        </span>
      </button>
    </article>
  )
}
