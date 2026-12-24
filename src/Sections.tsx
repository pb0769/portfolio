import { useRef, useState, type SubmitEvent } from "react";
import { limits, validateMessage } from "./contact";
import { Flag } from "lucide-react";
import {
  ACHIEVEMENTS,
  EXPERIENCES,
  PROJECTS,
  SOCIALS,
  STACK,
  TECH_COLLAGE,
} from "./content";
import { Portrait } from "./Portrait";
import {
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  MailIcon,
  ArrowIcon,
} from "./icons";

function Head({
  lap,
  title,
  sub,
}: {
  lap: string;
  title: [string, string];
  sub: string;
}) {
  return (
    <div className="pit-reveal">
      <span className="sector-tag">
        <span className="dot" />
        {lap}
      </span>
      <h2 className="section-title display">
        {title[0]}
        <br />
        {title[1]}
      </h2>
      <p className="section-subtitle">{sub}</p>
    </div>
  );
}

/* ---------------- ABOUT ---------------- */
export function About() {
  return (
    <section id="about">
      <div className="pit-container">
        <Head
          lap="LAP 02 · Driver Profile"
          title={["Behind", "the Visor."]}
          sub="Bioengineering student at IIT Jodhpur — I build across Robotic systems, and ML systems, and care about getting the details right."
        />
        <div className="pit-about-grid">
          <div className="pit-driver-card pit-reveal">
            <div className="pit-driver-photo">
              <span className="pit-driver-num">44</span>
              <Portrait slot="profile" />
            </div>
            <div className="pit-driver-info">
              <div className="name display">P. BANSAL</div>
              <div className="team mono">Team IIT Jodhpur · 2025–29</div>
            </div>
            <div className="pit-driver-socials">
              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </a>
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href={SOCIALS.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
              >
                <LeetCodeIcon />
              </a>
              <a href={`mailto:${SOCIALS.email}`} aria-label="Email">
                <MailIcon />
              </a>
            </div>
          </div>

          <div className="pit-bio pit-reveal">
            <p>
              I'm <strong>Parth Bansal</strong>, a B.Tech student in{" "}
              <strong>Bioengineering at IIT Jodhpur</strong>. I enjoy building
              things that bring engineering ideas to life, from robotics and
              embedded systems to software and machine learning. I like working
              across different layers of a system and turning concepts into
              functional solutions.
            </p>
            <p>
              My work spans{" "}
              <span className="hl">
                robotics, embedded systems, and software development
              </span>
              . From working on <strong>TARS</strong>, a robot integrating
              computer vision and voice-based control, to developing mechanical
              and electronics systems for <strong>DD Robocon 2026</strong>, I'm
              drawn to problems where the engineering matters as much as the
              result.
            </p>
            <p>
              Beyond engineering, you'll usually find me following{" "}
              <span className="hl">Formula 1</span>, keeping up with{" "}
              <strong>tennis</strong>. I enjoy the strategy and engineering
              behind motorsport, and a little of that personality finds its way
              into how this portfolio is designed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- EXPERIENCE ---------------- */
export function Experience() {
  return (
    <section id="experience">
      <div className="pit-container">
        <Head
          lap="LAP 03 · Race History"
          title={["On the", "Grid."]}
          sub="Internship & Mentorship across Business Development and Robotics"
        />
        <div className="pit-exp-list">
          {EXPERIENCES.map((e) => (
            <article
              key={e.team}
              className="pit-exp pit-reveal"
              style={{ ["--ax" as string]: e.accent }}
            >
              <div className="pit-exp-mark">
                <img className="pit-logo" alt="" src={e.logo}
                  width={76} height={48} loading="lazy" decoding="async" />
              </div>
              <div>
                <h3 className="pit-exp-team display">{e.team}</h3>
                <div className="pit-exp-role mono">{e.role}</div>
                <p className="pit-exp-desc">{e.summary}</p>
                <div className="pit-exp-tech">
                  {e.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="pit-exp-side">
                <span className="pit-exp-period mono">{e.period}</span>
                {e.active && (
                  <span className="pit-badge live">
                    <span className="d" />
                    LIVE
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- SETUP (skills) ---------------- */
export function Setup() {
  return (
    <section id="setup" className="pit-setup">
      <div className="pit-setup-bg" aria-hidden>
        {Array.from({ length: 24 }).flatMap((_, row) =>
          TECH_COLLAGE.map((_, i) => (
            <i
              key={`${row}-${i}`}
              className={TECH_COLLAGE[(i + row * 9) % TECH_COLLAGE.length]}
            />
          )),
        )}
      </div>
      <div
        className="pit-container"
        style={{ position: "relative", zIndex: 1 }}
      >
        <Head
          lap="LAP 04 · Car Setup Sheet"
          title={["The Garage,", "End to End."]}
          sub="From front-wing front-end to rear-axle backend — the toolkit I run when I'm building, training, and shipping."
        />
        <div className="pit-stack-grid">
          {STACK.map((s) => (
            <div key={s.name} className="pit-stack pit-reveal">
              <div className="pit-stack-head">
                <h3 className="name display">{s.name}</h3>
                <div className="badge mono">
                  <span className={`pit-compound ${s.compound}`} />
                  {s.label}
                </div>
              </div>
              <div className="pit-pills">
                {s.pills.map((p) => (
                  <span key={p} className="pit-pill">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PODIUM ---------------- */
export function Podium() {
  return (
    <section id="podium">
      <div className="pit-container">
        <Head
          lap="LAP 05 · Podium Finishes"
          title={["On the", "Podium."]}
          sub="National-level competitions and the teams I've led where the work cleared the gap."
        />
        <div className="pit-ach-list">
          {ACHIEVEMENTS.map((a) => (
            <article key={a.event} className="pit-ach pit-reveal">
              <div className="pit-ach-trophy">
                {a.place === "Participant" ? (
                  <Flag
                    className="pit-trophy-img"
                    color="var(--teal)"
                    aria-hidden
                  />
                ) : (
                  <img
                    src={a.place === "Lead" ? "/cap.svg" : "/trophy.svg"}
                    className={
                      a.place === "Lead"
                        ? "pit-trophy-img"
                        : "pit-trophy-img pit-trophy-bronze"
                    }
                    alt=""
                    loading="lazy"
                  />
                )}
                <span className="pit-ach-place mono">{a.place}</span>
              </div>
              <div className="pit-ach-meta">
                <h3 className="pit-ach-event display">{a.event}</h3>
                <p className="pit-ach-desc">{a.desc}</p>
                <div className="pit-ach-tags">
                  {a.tags.map((t) => (
                    <span key={t} className="pit-ach-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pit-ach-side">
                <div className="pit-ach-year display">{a.year}</div>
                <div className="pit-ach-cat mono">{a.cat}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROJECTS ---------------- */
export function Projects() {
  return (
    <section id="projects">
      <div className="pit-container">
        <Head
          lap="LAP 06 · Race Highlights"
          title={["Builds &", "Battles."]}
          sub="Selected projects across robotics, autonomous systems, embedded engineering, and software development."
        />
        <div className="pit-proj-list">
          {PROJECTS.map((p, i) => (
            <article
              key={p.title}
              className={`pit-proj pit-reveal${i % 2 === 1 ? " rev" : ""}`}
            >
              <a
                className={p.sourcePreview ? "pit-proj-img source-preview" : "pit-proj-img"}
                href={p.links[0].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={p.links[0].label + " — " + p.title}
              >
                <span className="pit-proj-num mono">
                  {"// Build " + String(i + 1).padStart(2, "0")}
                </span>
                <img src={p.img} alt={p.alt} loading="lazy" />
              </a>
              <div className="pit-proj-body">
                <div>
                  <div className="pit-proj-cat mono">{p.cat}</div>
                  <h3 className="pit-proj-title display">{p.title}</h3>
                  <p className="pit-proj-desc">{p.desc}</p>
                </div>
                <div className="pit-proj-tech">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="pit-proj-stats">
                  {p.stats.map((s) => (
                    <div key={s.lbl} className="pit-proj-stat">
                      <div className="lbl">{s.lbl}</div>
                      <div className="val">{s.val}</div>
                    </div>
                  ))}
                </div>
                <div className="pit-proj-actions">
                  {p.links.map((l, index) => (
                    <a
                      key={l.label}
                      className={`pit-proj-btn ${index === 0 ? "primary" : "ghost"}`}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.label}
                      {index === 0 && <ArrowIcon />}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const busy = useRef(false);
  const requestId = useRef("");

  function resetStatus() {
    requestId.current = "";
    setStatus("idle");
  }

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const result = validateMessage(Object.fromEntries(values));
    if ("error" in result) {
      setError(result.error);
      setStatus("error");
      form.querySelector<HTMLElement>('[name="' + result.field + '"]')?.focus();
      return;
    }
    busy.current = true;
    setStatus("sending");
    try {
      requestId.current ||= crypto.randomUUID();
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.data, id: requestId.current, website: values.get("website"),
        }),
        signal: AbortSignal.timeout(15_000),
        redirect: "error",
      });
      if (response.ok && (await response.json())?.accepted === true) {
        form.reset();
        requestId.current = "";
        setStatus("sent");
      } else {
        setError(response.status === 429
          ? "Too many attempts. Please wait a minute and retry."
          : response.status === 503
            ? "Messaging is unavailable. Please try later or use the Direct Channel address."
            : "We couldn't confirm your message. Please retry or use the Direct Channel address.");
        setStatus("error");
      }
    } catch {
      setError("We couldn't confirm your message. Check your connection and retry.");
      setStatus("error");
    } finally {
      busy.current = false;
    }
  }

  const sending = status === "sending";
  return (
    <section id="contact" style={{ paddingBottom: 70 }}>
      <div className="pit-container">
        <Head
          lap="LAP 07 · Pit Radio"
          title={["Box Box.", "Let's Talk."]}
          sub="Open to internships, research collaborations, and freelance builds — or a conversation about either Hamilton's championship count or your next Robotics Projects or ML pipeline."
        />
        <div className="pit-contact-grid">
          <form
            className="pit-form pit-reveal"
            onSubmit={onSubmit}
            onInput={resetStatus}
            method="post"
            action="/api/contact"
            autoComplete="off"
          >
            <div className="pit-form-head">
              <span className="lbl">{"// Send a Message"}</span>
            </div>
            <input hidden tabIndex={-1} name="website" autoComplete="off" aria-hidden="true" />
            <div className="pit-form-row">
              <div className="pit-field">
                <label htmlFor="cname">Your Name</label>
                <input
                  id="cname"
                  name="name"
                  type="text"
                  maxLength={limits.name}
                  readOnly={sending}
                  required
                  placeholder="Your name"
                />
              </div>
              <div className="pit-field">
                <label htmlFor="cemail">Email Address</label>
                <input
                  id="cemail"
                  name="email"
                  type="email"
                  maxLength={limits.email}
                  readOnly={sending}
                  required
                  placeholder="you@email.com"
                />
              </div>
            </div>
            <div className="pit-field full">
              <label htmlFor="csubject">Subject</label>
              <input
                id="csubject"
                name="subject"
                type="text"
                required
                maxLength={limits.subject}
                readOnly={sending}
                placeholder="What's this about?"
              />
            </div>
            <div className="pit-field full">
              <label htmlFor="cmsg">Message</label>
              <textarea
                id="cmsg"
                name="message"
                required
                maxLength={limits.message}
                readOnly={sending}
                placeholder="Write your message..."
              />
            </div>
            <button type="submit" className="pit-submit" disabled={sending} aria-busy={sending}>
              {sending ? "Transmitting..." : "Transmit Message"} <ArrowIcon />
            </button>
            <div className="mail-status" role="status" aria-atomic="true">
              {sending && <span className="sr-only">Transmitting message</span>}
              {status === "sent" && (
                <p>
                  <strong className="mono">MESSAGE TRANSMITTED SUCCESSFULLY.</strong>
                  Thanks for reaching out. I'll get back to you soon.
                </p>
              )}
              {status === "error" && <p className="mail-error">{error}</p>}
            </div>
          </form>

          <div className="pit-contact-side">
            <div className="pit-ccard pit-reveal">
              <div className="lbl">{"// Direct Channel"}</div>
              <a className="val" href={`mailto:${SOCIALS.email}`}>
                {SOCIALS.email}
              </a>
            </div>
            <div className="pit-ccard pit-reveal">
              <div className="lbl">{"// Pit Wall"}</div>
              <span className="val">{SOCIALS.phone}</span>
            </div>
            <div
              className="pit-ccard pit-reveal"
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
            >
              <div className="lbl">{"// Pit Crew"}</div>
              <div className="pit-socials">
                <a
                  href={SOCIALS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon /> LinkedIn
                </a>
                <a
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon /> GitHub
                </a>
                <a
                  href={SOCIALS.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LeetCodeIcon /> LeetCode
                </a>
                <a href={`mailto:${SOCIALS.email}`}>
                  <MailIcon /> Mail
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
