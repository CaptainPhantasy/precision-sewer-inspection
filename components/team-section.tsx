import { T } from '@/components/diversity/diversity-provider'

type TeamMember = {
  name: string
  title: string
  bio: string
  image: string
  alt: string
  partner?: boolean
}

const team: TeamMember[] = [
  {
    name: 'Ryan',
    title: 'Sewer Inspection Technician',
    bio: 'Ryan runs a camera through the sewer line and records what he sees so you can review the condition of the pipe.',
    image: '/images/team/ryan.webp',
    alt: 'Ryan in a Precision Sewer Inspections cap and jacket, kneeling outdoors with a sewer inspection camera cable.',
  },
  {
    name: 'Douglas',
    title: 'Office Operations & Inspection Reporting Manager',
    bio: 'Douglas manages the office and turns inspection footage and field notes into clear reports. He also joins the crew on site when needed.',
    image: '/images/team/douglas.webp',
    alt: 'Douglas in a Precision Sewer Inspections jacket, holding a tablet and work gloves.',
  },
  {
    name: 'Dave',
    title: 'Plumbing Partner',
    bio: 'Dave is our plumbing partner. If you’d like help with a repair after your inspection, we can connect you with him.',
    image: '/images/team/dave.webp',
    alt: 'Dave, our plumbing partner, wearing a navy jacket with his arms folded.',
    partner: true,
  },
]

// Layouts: phone stacks full-width portrait cards; tablet uses horizontal
// rows (portrait left, text right); desktop uses three portrait columns.
export default function TeamSection() {
  return (
    <section className="section-padding bg-gray-50" aria-labelledby="team-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 lg:mb-12">
          <h2 id="team-heading" className="text-3xl font-heading font-bold text-gray-900 mb-4">
            <T>Meet the Team</T>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            <T>The people who inspect your line, prepare your report, and help when you ask for a next step.</T>
          </p>
        </div>

        <ul className="grid gap-6 md:gap-5 lg:grid-cols-3 lg:gap-8 max-w-md md:max-w-3xl lg:max-w-none mx-auto">
          {team.map((member) => (
            <li
              key={member.name}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs transition-shadow duration-200 ease-out hover:shadow-xl md:flex lg:block"
            >
              <div className="relative overflow-hidden bg-gray-200 aspect-[4/5] md:aspect-[3/4] md:w-56 md:shrink-0 lg:w-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.image}
                  alt={member.alt}
                  width={900}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
                />
              </div>
              <div className="p-6 md:p-8 md:flex md:flex-col md:justify-center lg:p-6">
                {member.partner && (
                  <span className="inline-block self-start px-3 py-1 mb-3 text-xs font-semibold uppercase tracking-wide rounded-full bg-primary-100 text-primary-800">
                    <T>Partner</T>
                  </span>
                )}
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-sm font-semibold text-primary-700 mt-1 mb-3">
                  <T>{member.title}</T>
                </p>
                <p className="text-gray-600 text-sm md:text-base lg:text-sm">
                  <T>{member.bio}</T>
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="text-center text-sm text-gray-600 max-w-2xl mx-auto mt-8">
          <T>Repair referrals are optional and separate from your inspection findings.</T>
        </p>
      </div>
    </section>
  )
}
