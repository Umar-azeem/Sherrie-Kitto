'use client'

import React, { useEffect, useState } from 'react'
import { Star, BadgeCheck, Loader2 } from 'lucide-react'

/* ----------------------------- Types ----------------------------- */

type StaticTestimonial = {
  id: number
  name: string
  date: string
  rating: number
  review: string | null
}

type DynamicReview = {
  _id: string
  name: string
  cityState: string
  rating: number
  comment: string
  createdAt: string
}

/* ----------------------------- Static Google Data ------------------------------ */

const googleTestimonials: StaticTestimonial[] = [
  {
    id: 1,
    name: 'Laurie H.',
    date: '1 month ago',
    rating: 5,
    review:
      'Sherrie Kitto and Kate Chase were absolutely amazing to work with. They responded to all my questions in a timely manner with answers that were knowledgeable and detailed. My loan was not an easy one and required a lot of attention to many details and they came through with flying colors. I was definitely impressed with there ability to process all of my information and there was a lot of it and come back to me quickly with products that fit my needs and situation. I would definitely recommend them for their professionalism, timely communication, attention to detail and ability to be flexible to the needs of their customers. Thanks again for making my loan experience better than I anticipated.',
  },
  {
    id: 2,
    name: 'Katelyn C.',
    date: '3 months ago',
    rating: 5,
    review: 'Great service! Love working with Sherrie and Kate!!',
  },
  {
    id: 3,
    name: 'Lucas R.',
    date: '5 months ago',
    rating: 5,
    review:
      'Sherri is an absolute beast for as long as she has been in the business. Keep it up, and thank you!',
  },
  {
    id: 4,
    name: 'Sierra H.',
    date: '5 months ago',
    rating: 5,
    review:
      'We loved working with Sherrie. She took the time to understand our goals and looked at our entire financial picture—not just the mortgage itself. When we were considering a cash-out refinance to help execute other financial investments, she provided thoughtful guidance and helped us evaluate all of our options. Sherrie is attentive, caring, and incredibly knowledgeable. She was always available to answer questions and made the process feel easy and stress-free. We highly recommend her to anyone looking for a lender who truly cares about helping clients achieve their financial goals.',
  },
  {
    id: 5,
    name: 'Scott R.',
    date: '6 months ago',
    rating: 5,
    review:
      'Sherrie and Kate as great team. Very thorough and detailed communication throughout lending & underwriting process. Quick to respond, explored all the best loan options available, and very proactive with communication from contract to close. Highly recommend for anyone looking to buy investment property, primary residence, second home and/or refinance!! Appreciate you going above and beyond to meet my lending needs... looking forward to next opportunity already and expect more referrals coming your way!!',
  },
  {
    id: 6,
    name: 'Ron B.',
    date: '6 months ago',
    rating: 5,
    review:
      "We had a very smooth close thanks to Sherrie and Kate. We felt we had the right amount of support every step of the way. They were prompt with responses and we appreciated Sherrie's willingness to go above and beyond to work with our life events and make sure it did not impact our loan. We would love to work with Sherrie again.",
  },
  {
    id: 7,
    name: 'Laura C.',
    date: '7 months ago',
    rating: 5,
    review:
      'Sherri and Kate were great to work with. They went above and beyond to help me with the amount needed.',
  },
  {
    id: 8,
    name: 'Winston K.',
    date: '8 months ago',
    rating: 5,
    review:
      'Sherri and her team made buying a house incredibly simple and easy. She did an incredible job of explaining the whole process to me and making sure that was given the best rates possible. They are all very knowledgeable and I would use CMG for all future loans.',
  },
  {
    id: 9,
    name: 'Harold C.',
    date: '8 months ago',
    rating: 5,
    review: null,
  },
]

/* ----------------------------- Google Logo (SVG) ----------------------------- */

function GoogleLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-label="Google">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 34.9 26.7 36 24 36c-5.2 0-9.6-3.1-11.3-7.9l-6.5 5C9.6 39.6 16.3 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.3-4.1 5.7l6.2 5.2C36.9 39.3 44 34 44 24c0-1.3-.1-2.3-.4-3.5z"/>
    </svg>
  )
}

/* ----------------------------- Star Rating Component ----------------------------- */

type StarRatingProps = {
  rating: number
  max?: number
}

function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating
              ? 'fill-amber-400 text-amber-400'
              : 'fill-gray-200 text-gray-300'
          }
          aria-hidden="true"
          size={18}
        />
      ))}
    </div>
  )
}

/* ----------------------------- Google Testimonial Card ----------------------------- */

function GoogleTestimonialCard({ testimonial }: { testimonial: StaticTestimonial }) {
  const { name, date, rating, review } = testimonial

  return (
    <article className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <StarRating rating={rating} />

      <div className="mt-3 mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-900">{name}</h3>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
          {date}
        </span>
      </div>

      <p className="flex-1 text-sm leading-relaxed text-slate-700">
        {review ?? (
          <span className="italic text-slate-400">
            5-star rating · review text not provided
          </span>
        )}
      </p>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-end gap-1.5 text-xs font-medium text-slate-500">
          <GoogleLogo className="h-4 w-4" />
          <span>Posted on Google</span>
        </div>
      </div>
    </article>
  )
}

/* ----------------------------- Dynamic Site Review Card ----------------------------- */

function SiteReviewCard({ review }: { review: DynamicReview }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <StarRating rating={review.rating} />

      <div className="mt-3 mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-900">{review.name}</h3>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
          {new Date(review.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </span>
      </div>

      <p className="text-sm text-slate-500 mb-3">{review.cityState}</p>

      <p className="flex-1 text-sm leading-relaxed text-slate-700">
        {review.comment}
      </p>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-end gap-1.5 text-xs font-medium text-teal-700">
          <BadgeCheck aria-hidden="true" size={16} />
          <span>Verified client</span>
        </div>
      </div>
    </article>
  )
}

/* ----------------------------- Main Component ----------------------------- */

export default function Testimonials() {
  const [siteReviews, setSiteReviews] = useState<DynamicReview[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('/api/reviews', { cache: 'no-store' })
        const data = await res.json()
        if (data.reviews) setSiteReviews(data.reviews)
      } catch (err) {
        console.error('Failed to load site reviews:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchReviews()
  }, [])

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* ---------- Header ---------- */}
        <header className="mb-12 text-center">
          <h1 className="inline-block border-b-4 border-teal-600 pb-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            WHAT OUR CLIENTS ARE SAYING
          </h1>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Real stories from real people ·{' '}
            <span className="text-amber-500">★★★★★</span>
          </p>
        </header>

        {/* ---------- Section 1: Google Reviews (static) ---------- */}
        <div className="mb-16">
          <div className="mb-6 flex items-center justify-center gap-2">
            <GoogleLogo className="h-6 w-6" />
            <h2 className="text-xl font-semibold text-slate-800 sm:text-2xl">
              Reviews from Google
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {googleTestimonials.map((testimonial) => (
              <GoogleTestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>

        {/* ---------- Section 2: Site Reviews (dynamic from MongoDB) ---------- */}
        <div>
          <div className="mb-6 flex items-center justify-center gap-2">
            <BadgeCheck className="h-6 w-6 text-teal-700" />
            <h2 className="text-xl font-semibold text-slate-800 sm:text-2xl">
              Reviews from Our Website
            </h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12 text-slate-500">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Loading reviews...
            </div>
          ) : siteReviews.length === 0 ? (
            <p className="py-12 text-center text-slate-500">
              No website reviews yet. Be the first to share your experience!
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {siteReviews.map((review) => (
                <SiteReviewCard key={review._id} review={review} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}