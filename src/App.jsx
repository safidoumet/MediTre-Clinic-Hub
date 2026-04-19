import { useEffect, useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from "react-router-dom";

const USERS_KEY = "meditre_users_v1";
const SESSION_KEY = "meditre_session_v1";
const APPOINTMENTS_KEY = "meditre_appointments_v1";
const CUSTOM_DOCTORS_KEY = "meditre_custom_doctors_v1";

const services = [
  {
    title: "Cardiac Clinic",
    desc: "Advanced diagnostics, monitoring, and prevention programs for long-term heart health.",
    icon: "HEART",
  },
  {
    title: "General Medicine",
    desc: "Comprehensive primary care with personalized care pathways and digital follow-up.",
    icon: "CARE",
  },
  {
    title: "Smart Laboratory",
    desc: "Integrated lab platform with fast reporting and secure patient record delivery.",
    icon: "LAB",
  },
  {
    title: "Home & Recovery Care",
    desc: "Specialized post-treatment and post-surgery support through home visit programs.",
    icon: "HOME",
  },
  {
    title: "Pediatric Growth Unit",
    desc: "Preventive and developmental care designed for newborns, children, and adolescents.",
    icon: "KIDS",
  },
  {
    title: "Telemedicine Hub",
    desc: "Video consultation system with doctor notes, prescriptions, and appointment continuity.",
    icon: "VIDEO",
  },
];

const doctors = [
  {
    id: "lian-carter",
    name: "Dr. Lian Carter",
    specialty: "Cardiology",
    experience: "14 years",
    rate: "4.9",
    shift: "Mon-Fri | 09:00-17:00",
    location: "Cardio Unit - Floor 2",
    languages: "English, Arabic",
    education: "MD, Cardiology Fellowship - London Heart Institute",
    about:
      "Specialized in preventive cardiology, hypertension management, and long-term heart rehabilitation plans.",
  },
  {
    id: "youssef-hayes",
    name: "Dr. Youssef Hayes",
    specialty: "Internal Medicine",
    experience: "11 years",
    rate: "4.8",
    shift: "Mon-Sat | 10:00-18:00",
    location: "Internal Medicine Wing - Floor 1",
    languages: "English",
    education: "MD, Internal Medicine Residency - Toronto Medical University",
    about:
      "Focuses on chronic disease management, diabetes optimization, and integrated adult primary care.",
  },
  {
    id: "samar-collins",
    name: "Dr. Samar Collins",
    specialty: "Pediatrics",
    experience: "10 years",
    rate: "4.9",
    shift: "Sun-Thu | 08:00-16:00",
    location: "Children Care Center - Floor 3",
    languages: "English, French",
    education: "MD, Pediatric Fellowship - Royal Children Hospital",
    about:
      "Provides newborn-to-teen preventive care, growth tracking, and pediatric infection follow-up.",
  },
  {
    id: "rami-nash",
    name: "Dr. Rami Nash",
    specialty: "Orthopedics",
    experience: "12 years",
    rate: "4.7",
    shift: "Mon-Fri | 11:00-19:00",
    location: "Orthopedic & Mobility Unit - Floor 4",
    languages: "English, Arabic",
    education: "MD, Orthopedic Surgery Training - Berlin Trauma School",
    about:
      "Handles sports injuries, joint care, and non-surgical rehabilitation pathways with precision planning.",
  },
  {
    id: "maya-grant",
    name: "Dr. Maya Grant",
    specialty: "Dermatology",
    experience: "9 years",
    rate: "4.8",
    shift: "Tue-Sat | 09:30-16:30",
    location: "Dermatology Studio - Floor 2",
    languages: "English",
    education: "MD, Clinical Dermatology Fellowship - Vienna Skin Academy",
    about:
      "Experienced in medical dermatology, acne treatment plans, and advanced skin condition diagnostics.",
  },
  {
    id: "omar-blake",
    name: "Dr. Omar Blake",
    specialty: "Neurology",
    experience: "13 years",
    rate: "4.9",
    shift: "Mon-Fri | 08:30-15:30",
    location: "Neuro Clinic - Floor 5",
    languages: "English",
    education: "MD, Neurology Fellowship - Johns Neuro Institute",
    about:
      "Supports migraine, neuropathy, and neurodegenerative follow-up with structured treatment workflows.",
  },
];

const departments = [
  { name: "Emergency", status: "24/7", note: "Immediate stabilization and trauma handling" },
  { name: "Radiology", status: "Open", note: "X-Ray, CT, MRI with digital report center" },
  { name: "Rehabilitation", status: "Open", note: "Physical recovery plans and mobility coaching" },
  { name: "Women Health", status: "Open", note: "Maternal and gynecological dedicated care" },
  { name: "Pharmacy", status: "24/7", note: "In-clinic pharmacy with refill reminders" },
  { name: "Mental Wellness", status: "Open", note: "Counseling and psychiatry support programs" },
];

const blogs = [
  {
    title: "How Preventive Checkups Cut Long-Term Risk",
    category: "Prevention",
    readTime: "6 min",
    excerpt: "A practical routine for annual screening and what to measure by age group.",
  },
  {
    title: "Building a Family Healthcare Plan that Actually Works",
    category: "Family Care",
    readTime: "8 min",
    excerpt: "A complete structure for medications, schedules, and pediatric follow-up.",
  },
  {
    title: "Remote Follow-Up: What Can Be Managed Online",
    category: "Telemedicine",
    readTime: "5 min",
    excerpt: "When virtual consultation is enough and when in-person visits are essential.",
  },
];

const plans = [
  {
    title: "Starter Care",
    price: "$19",
    period: "/month",
    features: ["2 online consultations", "Personal digital health profile", "Medication reminders"],
  },
  {
    title: "Family Shield",
    price: "$49",
    period: "/month",
    featured: true,
    features: ["Up to 4 family members", "Discounted home visits", "24/7 support"],
  },
  {
    title: "Elite Pro",
    price: "$99",
    period: "/month",
    features: ["Weekly specialist follow-up", "Advanced progress reports", "Priority booking"],
  },
];

const testimonials = [
  {
    name: "Rana",
    role: "Cardiac Patient",
    quote: "I finally have a clear care plan, doctor continuity, and organized appointments.",
  },
  {
    name: "Nader",
    role: "Parent",
    quote: "Booking, pediatric reminders, and follow-up notes are all in one place now.",
  },
  {
    name: "Mais",
    role: "Family Plan Member",
    quote: "Our family shifted from reactive care to structured prevention and faster decisions.",
  },
];

const stats = [
  { label: "Active Patients", value: "18K+" },
  { label: "Specialist Doctors", value: "120+" },
  { label: "Successful Visits", value: "95K+" },
  { label: "User Rating", value: "4.9" },
  { label: "Departments", value: "16" },
  { label: "Avg. Booking Time", value: "2.3 min" },
];

const faqs = [
  {
    q: "Do I need an account to book appointments?",
    a: "Yes. Account creation lets us save your appointments, notes, and follow-up history securely.",
  },
  {
    q: "Can I book for family members?",
    a: "Family plans include member profiles so you can manage booking and reminders in one dashboard.",
  },
  {
    q: "Is telemedicine available for all departments?",
    a: "Most follow-up and consultation requests are supported online, except emergency and imaging procedures.",
  },
  {
    q: "How do I contact urgent support?",
    a: "Use the 24/7 emergency line shown in the contact page. Critical cases should go directly to ER.",
  },
];

const safeParse = (value, fallback) => {
  try {
    return JSON.parse(value) ?? fallback;
  } catch {
    return fallback;
  }
};

const getUsers = () => safeParse(localStorage.getItem(USERS_KEY), []);
const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));
const getAppointments = () => safeParse(localStorage.getItem(APPOINTMENTS_KEY), {});
const saveAppointments = (appointments) =>
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
const getCustomDoctors = () => safeParse(localStorage.getItem(CUSTOM_DOCTORS_KEY), []);
const saveCustomDoctors = (doctorsList) =>
  localStorage.setItem(CUSTOM_DOCTORS_KEY, JSON.stringify(doctorsList));

function HomePage({ stats }) {
  return (
    <>
      <section className="hero-grid">
        <article className="hero-copy">
          <p className="eyebrow">Integrated Medical Clinic Frontend</p>
          <h2>One complete clinic experience: care pathways, booking, departments, and patient dashboard</h2>
          <p>
            This project now behaves like a real clinic product with page routing, account flow,
            appointment tracking, medical modules, and modern visual consistency.
          </p>
          <div className="hero-buttons">
            <Link to="/plans" className="solid-btn">Start Subscription</Link>
            <Link to="/services" className="ghost-btn">Explore Services</Link>
            <Link to="/dashboard" className="ghost-btn">Open Dashboard</Link>
          </div>
          <div className="stats-grid">
            {stats.map((item) => (
              <div key={item.label} className="stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </article>
        <aside className="hero-panel">
          <p className="eyebrow">Care Signal</p>
          <h3>Today operations status</h3>
          <div className="kpi-line">
            <span>Patient Intake: 84%</span>
            <span>Lab Throughput: 91%</span>
            <span>Response SLA: 98%</span>
          </div>
          <p className="body-copy">
            All critical service channels are active and monitored in real time.
          </p>
        </aside>
      </section>

      <section className="section-wrap">
        <div className="section-head">
          <p>Why This Frontend Is Complete</p>
          <h3>Designed as a realistic product, not just a landing mockup</h3>
        </div>
        <div className="feature-row">
          <article className="feature-card">
            <h4>Page-Based Architecture</h4>
            <p>Each navbar item opens a dedicated page with focused content and UX hierarchy.</p>
          </article>
          <article className="feature-card">
            <h4>Patient Account Flow</h4>
            <p>Secure local registration, login, logout, and persistent session handling.</p>
          </article>
          <article className="feature-card">
            <h4>Clinical Dashboard</h4>
            <p>Appointment creation, personal metrics, and history tracking in one page.</p>
          </article>
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-head">
          <p>Client Stories</p>
          <h3>Real feedback from patients and family subscribers</h3>
        </div>
        <div className="cards-grid three-cols">
          {testimonials.map((item) => (
            <article key={item.name} className="quote-card">
              <p className="quote-text">"{item.quote}"</p>
              <div>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-head">
          <p>Latest Health Insights</p>
          <h3>Educational content that supports proactive care</h3>
        </div>
        <div className="cards-grid three-cols">
          {blogs.map((post) => (
            <article key={post.title} className="blog-card">
              <div className="blog-meta">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h4>{post.title}</h4>
              <p>{post.excerpt}</p>
              <button className="ghost-btn">Read Article</button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <section className="section-wrap two-col-layout">
        <article>
          <div className="section-head compact">
            <p>About MediTre Clinic</p>
            <h3>We combine clinical precision with modern product thinking</h3>
          </div>
          <p className="body-copy">
            MediTre is designed as a complete care ecosystem where patients, doctors, and clinic
            operations are connected through one consistent platform experience.
          </p>
          <p className="body-copy">
            From preventive programs to specialist workflows, every interaction is built around
            clarity, speed, and trust.
          </p>
          <div className="milestone-grid">
            <div><strong>2016</strong><span>Clinic launched</span></div>
            <div><strong>2020</strong><span>Telemedicine integrated</span></div>
            <div><strong>2026</strong><span>Unified digital operations</span></div>
          </div>
        </article>
        <aside className="feature-card">
          <h4>Digital Clinic Principles</h4>
          <p>Unified patient records.</p>
          <p>Fast booking and triage.</p>
          <p>Care continuity across departments.</p>
          <p>Data-driven treatment decisions.</p>
        </aside>
      </section>

      <section className="section-wrap">
        <div className="section-head">
          <p>Core Values</p>
          <h3>Clinical standards that shape every patient interaction</h3>
        </div>
        <div className="cards-grid four-cols">
          <article className="feature-card"><h4>Evidence-Based Care</h4><p>Decisions guided by validated protocols and measurable outcomes.</p></article>
          <article className="feature-card"><h4>Continuity</h4><p>Consistent follow-up from consultation through recovery.</p></article>
          <article className="feature-card"><h4>Patient Transparency</h4><p>Clear communication, progress visibility, and documented plans.</p></article>
          <article className="feature-card"><h4>Operational Speed</h4><p>Fast booking, responsive triage, and reduced waiting times.</p></article>
        </div>
      </section>
    </>
  );
}

function ServicesPage() {
  return (
    <>
      <section className="section-wrap two-col-layout">
        <article>
          <div className="section-head compact">
            <p>Advanced Services</p>
            <h3>Structured healthcare modules for a truly scalable product</h3>
          </div>
          <p className="body-copy">
            Each service line is mapped to an operational workflow including booking, diagnostics,
            treatment plan, and follow-up outcomes.
          </p>
          <div className="kpi-line">
            <span>Average wait time: 11 min</span>
            <span>Service satisfaction: 96%</span>
          </div>
        </article>
        <aside className="feature-card">
          <h4>Service Operations</h4>
          <p>Consultation -&gt; Diagnostics -&gt; Plan -&gt; Follow-up journey</p>
          <p>Average booking handling: under 3 minutes.</p>
          <p>Escalation path for urgent and emergency cases.</p>
        </aside>
      </section>

      <section className="section-wrap">
        <div className="cards-grid three-cols">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <div className="icon-badge">{service.icon}</div>
              <h4>{service.title}</h4>
              <p>{service.desc}</p>
              <button className="ghost-btn">Book This Service</button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function DepartmentsPage() {
  return (
    <>
      <section className="section-wrap">
        <div className="section-head">
          <p>Departments</p>
          <h3>Integrated departments with operational visibility</h3>
        </div>
        <div className="cards-grid three-cols">
          {departments.map((department) => (
            <article key={department.name} className="department-card">
              <h4>{department.name}</h4>
              <span className="status-pill">{department.status}</span>
              <p>{department.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-head">
          <p>Frequently Asked Questions</p>
          <h3>Everything patients usually ask before booking</h3>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <article key={item.q} className="faq-item">
              <h4>{item.q}</h4>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function DoctorsPage({ doctorList, onAddDoctor }) {
  const [doctorForm, setDoctorForm] = useState({
    name: "",
    specialty: "",
    experience: "",
    rate: "",
    shift: "",
    location: "",
    languages: "",
    education: "",
    about: "",
  });

  const handleDoctorSubmit = (event) => {
    event.preventDefault();
    if (!doctorForm.name.trim() || !doctorForm.specialty.trim()) return;
    onAddDoctor(doctorForm);
    setDoctorForm({
      name: "",
      specialty: "",
      experience: "",
      rate: "",
      shift: "",
      location: "",
      languages: "",
      education: "",
      about: "",
    });
  };

  return (
    <>
      <section className="section-wrap two-col-layout">
        <article>
          <div className="section-head compact">
            <p>Medical Team</p>
            <h3>Multidisciplinary specialists with coordinated care workflows</h3>
          </div>
          <p className="body-copy">
            Our physicians collaborate across specialties to reduce diagnosis gaps and improve
            treatment outcomes for complex and chronic cases.
          </p>
          <Link to="/dashboard" className="solid-btn">Book with a Specialist</Link>
        </article>
        <aside className="feature-card">
          <h4>Team Coordination</h4>
          <p>Multi-specialty case review every morning.</p>
          <p>Shared notes and treatment plans.</p>
          <p>Patient-first communication standards.</p>
        </aside>
      </section>

      <section className="section-wrap">
        <div className="cards-grid three-cols doctors-grid">
          {doctorList.map((doctor) => (
            <Link key={doctor.id} to={`/doctors/${doctor.id}`} className="doctor-link-card">
              <article className="doctor-card">
                <div className="avatar">{doctor.name.split(" ")[1]?.slice(0, 1) || "D"}</div>
                <h4>{doctor.name}</h4>
                <p>{doctor.specialty}</p>
                <div className="doctor-meta">
                  <span>{doctor.experience}</span>
                  <span>{doctor.rate}</span>
                </div>
                <small>{doctor.shift}</small>
                <p className="doctor-open-profile">View Full Doctor Profile</p>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-head">
          <p>Add New Doctor</p>
          <h3>Enter doctor details and add directly to your doctors list</h3>
        </div>
        <form className="contact-form" onSubmit={handleDoctorSubmit}>
          <label>
            Full Name
            <input
              type="text"
              value={doctorForm.name}
              onChange={(event) =>
                setDoctorForm((prev) => ({ ...prev, name: event.target.value }))
              }
              required
            />
          </label>
          <label>
            Specialty
            <input
              type="text"
              value={doctorForm.specialty}
              onChange={(event) =>
                setDoctorForm((prev) => ({ ...prev, specialty: event.target.value }))
              }
              required
            />
          </label>
          <label>
            Experience
            <input
              type="text"
              placeholder="e.g. 7 years"
              value={doctorForm.experience}
              onChange={(event) =>
                setDoctorForm((prev) => ({ ...prev, experience: event.target.value }))
              }
            />
          </label>
          <label>
            Rating
            <input
              type="text"
              placeholder="e.g. 4.8"
              value={doctorForm.rate}
              onChange={(event) =>
                setDoctorForm((prev) => ({ ...prev, rate: event.target.value }))
              }
            />
          </label>
          <label>
            Shift
            <input
              type="text"
              placeholder="e.g. Mon-Fri | 09:00-17:00"
              value={doctorForm.shift}
              onChange={(event) =>
                setDoctorForm((prev) => ({ ...prev, shift: event.target.value }))
              }
            />
          </label>
          <label>
            Location
            <input
              type="text"
              value={doctorForm.location}
              onChange={(event) =>
                setDoctorForm((prev) => ({ ...prev, location: event.target.value }))
              }
            />
          </label>
          <label>
            Languages
            <input
              type="text"
              value={doctorForm.languages}
              onChange={(event) =>
                setDoctorForm((prev) => ({ ...prev, languages: event.target.value }))
              }
            />
          </label>
          <label>
            Education
            <input
              type="text"
              value={doctorForm.education}
              onChange={(event) =>
                setDoctorForm((prev) => ({ ...prev, education: event.target.value }))
              }
            />
          </label>
          <label>
            About
            <textarea
              rows={4}
              value={doctorForm.about}
              onChange={(event) =>
                setDoctorForm((prev) => ({ ...prev, about: event.target.value }))
              }
            />
          </label>
          <button className="solid-btn" type="submit">Add Doctor</button>
        </form>
      </section>
    </>
  );
}

function DoctorDetailsPage({ doctorList }) {
  const { doctorId } = useParams();
  const doctor = doctorList.find((item) => item.id === doctorId);

  if (!doctor) {
    return (
      <section className="section-wrap">
        <div className="section-head">
          <p>Doctor Not Found</p>
          <h3>The selected doctor profile is unavailable.</h3>
        </div>
        <div className="hero-buttons" style={{ marginTop: "1rem" }}>
          <Link className="solid-btn" to="/doctors">Back to Doctors</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="section-wrap two-col-layout">
        <article>
          <div className="section-head compact">
            <p>Doctor Profile</p>
            <h3>{doctor.name}</h3>
          </div>
          <p className="body-copy">{doctor.about}</p>
          <div className="doctor-detail-list">
            <div><strong>Specialty:</strong><span>{doctor.specialty}</span></div>
            <div><strong>Experience:</strong><span>{doctor.experience}</span></div>
            <div><strong>Rating:</strong><span>{doctor.rate}</span></div>
            <div><strong>Shift:</strong><span>{doctor.shift}</span></div>
            <div><strong>Location:</strong><span>{doctor.location}</span></div>
            <div><strong>Languages:</strong><span>{doctor.languages}</span></div>
            <div><strong>Education:</strong><span>{doctor.education}</span></div>
          </div>
          <div className="hero-buttons">
            <Link className="solid-btn" to="/dashboard">Book with {doctor.name.split(" ")[1]}</Link>
            <Link className="ghost-btn" to="/doctors">Back to Doctors</Link>
          </div>
        </article>
        <aside className="feature-card">
          <h4>Consultation Highlights</h4>
          <p>Detailed case review and structured treatment planning.</p>
          <p>Digital follow-up notes after every consultation.</p>
          <p>Coordination with lab and imaging departments when needed.</p>
          <p>Priority escalation route for urgent patient updates.</p>
        </aside>
      </section>
    </>
  );
}

function PlansPage() {
  return (
    <>
      <section className="section-wrap plans-showcase">
        <div className="plans-intro">
          <div className="section-head">
            <p>Subscription Plans</p>
            <h3>A brand-new pricing experience with clearer value by tier</h3>
          </div>
          <div className="billing-chip">
            <span>Monthly billing</span>
            <strong>Cancel anytime</strong>
          </div>
        </div>

        <div className="plans-alt-grid">
          {plans.map((plan, index) => (
            <article key={plan.title} className={`plan-alt-card ${plan.featured ? "featured" : ""}`}>
              <div className="plan-alt-head">
                <p>{plan.featured ? "Best Value" : `Tier ${index + 1}`}</p>
                <h4>{plan.title}</h4>
              </div>

              <div className="plan-alt-price">
                <strong>{plan.price}</strong>
                <span>{plan.period}</span>
              </div>

              <ul className="plan-feature-list">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span>+</span>
                    <p>{feature}</p>
                  </li>
                ))}
              </ul>

              <div className="plan-alt-foot">
                <p>{plan.featured ? "Recommended for most clinic users" : "Flexible for focused needs"}</p>
              </div>

              <Link className="solid-btn" to={`/checkout?plan=${encodeURIComponent(plan.title)}`}>
                Choose Plan
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-head">
          <p>Plan Comparison Snapshot</p>
          <h3>Quick side-by-side view for faster decisions</h3>
        </div>
        <div className="plans-matrix-grid">
          <article className="matrix-card">
            <h4>Starter Care</h4>
            <p>Best for individual preventive care and occasional consultation.</p>
            <ul>
              <li>Basic telemedicine</li>
              <li>1 member profile</li>
              <li>No dedicated coordinator</li>
            </ul>
          </article>
          <article className="matrix-card featured">
            <h4>Family Shield</h4>
            <p>Ideal for households that need coordinated appointments and follow-up.</p>
            <ul>
              <li>Advanced telemedicine</li>
              <li>Up to 4 family members</li>
              <li>Discounted home visits</li>
            </ul>
          </article>
          <article className="matrix-card">
            <h4>Elite Pro</h4>
            <p>High-touch plan with priority care, coordinator support, and faster escalation.</p>
            <ul>
              <li>Priority telemedicine</li>
              <li>Up to 8 member profiles</li>
              <li>Dedicated coordinator</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}

function CheckoutPage() {
  const location = useLocation();
  const selectedPlan = new URLSearchParams(location.search).get("plan") || "Starter Care";

  return (
    <section className="section-wrap">
      <div className="section-head">
        <p>Checkout</p>
        <h3>Complete your subscription for {selectedPlan}</h3>
      </div>
      <div className="data-card" style={{ marginTop: "1rem" }}>
        <p>
          You selected <strong>{selectedPlan}</strong>. This is your checkout step where payment and
          billing details would be finalized.
        </p>
        <div className="hero-buttons">
          <Link className="solid-btn" to="/dashboard">Continue to Dashboard</Link>
          <Link className="ghost-btn" to="/plans">Back to Plans</Link>
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <>
      <section className="section-wrap two-col-layout">
        <article>
          <div className="section-head compact">
            <p>Contact Center</p>
            <h3>Talk to scheduling, support, or emergency triage</h3>
          </div>
          <div className="contact-list">
            <div><strong>Main Line:</strong><span>+963 997 987 219</span></div>
            <div><strong>Emergency:</strong><span>+963 997 000 911</span></div>
            <div><strong>Email:</strong><span>support@meditreclinic.com</span></div>
            <div><strong>Address:</strong><span>Health District, Building 8, Floor 2</span></div>
          </div>
        </article>
        <aside className="feature-card">
          <h4>Contact Priorities</h4>
          <p>Urgent support routing.</p>
          <p>Scheduling and insurance assistance.</p>
          <p>Rapid follow-up coordination.</p>
        </aside>
      </section>

      <section className="section-wrap">
        <div className="section-head">
          <p>Send a Message</p>
          <h3>We respond within one business day</h3>
        </div>
        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <label>Full Name<input type="text" placeholder="Enter your full name" required /></label>
          <label>Email<input type="email" placeholder="Enter your email" required /></label>
          <label>Subject<input type="text" placeholder="What do you need help with?" required /></label>
          <label>Message<textarea rows={5} placeholder="Write your message" required /></label>
          <button className="solid-btn" type="submit">Submit Message</button>
        </form>
      </section>
    </>
  );
}

function DashboardPage({
  authUser,
  openAuth,
  userAppointments,
  dashboardStats,
  appointmentForm,
  setAppointmentForm,
  createAppointment,
  doctorList,
}) {
  return (
    <section className="section-wrap dashboard-wrap">
      <div className="section-head">
        <p>User Dashboard</p>
        <h3>{authUser ? `Welcome ${authUser.name}, this is your dashboard` : "Sign in to unlock your dashboard"}</h3>
      </div>

      {!authUser && (
        <div className="empty-auth-card">
          <p>Create an account or sign in to save bookings and track activity.</p>
          <div className="hero-buttons">
            <button className="solid-btn" onClick={() => openAuth("register")}>Create Account Now</button>
            <button className="ghost-btn" onClick={() => openAuth("login")}>Login</button>
          </div>
        </div>
      )}

      {authUser && (
        <div className="dashboard-grid">
          <div className="dashboard-col">
            <div className="mini-stats-grid">
              {dashboardStats.map((item) => (
                <article key={item.label} className="mini-card">
                  <h4>{item.value}</h4>
                  <p>{item.label}</p>
                </article>
              ))}
            </div>

            <article className="data-card">
              <h4>Upcoming Appointments</h4>
              {userAppointments.length === 0 ? (
                <p className="muted">No appointments yet.</p>
              ) : (
                <div className="appointments-list">
                  {userAppointments.map((item) => (
                    <div key={item.id} className="appointment-item">
                      <div>
                        <strong>{item.doctor}</strong>
                        <p>{item.note || "No note provided"}</p>
                      </div>
                      <span>{item.date} - {item.time}</span>
                    </div>
                  ))}
                </div>
              )}
            </article>
          </div>

          <article className="data-card booking-card">
            <h4>Book a New Appointment</h4>
            <form onSubmit={createAppointment} className="booking-form">
              <label>
                Doctor
                <select
                  value={appointmentForm.doctor}
                  onChange={(e) => setAppointmentForm((prev) => ({ ...prev, doctor: e.target.value }))}
                >
                  {doctorList.map((doctor) => (
                    <option key={doctor.name} value={doctor.name}>{doctor.name} - {doctor.specialty}</option>
                  ))}
                </select>
              </label>
              <label>
                Date
                <input
                  type="date"
                  value={appointmentForm.date}
                  onChange={(e) => setAppointmentForm((prev) => ({ ...prev, date: e.target.value }))}
                  required
                />
              </label>
              <label>
                Time
                <input
                  type="time"
                  value={appointmentForm.time}
                  onChange={(e) => setAppointmentForm((prev) => ({ ...prev, time: e.target.value }))}
                  required
                />
              </label>
              <label>
                Note
                <textarea
                  rows={3}
                  placeholder="Reason for visit"
                  value={appointmentForm.note}
                  onChange={(e) => setAppointmentForm((prev) => ({ ...prev, note: e.target.value }))}
                />
              </label>
              <button className="solid-btn" type="submit">Confirm Booking</button>
            </form>
          </article>
        </div>
      )}
    </section>
  );
}

function AppContent() {
  const [customDoctors, setCustomDoctors] = useState(() => getCustomDoctors());
  const doctorList = useMemo(() => [...doctors, ...customDoctors], [customDoctors]);
  const [authUser, setAuthUser] = useState(() => safeParse(localStorage.getItem(SESSION_KEY), null));
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authMessage, setAuthMessage] = useState("");
  const [registerForm, setRegisterForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [appointmentForm, setAppointmentForm] = useState({
    date: "",
    time: "",
    doctor: doctors[0].name,
    note: "",
  });

  const handleAddDoctor = (formData) => {
    const id = `${formData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    const newDoctor = {
      id,
      name: formData.name.trim(),
      specialty: formData.specialty.trim(),
      experience: formData.experience.trim() || "Not provided",
      rate: formData.rate.trim() || "N/A",
      shift: formData.shift.trim() || "Not specified",
      location: formData.location.trim() || "Not specified",
      languages: formData.languages.trim() || "Not specified",
      education: formData.education.trim() || "Not specified",
      about: formData.about.trim() || "Profile details will be updated soon.",
    };

    const nextDoctors = [newDoctor, ...customDoctors];
    setCustomDoctors(nextDoctors);
    saveCustomDoctors(nextDoctors);
  };

  useEffect(() => {
    const onStorage = () => setAuthUser(safeParse(localStorage.getItem(SESSION_KEY), null));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const userAppointments = useMemo(() => {
    if (!authUser?.email) return [];
    const allAppointments = getAppointments();
    return allAppointments[authUser.email] || [];
  }, [authUser]);

  const dashboardStats = useMemo(
    () => [
      { label: "Your Appointments", value: userAppointments.length },
      { label: "Preferred Doctor", value: userAppointments[0]?.doctor || "-" },
      { label: "Latest Date", value: userAppointments[0]?.date || "None" },
    ],
    [userAppointments]
  );

  const resetAuthForms = () => {
    setLoginForm({ email: "", password: "" });
    setRegisterForm({ name: "", email: "", password: "", confirmPassword: "" });
  };

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthOpen(true);
    setAuthMessage("");
  };

  const closeAuth = () => {
    setAuthOpen(false);
    setAuthMessage("");
    resetAuthForms();
  };

  const handleRegister = (event) => {
    event.preventDefault();
    const name = registerForm.name.trim();
    const email = registerForm.email.trim().toLowerCase();

    if (!name || !email || !registerForm.password) {
      setAuthMessage("Please fill in all required fields.");
      return;
    }
    if (registerForm.password.length < 6) {
      setAuthMessage("Password must be at least 6 characters.");
      return;
    }
    if (registerForm.password !== registerForm.confirmPassword) {
      setAuthMessage("Password confirmation does not match.");
      return;
    }

    const users = getUsers();
    if (users.some((user) => user.email === email)) {
      setAuthMessage("This email is already registered.");
      return;
    }

    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password: registerForm.password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    setAuthUser(sessionUser);
    closeAuth();
  };

  const handleLogin = (event) => {
    event.preventDefault();
    const email = loginForm.email.trim().toLowerCase();
    const password = loginForm.password;
    const users = getUsers();
    const foundUser = users.find((user) => user.email === email && user.password === password);

    if (!foundUser) {
      setAuthMessage("Invalid login credentials.");
      return;
    }

    const sessionUser = { id: foundUser.id, name: foundUser.name, email: foundUser.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    setAuthUser(sessionUser);
    closeAuth();
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY);
    setAuthUser(null);
  };

  const createAppointment = (event) => {
    event.preventDefault();
    if (!authUser?.email || !appointmentForm.date || !appointmentForm.time) return;

    const allAppointments = getAppointments();
    const userList = allAppointments[authUser.email] || [];

    const appointment = {
      id: crypto.randomUUID(),
      doctor: appointmentForm.doctor,
      date: appointmentForm.date,
      time: appointmentForm.time,
      note: appointmentForm.note.trim(),
      createdAt: new Date().toISOString(),
    };

    allAppointments[authUser.email] = [appointment, ...userList].slice(0, 20);
    saveAppointments(allAppointments);

    setAppointmentForm({ date: "", time: "", doctor: doctorList[0]?.name || "", note: "" });
    setAuthUser((prev) => (prev ? { ...prev } : prev));
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-wrap">
          <Link to="/" className="brand-home-link">
            <div className="brand-mark">M+</div>
            <div>
              <p className="brand-kicker">Integrated Clinic System</p>
              <h1>MediTre Medical Center</h1>
            </div>
          </Link>
        </div>

        <nav className="nav-links">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/departments">Departments</NavLink>
          <NavLink to="/doctors">Doctors</NavLink>
          <NavLink to="/plans">Plans</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div className="auth-actions">
          {authUser ? (
            <>
              <span className="welcome-chip">{authUser.name}</span>
              <button className="ghost-btn" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button className="ghost-btn" onClick={() => openAuth("login")}>Login</button>
              <button className="solid-btn" onClick={() => openAuth("register")}>Create Account</button>
            </>
          )}
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage stats={stats} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/doctors" element={<DoctorsPage doctorList={doctorList} onAddDoctor={handleAddDoctor} />} />
          <Route path="/doctors/:doctorId" element={<DoctorDetailsPage doctorList={doctorList} />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/dashboard"
            element={
              <DashboardPage
                authUser={authUser}
                openAuth={openAuth}
                userAppointments={userAppointments}
                dashboardStats={dashboardStats}
                appointmentForm={appointmentForm}
                setAppointmentForm={setAppointmentForm}
                createAppointment={createAppointment}
                doctorList={doctorList}
              />
            }
          />
          <Route path="*" element={<HomePage stats={stats} />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>2026 MediTre Medical Center. Complete Frontend Clinic Experience. Copyright safi doumet.</p>
      </footer>

      {authOpen && (
        <div className="auth-backdrop" onClick={closeAuth}>
          <div className="auth-modal" onClick={(event) => event.stopPropagation()}>
            <div className="auth-head">
              <h3>{authMode === "login" ? "Login" : "Create Account"}</h3>
              <button className="close-btn" onClick={closeAuth}>X</button>
            </div>

            {authMode === "login" ? (
              <form onSubmit={handleLogin} className="auth-form">
                <label>
                  Email
                  <input
                    type="email"
                    value={loginForm.email}
                    onChange={(event) =>
                      setLoginForm((prev) => ({ ...prev, email: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  Password
                  <input
                    type="password"
                    value={loginForm.password}
                    onChange={(event) =>
                      setLoginForm((prev) => ({ ...prev, password: event.target.value }))
                    }
                    required
                  />
                </label>
                {authMessage && <p className="form-error">{authMessage}</p>}
                <button className="solid-btn" type="submit">Login</button>
                <button
                  type="button"
                  className="switch-btn"
                  onClick={() => {
                    setAuthMode("register");
                    setAuthMessage("");
                  }}
                >
                  No account? Create one
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="auth-form">
                <label>
                  Full Name
                  <input
                    type="text"
                    value={registerForm.name}
                    onChange={(event) =>
                      setRegisterForm((prev) => ({ ...prev, name: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    value={registerForm.email}
                    onChange={(event) =>
                      setRegisterForm((prev) => ({ ...prev, email: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  Password
                  <input
                    type="password"
                    value={registerForm.password}
                    onChange={(event) =>
                      setRegisterForm((prev) => ({ ...prev, password: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  Confirm Password
                  <input
                    type="password"
                    value={registerForm.confirmPassword}
                    onChange={(event) =>
                      setRegisterForm((prev) => ({ ...prev, confirmPassword: event.target.value }))
                    }
                    required
                  />
                </label>
                {authMessage && <p className="form-error">{authMessage}</p>}
                <button className="solid-btn" type="submit">Create Account</button>
                <button
                  type="button"
                  className="switch-btn"
                  onClick={() => {
                    setAuthMode("login");
                    setAuthMessage("");
                  }}
                >
                  Already have an account? Login
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
