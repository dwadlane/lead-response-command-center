// All data here is invented sample data for a fictional company.
export const COMPANY = 'Cedar Valley Heating & Air'
export const SAMPLE_NOW = '2:40 PM'
const NOW_MIN = 14 * 60 + 40
export const ASSUMED_CLOSE_RATE = 0.35

export type Channel = 'Call' | 'Text' | 'Web Form' | 'Facebook'
export type Outcome = 'booked' | 'open' | 'waiting'

export type Inquiry = {
  id: number
  time: string
  name: string
  channel: Channel
  job: string
  value: number
  missedCall: boolean
  firstReplyMin: number | null
  outcome: Outcome
}

type Row = [string, string, Channel, string, number, boolean, number | null, Outcome]

const rows: Row[] = [
  ['07:42', 'Dana R.', 'Web Form', 'AC tune-up', 189, false, 4, 'booked'],
  ['07:58', 'Luis M.', 'Call', 'AC repair', 450, true, 22, 'booked'],
  ['08:15', 'Priya S.', 'Text', 'Furnace noise', 380, false, 3, 'open'],
  ['08:31', 'Tom K.', 'Call', 'Thermostat install', 320, false, 0, 'booked'],
  ['08:49', 'Janelle W.', 'Web Form', 'New system quote', 7800, false, 11, 'open'],
  ['09:05', 'Marcus B.', 'Facebook', 'Duct cleaning', 420, false, 38, 'open'],
  ['09:20', 'Ellen F.', 'Call', 'AC not cooling', 520, true, null, 'waiting'],
  ['09:44', 'Greg H.', 'Text', 'AC tune-up', 189, false, 6, 'booked'],
  ['10:02', 'Aisha N.', 'Web Form', 'Heat pump quote', 9200, false, 52, 'open'],
  ['10:18', 'Sam P.', 'Call', 'Furnace repair', 620, true, 41, 'booked'],
  ['10:36', 'Rob D.', 'Web Form', 'Mini split install', 4800, false, null, 'waiting'],
  ['10:51', 'Carla V.', 'Text', 'AC repair', 480, false, 5, 'booked'],
  ['11:07', 'Hank O.', 'Call', 'Furnace repair', 540, false, 0, 'booked'],
  ['11:25', 'Mei L.', 'Facebook', 'AC tune-up', 189, false, null, 'waiting'],
  ['11:40', 'Brian T.', 'Call', 'Furnace is out', 890, true, null, 'waiting'],
  ['12:02', 'Nora G.', 'Web Form', 'Indoor air quality', 1450, false, 14, 'open'],
  ['12:30', 'Victor C.', 'Text', 'AC not cooling', 520, false, 9, 'booked'],
  ['12:48', 'Tasha J.', 'Call', 'AC repair', 450, true, null, 'waiting'],
  ['13:10', 'Owen A.', 'Web Form', 'New system quote', 8400, false, null, 'waiting'],
  ['13:26', 'Fiona Q.', 'Text', 'AC tune-up', 189, false, 7, 'open'],
  ['13:52', 'Dev K.', 'Call', 'AC repair', 410, false, 0, 'booked'],
  ['14:08', 'Lena M.', 'Web Form', 'Duct repair', 560, false, null, 'waiting'],
  ['14:21', 'Pete S.', 'Call', 'AC is out', 700, true, null, 'waiting'],
  ['14:33', 'Gwen R.', 'Text', 'AC tune-up', 189, false, null, 'waiting'],
]

const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

export const inquiries: Inquiry[] = rows.map((r, i) => ({
  id: i + 1,
  time: r[0],
  name: r[1],
  channel: r[2],
  job: r[3],
  value: r[4],
  missedCall: r[5],
  firstReplyMin: r[6],
  outcome: r[7],
}))

export const clock = (t: string) => {
  const h = Number(t.slice(0, 2))
  return `${h % 12 || 12}:${t.slice(3)} ${h >= 12 ? 'PM' : 'AM'}`
}

export const waitingMinutes = (i: Inquiry) => NOW_MIN - toMin(i.time)

export function formatWait(min: number) {
  if (min < 60) return `${min} min`
  const h = Math.floor(min / 60)
  const m = min % 60
  return m ? `${h} hr ${m} min` : `${h} hr`
}

export function median(values: number[]) {
  if (!values.length) return 0
  const s = [...values].sort((a, b) => a - b)
  const mid = Math.floor(s.length / 2)
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2
}

export function summarize() {
  const waiting = inquiries
    .filter((i) => i.outcome === 'waiting')
    .sort((a, b) => waitingMinutes(b) - waitingMinutes(a))
  const booked = inquiries.filter((i) => i.outcome === 'booked')
  const replies = inquiries
    .filter((i) => i.firstReplyMin !== null)
    .map((i) => i.firstReplyMin as number)
  const waitingValue = waiting.reduce((s, i) => s + i.value, 0)
  return {
    total: inquiries.length,
    medianReply: median(replies),
    missedCalls: inquiries.filter((i) => i.missedCall).length,
    missedCallsStillOpen: inquiries.filter(
      (i) => i.missedCall && i.firstReplyMin === null
    ).length,
    waiting,
    waitingValue,
    booked,
    bookedValue: booked.reduce((s, i) => s + i.value, 0),
    atRisk: waitingValue * ASSUMED_CLOSE_RATE,
  }
}

export function byHour() {
  const hours = new Map<number, { fast: number; slow: number; waiting: number }>()
  for (const i of inquiries) {
    const h = Number(i.time.slice(0, 2))
    const row = hours.get(h) ?? { fast: 0, slow: 0, waiting: 0 }
    if (i.firstReplyMin === null) row.waiting++
    else if (i.firstReplyMin <= 5) row.fast++
    else row.slow++
    hours.set(h, row)
  }
  return [...hours.entries()].sort((a, b) => a[0] - b[0])
}
