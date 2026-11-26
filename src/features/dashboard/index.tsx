import { Link } from '@tanstack/react-router'
import { ArrowRight, PhoneMissed } from 'lucide-react'
import { CALL_LABEL, CALL_URL } from '@/lib/links'
import { usd } from '@/lib/leak'
import {
  ASSUMED_CLOSE_RATE,
  COMPANY,
  SAMPLE_NOW,
  byHour,
  clock,
  formatWait,
  summarize,
  waitingMinutes,
} from '@/data/sample'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'

type Tone = 'leak' | 'fix' | 'plain'

function Kpi({
  label,
  value,
  note,
  tone = 'plain',
}: {
  label: string
  value: string
  note: string
  tone?: Tone
}) {
  return (
    <div className='g2-card p-4 sm:p-6'>
      <p className='text-sm font-bold text-muted-foreground'>{label}</p>
      <p
        className={
          'mt-1 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl ' +
          (tone === 'leak' ? 'text-leak' : tone === 'fix' ? 'text-fix' : '')
        }
      >
        {value}
      </p>
      <p className='mt-1 text-sm text-muted-foreground'>{note}</p>
    </div>
  )
}

export function Dashboard() {
  const s = summarize()
  const hours = byHour()
  const maxHour = Math.max(...hours.map(([, h]) => h.fast + h.slow + h.waiting))

  return (
    <>
      <Header title='Dashboard' />
      <Main className='space-y-6'>
        <section className='g2-card bg-tint'>
          <p className='font-bold text-muted-foreground'>
            {COMPANY} (fictional) · Sample day, as of {SAMPLE_NOW}
          </p>
          <h1 className='mt-2 text-[clamp(2rem,5vw,3.25rem)] leading-[1.05]'>
            {s.waiting.length} people are{' '}
            <span className='headline-gradient'>still waiting</span> for a reply
          </h1>
          <p className='mt-3 max-w-2xl text-lg text-muted-foreground'>
            Together they are worth about {usd(s.waitingValue)} in quoted work.
            At an assumed {Math.round(ASSUMED_CLOSE_RATE * 100)}% close rate,
            that is an estimated {usd(s.atRisk)} at risk today.
          </p>
          <div className='mt-5 flex flex-wrap gap-3'>
            <Link to='/leak-calculator' className='g2-btn'>
              Try the Leak Calculator <ArrowRight className='size-4' />
            </Link>
            <a
              href={CALL_URL}
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center rounded-[10px] border border-border bg-card px-6 py-3.5 font-bold'
            >
              {CALL_LABEL}
            </a>
          </div>
        </section>

        <section
          aria-label='Key numbers'
          className='grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3'
        >
          <Kpi
            label='Inquiries today'
            value={String(s.total)}
            note='Calls, texts, web forms and Facebook'
          />
          <Kpi
            label='Median first reply time'
            value={`${s.medianReply} min`}
            note='Half of replied inquiries waited longer'
          />
          <Kpi
            label='Missed calls'
            value={String(s.missedCalls)}
            note={`${s.missedCallsStillOpen} never called back`}
            tone='leak'
          />
          <Kpi
            label='Still Waiting'
            value={String(s.waiting.length)}
            note='No reply yet'
            tone='leak'
          />
          <Kpi
            label='Booked jobs'
            value={String(s.booked.length)}
            note={`${usd(s.bookedValue)} in booked work`}
            tone='fix'
          />
          <Kpi
            label='Estimated dollars at risk'
            value={usd(s.atRisk)}
            note={`Still Waiting value x ${Math.round(ASSUMED_CLOSE_RATE * 100)}% assumed close rate. An estimate.`}
            tone='leak'
          />
        </section>

        <section className='g2-card' aria-labelledby='waiting-h'>
          <div className='flex flex-wrap items-baseline justify-between gap-2'>
            <h2 id='waiting-h' className='text-2xl'>
              Still Waiting
            </h2>
            <p className='text-sm text-muted-foreground'>Longest wait first</p>
          </div>
          <ul className='mt-4 divide-y divide-border'>
            {s.waiting.map((i) => (
              <li
                key={i.id}
                className='grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-3'
              >
                <div className='min-w-0'>
                  <p className='flex items-center gap-2 font-bold'>
                    <span className='truncate'>{i.name}</span>
                    {i.missedCall && (
                      <span className='inline-flex shrink-0 items-center gap-1 rounded-full bg-tint px-2 py-0.5 text-xs font-bold text-leak'>
                        <PhoneMissed className='size-3' /> Missed call
                      </span>
                    )}
                  </p>
                  <p className='text-sm text-muted-foreground'>
                    {i.job} · {i.channel} · {clock(i.time)}
                  </p>
                </div>
                <div className='text-end'>
                  <p className='font-bold text-leak'>
                    {formatWait(waitingMinutes(i))}
                  </p>
                  <p className='text-sm text-muted-foreground'>
                    {usd(i.value)} quote
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className='grid gap-6 lg:grid-cols-2 lg:items-start'>
          <section className='g2-card' aria-labelledby='hour-h'>
            <h2 id='hour-h' className='text-2xl'>
              Inquiries by hour
            </h2>
            <div
              className='mt-5 flex h-44 items-end gap-2'
              role='img'
              aria-label='Bar chart of inquiries by hour, split by how fast they were answered'
            >
              {hours.map(([h, v]) => {
                const total = v.fast + v.slow + v.waiting
                return (
                  <div
                    key={h}
                    className='flex h-full flex-1 flex-col items-center justify-end gap-1'
                  >
                    <div
                      className='flex w-full flex-col-reverse overflow-hidden rounded-md'
                      style={{ height: `${(total / maxHour) * 100}%` }}
                    >
                      <div style={{ flex: v.fast, background: 'var(--fix)' }} />
                      <div style={{ flex: v.slow, background: '#f2a03a' }} />
                      <div style={{ flex: v.waiting, background: 'var(--leak)' }} />
                    </div>
                    <span className='text-xs text-muted-foreground'>
                      {h % 12 || 12}
                      {h >= 12 ? 'p' : 'a'}
                    </span>
                  </div>
                )
              })}
            </div>
            <ul className='mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm'>
              <Legend color='var(--fix)' text='Replied in 5 min or less' />
              <Legend color='#f2a03a' text='Replied, but slowly' />
              <Legend color='var(--leak)' text='Still Waiting' />
            </ul>
          </section>

          <section className='g2-card' aria-labelledby='booked-h'>
            <h2 id='booked-h' className='text-2xl'>
              Booked jobs
            </h2>
            <ul className='mt-4 divide-y divide-border'>
              {s.booked.map((i) => (
                <li
                  key={i.id}
                  className='flex items-center justify-between gap-4 py-2.5'
                >
                  <div className='min-w-0'>
                    <p className='truncate font-bold'>{i.name}</p>
                    <p className='truncate text-sm text-muted-foreground'>
                      {i.job} · first reply{' '}
                      {i.firstReplyMin === 0 ? 'live' : `${i.firstReplyMin} min`}
                    </p>
                  </div>
                  <p className='font-bold text-fix'>{usd(i.value)}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <p className='pb-4 text-sm text-muted-foreground'>
          Demo with sample data. {COMPANY} is a made-up company and every
          person, number and dollar amount on this page is invented to show how
          the Command Center works.
        </p>
      </Main>
    </>
  )
}

function Legend({ color, text }: { color: string; text: string }) {
  return (
    <li className='flex items-center gap-2'>
      <span className='size-3 rounded-sm' style={{ background: color }} />
      {text}
    </li>
  )
}
