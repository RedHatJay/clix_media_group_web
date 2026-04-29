import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Clix Media Group.',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-bg pt-36 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display font-light text-text text-4xl mb-10">Privacy Policy</h1>
        <div className="flex flex-col gap-6 font-sans text-sm text-muted leading-relaxed">
          <p>Last updated: {new Date().getFullYear()}</p>
          <p>
            Clix Media Group (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) respects your privacy. This policy
            explains what information we collect, how we use it, and your rights.
          </p>
          <h2 className="font-display text-xl text-text mt-4">Information We Collect</h2>
          <p>
            We collect information you provide directly, such as your name, email address, and any
            details you submit through our contact form. We do not sell or share your personal
            information with third parties for marketing purposes.
          </p>
          <h2 className="font-display text-xl text-text mt-4">How We Use Your Information</h2>
          <p>
            We use your information solely to respond to your inquiry, fulfill your booking, and
            communicate with you about your session.
          </p>
          <h2 className="font-display text-xl text-text mt-4">Contact</h2>
          <p>
            Questions? Email us at{' '}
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
