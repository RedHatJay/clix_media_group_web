import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for Clix Media Group.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-bg pt-36 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display font-light text-text text-4xl mb-10">Terms of Service</h1>
        <div className="flex flex-col gap-6 font-sans text-sm text-muted leading-relaxed">
          <p>Last updated: {new Date().getFullYear()}</p>
          <p>
            By using the Clix Media Group website and booking our services, you agree to the following
            terms.
          </p>
          <h2 className="font-display text-xl text-text mt-4">Bookings & Retainer</h2>
          <p>
            A 30% non-refundable retainer is required to hold your session date. The balance is due
            14 days prior to your session.
          </p>
          <h2 className="font-display text-xl text-text mt-4">Cancellation Policy</h2>
          <p>
            Cancellations made more than 30 days before the session date may be eligible for a
            reschedule. The retainer is non-refundable in all cases.
          </p>
          <h2 className="font-display text-xl text-text mt-4">Image Usage</h2>
          <p>
            Clix Media Group retains the right to use images for portfolio and marketing purposes
            unless a written confidentiality agreement is in place.
          </p>
          <h2 className="font-display text-xl text-text mt-4">Contact</h2>
          <p>
            Questions? Email{' '}
            <a href="mailto:info@clixmediagroup.com" className="text-gold hover:underline">
              info@clixmediagroup.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
