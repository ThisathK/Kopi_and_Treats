import { useId, useState, type FormEvent, type ReactNode } from 'react'
import clsx from 'clsx'
import { ArrowUpRightIcon, WhatsAppIcon } from '@/components/icons'
import { branches } from '@/data/branches'
import { gatheringForm, gatheringMessage } from '@/data/contact'
import { whatsappUrl } from '@/lib/whatsapp'

/** Borderless white box with a soft espresso-tinted drop shadow (inputs and branch options) */
const box = 'rounded-[14px] bg-white shadow-[0_2px_8px_rgb(52_26_14/0.12)]'

const field = clsx(box, 'min-h-12 w-full min-w-0 px-4 text-body text-espresso placeholder:text-cocoa-soft/70')

/** Today as yyyy-mm-dd in local time, for the date input's min. */
function todayIso() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
}

/**
 * Occasion, date, time, head count and branch for a gathering. Submitting opens WhatsApp in a new
 * tab with the details written out (gatheringMessage), then closes the dialog.
 */
export function GatheringForm({ onSubmitted }: { onSubmitted: () => void }) {
  const id = useId()
  const [minDate] = useState(todayIso)
  const [occasion, setOccasion] = useState('')
  const { labels, placeholders } = gatheringForm
  const isOther = occasion === gatheringForm.otherOccasion

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const text = (name: string) => String(data.get(name) ?? '').trim()
    const url = whatsappUrl(
      gatheringMessage({
        occasion: isOther ? text('otherOccasion') : occasion,
        date: text('date'),
        time: text('time'),
        people: Number(text('people')),
        branch: text('branch'),
        notes: text('notes'),
      }),
    )
    // Open in a new tab; if a popup blocker refuses, go there in this tab instead
    const tab = window.open(url, '_blank')
    if (tab) tab.opener = null
    else window.location.href = url
    onSubmitted()
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field label={labels.occasion} htmlFor={`${id}-occasion`} wide>
        <select
          id={`${id}-occasion`}
          name="occasion"
          required
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          className={clsx(field, 'cursor-pointer', !occasion && 'text-cocoa-soft')}
        >
          <option value="" disabled>
            Choose one
          </option>
          {[...gatheringForm.occasions, gatheringForm.otherOccasion].map((o) => (
            <option key={o} value={o} className="text-espresso">
              {o}
            </option>
          ))}
        </select>
      </Field>

      {isOther && (
        <Field label={labels.otherOccasion} htmlFor={`${id}-other`} wide>
          <input
            id={`${id}-other`}
            name="otherOccasion"
            required
            autoFocus
            maxLength={80}
            placeholder={placeholders.otherOccasion}
            className={field}
          />
        </Field>
      )}

      <Field label={labels.date} htmlFor={`${id}-date`}>
        <input id={`${id}-date`} name="date" type="date" required min={minDate} className={field} />
      </Field>

      <Field label={labels.time} htmlFor={`${id}-time`}>
        <input id={`${id}-time`} name="time" type="time" required className={field} />
      </Field>

      <Field label={labels.people} htmlFor={`${id}-people`}>
        <input
          id={`${id}-people`}
          name="people"
          type="number"
          inputMode="numeric"
          required
          min={gatheringForm.minPeople}
          max={gatheringForm.maxPeople}
          className={field}
        />
      </Field>

      <fieldset className="m-0 flex min-w-0 flex-col gap-1.5 border-0 p-0">
        <legend className="mb-1.5 p-0 text-sm font-bold">{labels.branch}</legend>
        <div className="flex gap-2">
          {branches.map((branch) => (
            <label key={branch.id} className="flex-1 cursor-pointer">
              <input type="radio" name="branch" value={branch.name} required className="peer sr-only" />
              <span
                className={clsx(
                  box,
                  'flex min-h-12 items-center justify-center px-3 text-sm font-bold peer-checked:bg-espresso peer-checked:text-cream peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-orange',
                )}
              >
                {branch.name}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field label={labels.notes} htmlFor={`${id}-notes`} wide>
        <textarea
          id={`${id}-notes`}
          name="notes"
          rows={2}
          maxLength={500}
          placeholder={placeholders.notes}
          className={clsx(field, 'resize-y py-3')}
        />
      </Field>

      <button
        type="submit"
        className="mt-1 inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-pill bg-whatsapp px-7 text-button font-extrabold tracking-button text-espresso uppercase shadow-[0_5px_0_var(--color-espresso)] transition-[transform,box-shadow] duration-200 hover:-translate-y-px active:translate-y-1 active:shadow-none sm:col-span-2"
      >
        <WhatsAppIcon size={22} />
        {gatheringForm.submit}
        <ArrowUpRightIcon size={16} />
      </button>
    </form>
  )
}

function Field({ label, htmlFor, wide, children }: { label: string; htmlFor: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={clsx('flex min-w-0 flex-col gap-1.5', wide && 'sm:col-span-2')}>
      <label htmlFor={htmlFor} className="text-sm font-bold">
        {label}
      </label>
      {children}
    </div>
  )
}
