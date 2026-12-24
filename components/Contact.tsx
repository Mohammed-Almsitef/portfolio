import { getContact, getSite, getSocials } from '@/lib/content'
import AskButton from './AskButton'
import { assistantEnabled } from '@/lib/assistant/config'
import ContactForm from './ContactForm'
import CopyEmail from './CopyEmail'
import Section from './Section'
import { outbound } from '@/lib/links'
import { t, type Locale } from '@/lib/locale'

/** Email first, then the CV and profiles. The form shows once it is set up. */
export default async function Contact({
  title,
  locale = 'en',
}: {
  title: string
  locale?: Locale
}) {
  const [site, socials, contact] = await Promise.all([
    getSite(locale),
    getSocials(locale),
    getContact(locale),
  ])

  return (
    <Section id="contact" title={title}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <div>
          <p className="t-lead max-w-2xl text-body">
            {contact.headline} {contact.blurb}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CopyEmail email={site.email} locale={locale} />
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {site.resumeUrl && (
              <li>
                <a href={site.resumeUrl} className="ed-link">
                  {t(locale, 'downloadCv')}
                </a>
              </li>
            )}
            {socials.map((s) => (
              <li key={s.href}>
                <a {...outbound(s.href)} className="ed-link">
                  {s.label}
                </a>
              </li>
            ))}
            {assistantEnabled() && (
              <li>
                <AskButton label={t(locale, 'askOpen')} />
              </li>
            )}
          </ul>
        </div>

        <div>
          {contact.formspreeId && (
            <ContactForm
              formId={contact.formspreeId}
              email={site.email}
              labels={{
                title: t(locale, 'formTitle'),
                name: t(locale, 'formName'),
                email: t(locale, 'formEmail'),
                message: t(locale, 'formMessage'),
                send: t(locale, 'formSend'),
                sending: t(locale, 'formSending'),
                sent: t(locale, 'formSent'),
                error: t(locale, 'formError'),
              }}
            />
          )}
        </div>
      </div>
    </Section>
  )
}
