import HeroHeader from "@/components/About/Header";
import Eventcard from "@/components/EMDEventcard/Eventcard"
export default function EMDPage() {
  return (
    <main>
      <HeroHeader
        heading={[
          { text: "Event Management", highlight: true},
          { text: "Services in Noida" }
        ]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: " Event Management Services in Noida" },
        ]}
      />

        {/* Main Content */}
      <section className="mb-20 w-full bg-white px-4 py-16 md:px-8">
      <div className="mx-auto max-w-[1330px]">

        {/* UPPER PARAGRAPH */}

        <p className="mb-20 text-[15px] leading-[27px] text-slate-800">
          EMD is a leading event management company in Noida, delivering end-to-end solutions for high-profile corporate events, conferences, business meetings, and grand celebrations. With strong expertise in planning, production, and flawless execution, EMD ensures seamless experiences, professional coordination, and impactful event outcomes tailored specifically to Noida's corporate, industrial, and residential hubs.
        </p>

        {/* EVENT CARDS */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <Eventcard
            image="/assets/img/main/corporate-offsite-planner-in-noida-fe.jpg"
            title="Corporate Offsite Planner in Noida"
            description="Corporate offsite planning services in Noida for team retreats, leadership meetings, employee engagement outings, annual offsites and corporate getaways — covering offsite concept development, venue selection, farmhouse and resort bookings, accommodation coordination, transportation, team-building activities, hospitality and complete on-site event management, tailored to employee count, event objectives, duration, venue preferences, activity requirements and budget."
            date="2026-11-11"
            link="/corporate-offsite-planner-in-noida"
          />

          <Eventcard
            image="/assets/img/main/conference-organiser-in-noida-fe.jpg"
            title="Conference Organiser in Noida"
            description="Professional conference organisation services in Noida for corporate conferences, business summits, industry conferences, annual conferences, leadership meetings, sales conferences and seminars — covering planning, venue selection, delegate management, speaker coordination, technical production and event-day execution, tailored to each conference's objective, delegate count, venue and format."
            date="2026-11-10"
            link="/conference-organiser-in-noida"
          />

          <Eventcard
            image="/assets/img/main/corporate-event-planner-in-noida-fe.jpg"
            title="Corporate Event Planner in Noida"
            description="Professional corporate event planning services in Noida for conferences, annual functions, dealer meets, sales events, product launches, employee engagement programmes and corporate celebrations — covering concept development, budgeting, scheduling, venue selection, vendor coordination, production planning and event-day coordination, tailored to each business's requirements, format, venue, audience and budget."
            date="2026-11-06"
            link="/corporate-event-planner-in-noida"
          />

          <Eventcard
            image="/assets/img/main/corporate-event-management-in-noida-fe.jpg"
            title="Corporate Event Management in Noida"
            description="Professional corporate event management in Noida covering end-to-end planning, coordination, production, venue arrangements, technical setup, branding, logistics and event-day execution for corporate conferences, annual events, dealer meets, sales meetings, product launches, employee engagement programmes, award ceremonies, seminars and business celebrations — customised to your event objectives, format, attendance, venue, schedule and budget."
            date="2026-11-04"
            link="/corporate-event-management-in-noida"
          />

          <Eventcard
            image="/assets/img/main/corporate-meeting-organiser-in-noida-fe.jpg"
            title="Corporate Meeting Organiser in Noida"
            description="Event Management Delhi provides corporate meeting organisation services in Noida for board meetings, management meetings, AGMs, sales meetings, leadership meetings and town halls — covering meeting planning, venue coordination, seating, presentation facilities, audiovisual equipment, branding and on-site coordination."
            date="2026-11-02"
            link="/corporate-meeting-organiser-in-noida"
          />

          <Eventcard
            image="/assets/img/main/corporate-event-services-in-noida-fe.jpg"
            title="Corporate Event Services in Noida"
            description="Event Management Delhi offers corporate event services in Noida for conferences, meetings, dealer meets, product launches and employee programmes — covering planning, venue, production, LED, sound, branding and on-site management."
            date="2026-10-29"
            link="/corporate-event-services-in-noida"
          />

          <Eventcard
            image="/assets/img/main/event-management-companies-in-noida-fe.jpg"
            title="Event Management Companies in Noida"
            description="Businesses looking for event management companies in Noida can get end-to-end event planning, venue coordination, stage and branding setup, technical production and event-day management for corporate functions, conferences, product launches, exhibitions and employee engagement programmes."
            date="2026-10-27"
            link="/event-management-companies-in-noida"
          />

          <Eventcard
            image="/assets/img/main/corporate-event-organiser-in-noida-fe.jpg"
            title="Corporate Event Organiser in Noida"
            description="Plan corporate conferences, annual sales meets, dealer meets, product launches and award ceremonies in Noida with professional event planning, venue coordination, stage setup, LED walls, AV production and on-site event management."
            date="2026-10-26"
            link="/corporate-event-organiser-in-noida"
          />

        </div>
      </div>
    </section>
      </main>
  )
}