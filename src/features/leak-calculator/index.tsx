import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { CALL_LABEL, CALL_URL, IS_PUBLIC_TOOL } from '@/lib/links'
import { calculateLeak, oneDecimal, usd } from '@/lib/leak'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'

type FieldProps = {
  id: string
  label: string
  hint: string
  value: string
  onChange: (v: string) => void
  prefix?: string
  suffix?: string
  max?: number
  step?: number
}

function Field({ id, label, hint, value, onChange, prefix, suffix, max, step }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className='font-bold'>
        {label}
      </label>
      <p id={`${id}-hint`} className='text-sm text-muted-foreground'>
        {hint}
      </p>
      <div className='mt-2 flex items-center rounded-[10px] border border-input bg-card px-3 focus-within:ring-2 focus-within:ring-ring'>
        {prefix && <span className='pe-1 text-muted-foreground'>{prefix}</span>}
        <input
          id={id}
          type='number'
          inputMode='decimal'
          min={0}
          max={max}
          step={step ?? 1}
          value={value}
          aria-describedby={`${id}-hint`}
          onChange={(e) => onChange(e.target.value)}
          className='h-12 w-full min-w-0 bg-transparent text-lg font-bold outline-none'
        />
        {suffix && <span className='ps-1 text-muted-foreground'>{suffix}</span>}
      </div>
    </div>
  )
}

const num = (s: string) => (s.trim() === '' ? 0 : Number(s))

export function LeakCalculator() {
  const [inquiries, setInquiries] = useState('240')
  const [unanswered, setUnanswered] = useState('20')
  const [close, setClose] = useState('30')
  const [job, setJob] = useState('650')

  const r = calculateLeak({
    monthlyInquiries: num(inquiries),
    unansweredPercent: num(unanswered),
    closeRatePercent: num(close),
    averageJobValue: num(job),
  })
  const keptShare = Math.max(0, Math.min(100, 100 - num(unanswered)))

  return (
    <>
      <Header title='Leak Calculator' />
      <Main className='space-y-6'>
        <section>
          <p className='font-bold text-muted-foreground'>For the Owner</p>
          <h1 className='mt-1 text-[clamp(2rem,5vw,3.5rem)] leading-[1.03]'>
            What do unanswered inquiries{' '}
            <span className='headline-gradient'>cost you</span> each month?
          </h1>
          <p className='mt-3 max-w-2xl text-lg text-muted-foreground'>
            {IS_PUBLIC_TOOL
              ? 'Enter four numbers from your own business. The numbers shown are a sample to start from.'
              : 'Enter four numbers from your own business. The sample values are for the fictional company in this demo.'}
          </p>
        </section>

        <div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]'>
          <section className='g2-card space-y-5' aria-labelledby='in-h'>
            <h2 id='in-h' className='text-2xl'>
              Your numbers
            </h2>
            <Field
              id='inq'
              label='Inquiries a month'
              hint='Calls, texts, web forms and messages from new customers.'
              value={inquiries}
              onChange={setInquiries}
            />
            <Field
              id='unans'
              label='Percent that go unanswered'
              hint='Missed calls and messages with no reply, or a reply too late to matter.'
              value={unanswered}
              onChange={setUnanswered}
              suffix='%'
              max={100}
            />
            <Field
              id='close'
              label='Close rate'
              hint='Out of the inquiries you do answer, how many become paid jobs.'
              value={close}
              onChange={setClose}
              suffix='%'
              max={100}
            />
            <Field
              id='job'
              label='Average job value'
              hint='What a typical paid job brings in.'
              value={job}
              onChange={setJob}
              prefix='$'
            />
          </section>

          <section
            className='g2-card flex flex-col gap-5'
            aria-labelledby='out-h'
            aria-live='polite'
          >
            <div className='flex items-center justify-between gap-3'>
              <h2 id='out-h' className='text-2xl'>
                Estimated leak
              </h2>
              <span className='rounded-full border border-border bg-tint px-3 py-1 text-xs font-bold'>
                Estimate, not a promise
              </span>
            </div>
            <div>
              <p className='text-sm font-bold text-muted-foreground'>
                Estimated dollars lost a month
              </p>
              <p className='headline-gradient font-heading text-[clamp(3rem,9vw,5rem)] leading-none font-extrabold tracking-tight'>
                {usd(r.monthlyLoss)}
              </p>
            </div>
            <div>
              <p className='text-sm font-bold text-muted-foreground'>
                Estimated dollars lost a year
              </p>
              <p className='font-heading text-4xl font-extrabold tracking-tight text-leak'>
                {usd(r.yearlyLoss)}
              </p>
            </div>
            <div>
              <div
                className='flex h-3 overflow-hidden rounded-full bg-tint'
                role='img'
                aria-label={`${oneDecimal(keptShare)} percent of inquiries answered, ${oneDecimal(100 - keptShare)} percent unanswered`}
              >
                <div style={{ width: `${keptShare}%`, background: 'var(--fix)' }} />
                <div style={{ flex: 1, background: 'var(--leak)' }} />
              </div>
              <p className='mt-2 text-sm text-muted-foreground'>
                Green is answered. Orange is the leak.
              </p>
            </div>

            <div className='rounded-xl bg-tint p-4'>
              <h3 className='text-lg'>The formula, with your numbers</h3>
              <p className='text-sm text-muted-foreground'>
                Steps are rounded for display. Totals use exact numbers.
              </p>
              <ol className='mt-2 space-y-1.5 text-[0.95rem]'>
                <li>
                  {oneDecimal(r.used.monthlyInquiries)} inquiries x {oneDecimal(r.used.unansweredPercent)}%
                  unanswered = <b>{oneDecimal(r.lostInquiries)}</b> lost inquiries
                </li>
                <li>
                  {oneDecimal(r.lostInquiries)} x {oneDecimal(r.used.closeRatePercent)}% close rate
                  = <b>{oneDecimal(r.lostJobs)}</b> lost jobs
                </li>
                <li>
                  {oneDecimal(r.lostJobs)} x {usd(r.used.averageJobValue)} average job ={' '}
                  <b>{usd(r.monthlyLoss)}</b> a month
                </li>
                <li>
                  {usd(r.monthlyLoss)} x 12 months = <b>{usd(r.yearlyLoss)}</b> a
                  year
                </li>
              </ol>
            </div>
          </section>
        </div>

        <section className='g2-card bg-tint'>
          <h2 className='text-2xl'>How to read this</h2>
          <ul className='mt-3 list-disc space-y-1.5 ps-5 text-muted-foreground'>
            <li>
              This is an estimate. It assumes the inquiries that went unanswered
              would have closed at the same rate as the ones you answer.
            </li>
            <li>
              It counts one job per lost inquiry. It leaves out repeat work,
              referrals and maintenance plans, so the real figure could be
              higher or lower.
            </li>
            <li>
              The 14-Day Business Diagnosis replaces the guesses with your real
              records, so each leak gets a dollar value in writing.
            </li>
          </ul>
          <a
            href={CALL_URL}
            target='_blank'
            rel='noreferrer'
            className='g2-btn mt-5'
          >
            {CALL_LABEL} <ArrowRight className='size-4' />
          </a>
        </section>

        <p className='pb-4 text-sm text-muted-foreground'>
          {IS_PUBLIC_TOOL ? '' : 'Demo with sample data. '}Nothing you type here
          is saved or sent anywhere.
        </p>
      </Main>
    </>
  )
}
