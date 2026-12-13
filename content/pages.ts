export type PageSection = { heading: string; body: string; items?: string[] }
export type PageData = {
  title: string
  eyebrow: string
  intro: string
  sections: PageSection[]
  image?: string
  imageAlt?: string
}

export const serviceLinks = [
  { title: 'Psychiatric Evaluations', href: '/psychiatric-evaluations/', icon: 'assessment', summary: 'A thoughtful assessment to understand your needs and shape a personal care plan.', image: '/Psychiatric-Evaluations.webp', imageAlt: 'A clinician conducting a psychiatric evaluation' },
  { title: 'Individual Therapy', href: '/individual-therapy/', icon: 'therapy', summary: 'One-to-one support that meets you where you are and moves at your pace.', image: '/Individual-Therapy.webp', imageAlt: 'A welcoming space for individual therapy' },
  { title: 'Medication Management', href: '/medication-management/', icon: 'medication', summary: 'Ongoing, attentive medication care, coordinated around your goals.', image: '/Medication-Management.webp', imageAlt: 'A clinician discussing a personalized medication plan' },
  { title: 'Addiction Services', href: '/addiction-services/', icon: 'recovery', summary: 'Compassionate, structured support for recovery and long-term well-being.', image: '/Addiction-Services.webp', imageAlt: 'A supportive setting for addiction recovery care' },
  { title: 'Telepsychiatry Options', href: '/telepsychiatry-options/', icon: 'telehealth', summary: 'Secure online appointments from the comfort and privacy of home.', image: '/Telepsychiatry-Options.webp', imageAlt: 'A patient connecting with a clinician by video' },
]

export const pages: Record<string, PageData> = {
  about: {
    title: 'Care that sees the whole person.', eyebrow: 'About Ideal Psych',
    intro: 'At Ideal Psych Behavioral Health, our team brings expertise and compassion together to support better mental health in our community.',
    image: '/About.webp',
    imageAlt: 'A clinician providing attentive behavioral health care',
    sections: [
      { heading: 'Our mission & vision', body: 'Our mission is to enhance the well-being of our community through comprehensive, innovative mental health services. We aim to set a standard for care grounded in compassion, effectiveness, and integrity.' },
      { heading: 'A thoughtful team, working together', body: 'Our clinicians and support staff bring experience and a collaborative approach to every care journey. We take the time to understand each person and build treatment around their needs.' },
      { heading: 'Rooted in community', body: 'We believe access to mental health support strengthens the whole community. Our work is guided by respect, privacy, and a commitment to helping people move forward.' },
    ],
  },
  'psychiatric-evaluations': {
    title: 'A clearer picture of your mental health.', eyebrow: 'Psychiatric evaluations',
    intro: 'A comprehensive evaluation is a starting point for understanding what you are experiencing and identifying care that fits your needs.',
    image: '/Psychiatric-Evaluations.webp',
    imageAlt: 'A clinician conducting a psychiatric evaluation',
    sections: [
      { heading: 'Personalized assessment', body: 'Our clinicians take time to learn about your concerns, health history, and goals. Each evaluation is tailored to the person—not a checklist alone.' },
      { heading: 'What an evaluation may include', body: 'Your clinician will explain the assessment and what to expect, then gather the information needed to build a thoughtful plan.', items: ['A clinical conversation about your experiences', 'Review of relevant medical and psychological history', 'Assessment of symptoms and day-to-day impact', 'Recommendations for next steps and ongoing care'] },
      { heading: 'A safe, confidential conversation', body: 'We prioritize your privacy and dignity, creating a supportive space where you can speak openly and ask questions.' },
    ],
  },
  'individual-therapy': {
    title: 'A space to pause, reflect, and grow.', eyebrow: 'Individual therapy',
    intro: 'Therapy at Ideal Psych is personal. Our therapists listen closely, work at your pace, and adapt each session to your life and goals.',
    image: '/Individual-Therapy.webp',
    imageAlt: 'A welcoming space for individual therapy',
    sections: [
      { heading: 'Therapy shaped around you', body: 'Together, you and your therapist can explore challenges, build insight, and work toward meaningful changes in a supportive and confidential setting.' },
      { heading: 'Approaches that meet your needs', body: 'Your therapist may draw on evidence-informed approaches based on your goals and circumstances.', items: ['Cognitive behavioral therapy (CBT)', 'Solution-focused brief therapy (SFBT)', 'Mindfulness techniques', 'Emotional processing and reflection'] },
      { heading: 'Your pace, your goals', body: 'There is no single path through therapy. We make room for your questions and adjust the work as your needs change.' },
    ],
  },
  'medication-management': {
    title: 'Medication care, with a closer look.', eyebrow: 'Medication management',
    intro: 'Thoughtful medication management means looking at the whole picture—your health, your goals, and how treatment is working over time.',
    image: '/Medication-Management.webp',
    imageAlt: 'A clinician discussing a personalized medication plan',
    sections: [
      { heading: 'A plan built with you', body: 'Our clinicians review your needs and treatment goals with you, explain options, and support informed decisions about psychiatric medication.' },
      { heading: 'Ongoing review and support', body: 'Regular follow-ups help your clinician understand how a plan is working and whether adjustments or coordination with other care may be appropriate.' , items: ['Review of current medications and concerns', 'Monitoring progress and possible side effects', 'Care planning around your individual goals', 'Coordination with other parts of your treatment when appropriate'] },
      { heading: 'Care is a conversation', body: 'Medication decisions are personal. Your questions and experiences are an important part of every visit.' },
    ],
  },
  'addiction-services': {
    title: 'Recovery is personal. Support should be, too.', eyebrow: 'Addiction services',
    intro: 'We offer compassionate support for people navigating addiction and recovery, with care designed around each person’s circumstances and goals.',
    image: '/Addiction-Services.webp',
    imageAlt: 'A supportive setting for addiction recovery care',
    sections: [
      { heading: 'Meet you where you are', body: 'From an initial conversation through ongoing support, our team works with you to understand what matters and identify a path forward.' },
      { heading: 'A connected approach to recovery', body: 'Care may include a combination of services tailored to your needs and provided by qualified clinicians.', items: ['Individual and group therapy options', 'Medication-assisted treatment when clinically appropriate', 'Support planning for continued recovery', 'Coordination across psychological and medical care'] },
      { heading: 'A respectful, confidential space', body: 'We approach recovery without judgment and prioritize privacy, dignity, and practical support.' },
    ],
  },
  'telepsychiatry-options': {
    title: 'Expert care, wherever you feel at ease.', eyebrow: 'Telepsychiatry',
    intro: 'Secure online appointments make it easier to connect with psychiatric care from home, with less travel and more flexibility.',
    image: '/Telepsychiatry-Options.webp',
    imageAlt: 'A patient connecting with a clinician by video',
    sections: [
      { heading: 'Care that fits your day', body: 'Telepsychiatry can make appointments more accessible when travel, scheduling, or distance presents a challenge.' },
      { heading: 'Ongoing support, online', body: 'Depending on your needs, virtual visits may support evaluations, therapy, and medication follow-ups.', items: ['Flexible appointment options', 'No commute to the office', 'Private sessions through secure video', 'Continuity for ongoing care'] },
      { heading: 'Getting started', body: 'Contact our team to discuss whether a virtual appointment is a good fit and learn how to prepare for your first visit.' },
    ],
  },
  'service-areas': {
    title: 'Mental health care, closer to home.', eyebrow: 'Service areas',
    intro: 'Ideal Psych Behavioral Health serves Parlin and communities across central and northern New Jersey with in-person and telepsychiatry options.',
    image: '/About.webp',
    imageAlt: 'The Ideal Psych Behavioral Health care team',
    sections: [
      { heading: 'Communities we serve', body: 'We welcome inquiries from people looking for accessible mental health services in the surrounding region.', items: ['Middlesex County', 'Monmouth County', 'Somerset County', 'Bergen County', 'Morris County', 'Hunterdon County'] },
      { heading: 'Visit or connect online', body: 'Our office is located at 1145 Bordentown Ave, Suite 18, Parlin, NJ 08859. Telepsychiatry may also be available depending on your needs and location.' },
    ],
  },
  careers: {
    title: 'Bring your care and expertise to our team.', eyebrow: 'Careers',
    intro: 'We are growing and welcome passionate mental health professionals who want to make a meaningful difference in the community.',
    image: '/About.webp',
    imageAlt: 'The Ideal Psych Behavioral Health care team',
    sections: [
      { heading: 'Explore opportunities', body: 'Ideal Psych has featured openings for professionals across clinical care and recovery support.', items: ['Licensed Clinical Psychologist', 'Addiction Specialist', 'Psychiatric Nurse Practitioner'] },
      { heading: 'Start a conversation', body: 'Interested in joining Ideal Psych? Send your resume and a brief introduction to careers@idealpsychiatrynj.com. You can also call our office at (732) 688-4875.' },
    ],
  },
  contact: {
    title: 'Let’s take the next step together.', eyebrow: 'Contact Ideal Psych',
    intro: 'Whether you are exploring services or ready to schedule, our team is here to help you find a good next step.',
    image: '/Home-2.webp',
    imageAlt: 'A welcoming environment for mental health care',
    sections: [
      { heading: 'We’re here to help', body: 'Call our office or email us with questions about services, appointments, or getting started. For emergencies, call 911 or go to the nearest emergency department.' },
      { heading: 'Visit our office', body: '1145 Bordentown Ave, Suite 18\nParlin, NJ 08859' },
    ],
  },
}
