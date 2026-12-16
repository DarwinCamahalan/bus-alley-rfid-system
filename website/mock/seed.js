// Invented sample data for the local mock database. No real records.
// Deterministic so screenshots are repeatable.
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

const hex = (n) => n.toString(16).toUpperCase().padStart(2, '0')
function clock(hour24, rand) {
  const mm = String(Math.floor(rand() * 60)).padStart(2, '0')
  const ss = String(Math.floor(rand() * 60)).padStart(2, '0')
  return `${hour24 % 12 || 12}:${mm}:${ss} ${hour24 >= 12 ? 'PM' : 'AM'}`
}

const plateLetters = ['KBA', 'NDR', 'GFC', 'XTL', 'PQM', 'HSV', 'CJW', 'RZE']

export function buildSeed() {
  const rand = rng(20230417)
  const companies = ['Rural Transit', 'Super Five']

  const addedCards = {}
  const cards = []
  for (let i = 0; i < 16; i++) {
    const cardID = [0, 1, 2, 3].map(() => hex(Math.floor(rand() * 256))).join(' ')
    const day = 1 + Math.floor(rand() * 27)
    const month = 1 + Math.floor(rand() * 3)
    const card = {
      id: i,
      cardID,
      plateNumber: `${plateLetters[i % plateLetters.length]} ${1000 + Math.floor(rand() * 8999)}`,
      busCompany: companies[i % 2],
      date: `${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}/2023`,
      time: clock(8 + Math.floor(rand() * 9), rand, ),
    }
    addedCards[cardID] = card
    cards.push(card)
  }

  const departed = {}
  const monthCounts = [14, 21, 27, 33, 38, 30, 24]
  let id = 0
  monthCounts.forEach((count, m) => {
    for (let k = 0; k < count; k++) {
      const card = cards[Math.floor(rand() * (cards.length - 4))] // last four cards have no trips yet
      const day = 1 + Math.floor(rand() * 28)
      const hour24 = 5 + Math.floor(rand() * 15)
      const key = `-N${String(id).padStart(6, '0')}`
      departed[key] = {
        id: id++,
        cardID: card.cardID,
        plateNumber: card.plateNumber,
        busCompany: card.busCompany,
        fee: 50,
        date: `${String(m + 1).padStart(2, '0')}/${String(day).padStart(2, '0')}/2023`,
        time: clock(hour24, rand),
      }
    }
  })

  return { addedCards, departed, card: { id: 'NO CARD DETECTED' } }
}
