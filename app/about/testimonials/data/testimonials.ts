export type Testimonial = {
  id: number
  name: string
  date: string
  rating: number
  review: string | null
}

export const testimonials: Testimonial[] = [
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