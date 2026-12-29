export type FaqEntry = { question: string; answer: string }

export type ReferralStep = { num: string; title: string; body: string }

export const REFERRAL_STEPS: ReferralStep[] = [
  {
    num: '01',
    title: 'REFER',
    body: 'Know a friend, family member, real-estate agent, architect or past client planning a home, office or commercial interior? Share their name and contact details with us, with their consent.',
  },
  {
    num: '02',
    title: 'CONNECT',
    body: 'Our design team reaches out to book a site visit or consultation and explains the Design Lookbook, packages and timelines.',
  },
  {
    num: '03',
    title: 'CONFIRM',
    body: 'When the referred project is confirmed with Jacob Design Studio and the first milestone payment is made, your referral reward becomes applicable.',
  },
  {
    num: '04',
    title: 'REWARD',
    body: 'Receive a thank-you reward as a voucher or credit against your own Jacob Design Studio project, confirmed in writing by our team.',
  },
]

export const REFERRAL_FAQS: FaqEntry[] = [
  {
    question: 'Who can participate in the Design Partner Programme?',
    answer:
      'Homeowners, past clients, friends, family, real-estate agents, architects, builders and designers can refer a project. The programme is open to everyone: if someone you know is planning a home, office or commercial interior, you can refer them with their consent.',
  },
  {
    question: 'How many projects can I refer?',
    answer:
      'There is no limit on the number of genuine referrals you can share. Every homeowner, office or commercial project with a real requirement is welcome.',
  },
  {
    question: 'Is the Design Partner Programme valid for a limited time?',
    answer:
      'The programme has no end date. Referral terms may be updated from time to time; the terms shared in writing at the time of your referral will apply.',
  },
  {
    question: 'When will my referral reward be arranged?',
    answer:
      'Rewards are processed after the referred project is confirmed and its first milestone is paid. Our team will contact you to arrange your thank-you voucher or project credit.',
  },
]

export const REFERRAL_DISCLAIMER =
  '*Referral rewards are subject to the referred project being confirmed with Jacob Design Studio and its first milestone payment received. Reward amounts and partner terms are confirmed in writing, with the referred client’s consent. The programme is for referrals only and does not create an agency or franchise relationship.'
