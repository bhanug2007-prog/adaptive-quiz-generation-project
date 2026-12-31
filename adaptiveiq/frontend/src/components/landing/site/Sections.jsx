import { useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, BookOpen, CalendarClock, ChartColumn, CircleCheck, ClipboardCheck, ClipboardList, FileCheck,
  GraduationCap, ListChecks, NotebookPen, Presentation, Target, TrendingUp,
} from 'lucide-react'
import {
  AdaptiveMock, AnalyticsMock, ApprovalMock, CreateMock, GeneratedMock, HeatmapMock, MasteryMock, PlayerMock, Preview, QuizMock, RevisionMock,
} from './Mockups'
import { Tilt, useParallax } from './motion'

function SectionHead({ eyebrow, title, lead, id, align = 'left' }) {
  return (
    <header className={`s-head s-head--${align}`} data-reveal>
      {eyebrow && <p className="s-eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {lead && <p className="s-lead">{lead}</p>}
    </header>
  )
}

/* A — hero */
export function Hero() {
  const grid = useRef(null)
  useParallax(grid, -0.08, 40)
  return (
    <section className="s-hero" aria-labelledby="hero-title">
      <div className="s-hero__grid-bg" ref={grid} aria-hidden="true" />
      <div className="s-wrap s-hero__layout">
        <div className="s-hero__copy">
          <p className="s-eyebrow" data-reveal>Learn smarter</p>
          <h1 id="hero-title" data-reveal style={{ '--d': 1 }}>Turn your syllabus into a smarter way to learn.</h1>
          <p className="s-hero__lead" data-reveal style={{ '--d': 2 }}>
            Create quizzes from course topics, then see what students understand and what they can practise next.
          </p>
          <div className="s-actions" data-reveal style={{ '--d': 3 }}>
            <Link className="s-btn s-btn--primary" to="/register">Get Started<ArrowRight size={16} aria-hidden="true" /></Link>
            <a className="s-btn s-btn--ghost" href="#product">Explore the Platform</a>
          </div>
          <p className="s-hero__note" data-reveal style={{ '--d': 4 }}>
            Already have an account? <Link to="/signin">Sign in</Link>
          </p>
        </div>
        <div className="s-hero__visual" data-reveal style={{ '--d': 2 }}>
          <div className="s-stage">
            <span className="s-stage__sheet s-stage__sheet--2" aria-hidden="true" />
            <span className="s-stage__sheet s-stage__sheet--1" aria-hidden="true" />
            <Tilt className="s-stage__front" max={3}>
              <Preview label="Preview of the student quiz screen: a multiple-choice question on paging with four options, a difficulty label, progress and a timer"
                path="Student portal  /  Assigned Quizzes">
                <QuizMock />
              </Preview>
            </Tilt>
            <div className="s-stage__chip">
              <Preview label="Preview of a topic mastery card" className="mk--small">
                <MasteryMock count={1} compact />
              </Preview>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* B — product in action */
const POINTS = [
  { icon: ClipboardList, text: 'Your answers save as you go. Flag a question to revisit it, or jump to any question.' },
  { icon: TrendingUp, text: 'After you submit, see a score for each topic and which answers helped shape it.' },
  { icon: Target, text: 'If a topic has fewer than 5 different questions, we say “Not enough answers yet” instead of showing a score.' },
]

export function ProductInAction() {
  return (
    <section id="product" className="s-section s-section--white" aria-labelledby="product-title">
      <div className="s-wrap">
        <SectionHead id="product-title" eyebrow="Product in action" title="See what quiz answers tell you about each topic."
          lead="Students take a quiz. AdaptiveIQ uses their answers to estimate how well they understand each topic and suggest what to practise next." />
        <div className="s-pia">
          <div className="s-pia__main">
            <div data-reveal>
              <Preview label="Preview of the student quiz player with a question, the question navigator and the Submit quiz button"
                path="Student portal  /  Assigned Quizzes  /  Quiz 2" className="mk--wide">
                <PlayerMock />
              </Preview>
            </div>
            <ul className="s-points">
              {POINTS.map(({ icon: Icon, text }, i) => (
                <li key={text} data-reveal style={{ '--d': 3 + i }}>
                  <span className="s-points__icon"><Icon size={17} strokeWidth={1.8} aria-hidden="true" /></span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="s-pia__side">
            <div data-reveal style={{ '--d': 2 }}>
              <Preview label="Preview of two topic mastery cards from My Progress, with score, likely range, evidence and next step"
                path="Student portal  /  My Progress">
                <MasteryMock count={2} />
              </Preview>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* C — feature cards, each with its own layout */
export function Features() {
  return (
    <section id="features" className="s-section s-section--pale" aria-labelledby="features-title">
      <div className="s-wrap">
        <SectionHead id="features-title" eyebrow="Features" title="Create quizzes, guide practice, and track progress." />
        <div className="s-fgrid">
          <div className="s-fgrid__a" data-reveal>
            <Tilt className="s-fcard s-fcard--gen" max={3}>
              <div className="s-fcard__head">
                <span className="s-ficon"><ClipboardCheck size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                <p className="s-fcard__who"><Presentation size={14} strokeWidth={1.8} aria-hidden="true" />Lecturers and students</p>
              </div>
              <h3>Quiz Generation</h3>
              <p>Create multiple-choice questions from a topic or course material. The app checks the format and flags similar questions for a lecturer to review.</p>
              <div className="s-fcard__visual">
                <div className="s-gen__back">
                  <Preview label="Preview of the Create Quiz form: subject, topic, number of questions and difficulty" path="Lecturer portal  /  Create Quiz">
                    <CreateMock />
                  </Preview>
                </div>
                <div className="s-gen__front">
                  <Preview label="Preview of a finished generation run: five questions ready for review">
                    <GeneratedMock />
                  </Preview>
                </div>
              </div>
            </Tilt>
          </div>
          <div className="s-fgrid__b" data-reveal style={{ '--d': 1 }}>
            <Tilt className="s-fcard s-fcard--adapt" max={4}>
              <div className="s-fcard__split">
                <div>
                  <span className="s-ficon s-ficon--teal"><Target size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                  <h3>Adaptive Practice</h3>
                  <p>Practice adjusts to students’ answers, recommending easier or harder questions for each topic.</p>
                </div>
                <div className="s-fcard__visual">
                  <Preview label="Preview of next practice levels per topic with the reason for each" className="mk--flat">
                    <AdaptiveMock count={2} />
                  </Preview>
                </div>
              </div>
            </Tilt>
          </div>
          <div className="s-fgrid__c" data-reveal style={{ '--d': 2 }}>
            <Tilt className="s-fcard s-fcard--ana" max={4}>
              <div className="s-fcard__visual">
                <Preview label="Preview of mastery estimates for four Operating Systems topics" className="mk--flat">
                  <AnalyticsMock />
                </Preview>
              </div>
              <div className="s-fcard__foot">
                <span className="s-ficon s-ficon--navy"><ChartColumn size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                <div>
                  <h3>Learning Analytics</h3>
                  <p>See progress by topic and spot where students may need more practice.</p>
                </div>
              </div>
            </Tilt>
          </div>
        </div>
      </div>
    </section>
  )
}

/* D — lecturer and student */
const SIDES = [
  {
    key: 'lecturer', role: 'For lecturers', icon: Presentation,
    title: 'Check each quiz before publishing, then see how the class is doing.',
    items: [
      [FileCheck, 'Check each question, its correct answer, and the automatic quality checks'],
      [CircleCheck, 'Publish the quiz after you approve every question'],
      [ChartColumn, 'See each student’s progress across course topics'],
    ],
    visuals: [
      { label: 'Preview of a question waiting for review, and publishing locked until all questions are approved', path: 'Lecturer portal  /  Quizzes  /  Paging basics', Mock: ApprovalMock },
      { label: 'Preview of the class mastery heatmap of students by topic', path: 'Lecturer portal  /  Class Analytics', Mock: HeatmapMock },
    ],
  },
  {
    key: 'student', role: 'For students', icon: GraduationCap,
    title: 'Take quizzes, see your topic scores, and know what to practise next.',
    items: [
      [NotebookPen, 'Take quizzes from your lecturer or practise any topic'],
      [TrendingUp, 'See your score for each topic and which answers it is based on'],
      [CalendarClock, 'Review questions you missed, with reminders to practise them again'],
    ],
    visuals: [
      { label: 'Preview of next practice levels for weak topics', path: 'Student portal  /  Learning Insights', Mock: AdaptiveMock },
      { label: 'Preview of spaced revision with questions due now and upcoming', path: 'Student portal  /  Learning Insights', Mock: RevisionMock },
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="s-section s-section--dark" aria-labelledby="exp-title">
      <div className="s-wrap">
        <SectionHead id="exp-title" eyebrow="Lecturers and students" title="A clearer view for lecturers and students."
          lead="Lecturers review quizzes before sharing them. Students see their results and get a clear suggestion for what to practise next." />
        <div className="s-sides">
          {SIDES.map(({ key, role, icon: Icon, title, items, visuals }, i) => (
            <article key={key} className={`s-side s-side--${key}`} data-reveal style={{ '--d': i }} aria-labelledby={`side-${key}`}>
              <p className="s-side__role"><span><Icon size={16} strokeWidth={1.8} aria-hidden="true" /></span>{role}</p>
              <h3 id={`side-${key}`}>{title}</h3>
              <ul className="s-side__list">
                {items.map(([ItemIcon, text]) => (
                  <li key={text}><ItemIcon size={16} strokeWidth={1.8} aria-hidden="true" />{text}</li>
                ))}
              </ul>
              <div className="s-side__visual">
                {visuals.map(({ label, path, Mock }, j) => (
                  <div key={label} className={`s-side__layer s-side__layer--${j + 1}`}>
                    <Preview label={label} path={path}><Mock /></Preview>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="s-caption s-caption--dark">Previews use sample data.</p>
      </div>
    </section>
  )
}

/* E — how it works */
const STEPS = [
  { icon: BookOpen, title: 'Choose a topic.', text: 'Pick a topic from your course or choose one to practise on your own.' },
  { icon: ListChecks, title: 'Create or take a quiz.', text: 'Lecturers review course questions before students can take the quiz.' },
  { icon: TrendingUp, title: 'See results and practise next.', text: 'Check your topic scores and get a suggestion for what to work on next.' },
]

export function HowItWorks() {
  return (
    <section id="how" className="s-section s-section--white s-section--tight" aria-labelledby="how-title">
      <div className="s-wrap">
        <SectionHead id="how-title" eyebrow="How it works" title="Three steps, every time." align="center" />
        <ol className="s-timeline">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="s-tstep" data-reveal style={{ '--d': i }}>
              <span className="s-tstep__node"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
              <p className="s-tstep__n">Step {i + 1}</p>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* F — closing call to action */
export function ClosingCta() {
  return (
    <section className="s-final" aria-labelledby="cta-title">
      <div className="s-final__lines" aria-hidden="true" />
      <div className="s-wrap s-final__inner" data-reveal>
        <h2 id="cta-title">Know what to practise next.</h2>
        <p>Take a quiz and see what you understand, one topic at a time.</p>
        <Link className="s-btn s-btn--light" to="/register">Get Started<ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}
