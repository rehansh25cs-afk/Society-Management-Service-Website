import AnimatedIcon from './AnimatedIcon';
import { consultationTopics, createAppointmentUrl, getIndiaDate } from '../data/appointment';

const labelStyle = 'flex flex-col gap-1 min-w-0 font-label-lg text-label-lg text-primary';
const fieldStyle = 'w-full min-h-[44px] rounded-[8px] border border-outline-variant bg-surface-container-low px-3 py-2 font-body-lg text-body-lg text-on-surface placeholder:text-on-surface-variant';
const fieldsetStyle = 'grid min-w-0 gap-space-md sm:grid-cols-2';
const legendStyle = 'mb-space-sm font-headline-sm text-headline-sm text-primary';

export default function AppointmentForm() {
  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    // Refresh the minimum if the visitor kept the form open past midnight in India.
    form.elements.namedItem('date').min = getIndiaDate();
    if (!form.reportValidity()) return;

    window.location.assign(createAppointmentUrl(new FormData(form)));
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="appointment-form-title"
      className="rounded-[16px] border border-outline-variant/25 bg-surface p-space-md sm:p-space-lg shadow-md flex flex-col gap-space-lg"
    >
      <header className="flex flex-col gap-space-xs">
        <h2 id="appointment-form-title" className="font-headline-lg text-headline-lg text-primary">
          Request a consultation
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Tell us about your society and when you’d prefer to speak.
        </p>
      </header>

      <fieldset className={fieldsetStyle}>
        <legend className={legendStyle}>Your details</legend>
        <label className={labelStyle}>
          Full name
          <input name="name" autoComplete="name" required maxLength={100} pattern={'.*\\S.*'} className={fieldStyle} />
        </label>
        <label className={labelStyle}>
          Mobile number
          <input
            type="tel"
            name="phone"
            autoComplete="tel-national"
            required
            pattern={'(?:\\+91\\s?)?[0-9]{10}'}
            title="Enter a 10-digit mobile number, with an optional +91 prefix"
            placeholder="10-digit mobile number"
            className={fieldStyle}
          />
        </label>
      </fieldset>

      <fieldset className={fieldsetStyle}>
        <legend className={legendStyle}>Society details</legend>
        <label className={labelStyle}>
          Society name
          <input name="society" required maxLength={140} pattern={'.*\\S.*'} className={fieldStyle} />
        </label>
        <label className={labelStyle}>
          Location or area
          <input name="location" required maxLength={100} pattern={'.*\\S.*'} className={fieldStyle} />
        </label>
        <label className={`${labelStyle} sm:col-span-2`}>
          What would you like to discuss?
          <select name="topic" required defaultValue="" className={fieldStyle}>
            <option value="" disabled>Choose a topic</option>
            {consultationTopics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </label>
        <label className={`${labelStyle} sm:col-span-2`}>
          Additional context (optional)
          <textarea
            name="notes"
            rows={3}
            maxLength={700}
            className={`${fieldStyle} resize-y`}
          />
        </label>
      </fieldset>

      <fieldset className={fieldsetStyle}>
        <legend className={legendStyle}>Preferred time (IST)</legend>
        <label className={labelStyle}>
          Date
          <input type="date" name="date" min={getIndiaDate()} required className={fieldStyle} />
        </label>
        <label className={labelStyle}>
          Time
          <input type="time" name="time" required className={fieldStyle} />
        </label>
      </fieldset>

      <div className="flex flex-col items-start gap-space-sm border-t border-outline-variant/40 pt-space-md">
        <p id="appointment-handoff" className="font-body-md text-body-md text-on-surface-variant">
          Review and send your request in WhatsApp. The advisory team will confirm a time with you.
        </p>
        <button
          type="submit"
          aria-describedby="appointment-handoff"
          className="group cursor-pointer inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[44px] rounded-[8px] bg-primary hover:bg-primary-container text-on-primary px-space-md py-3 font-label-lg text-label-lg shadow-sm transition-colors"
        >
          <AnimatedIcon name="chat" animation="pop" size={20} className="text-secondary-fixed" />
          Continue to WhatsApp
        </button>
      </div>
    </form>
  );
}
