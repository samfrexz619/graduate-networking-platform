
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  Compass,
  GraduationCap,
  MessageCircle,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-powered career guidance",
    description:
      "Get career recommendations based on your skills, experience, interests and professional goals.",
  },
  {
    icon: Target,
    title: "Understand your skill gaps",
    description:
      "Discover the skills you need to develop and get practical suggestions for improving your employability.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Find relevant opportunities",
    description:
      "Explore graduate jobs, internships, placements and other opportunities matched to your profile.",
  },
  {
    icon: Users,
    title: "Build your professional network",
    description:
      "Connect with graduates, students, mentors and recruiters who can support your career journey.",
  },
  {
    icon: MessageCircle,
    title: "Have meaningful conversations",
    description:
      "Build professional relationships and communicate with people in your growing network.",
  },
  {
    icon: Compass,
    title: "Take control of your journey",
    description:
      "Bring your professional profile, career goals and networking activities together in one place.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your profile",
    description:
      "Tell us about your education, experience, skills, interests and career aspirations.",
  },
  {
    number: "02",
    title: "Discover your opportunities",
    description:
      "Explore personalised career recommendations, relevant opportunities and people in your field.",
  },
  {
    number: "03",
    title: "Connect and grow",
    description:
      "Build professional relationships, develop your skills and take meaningful steps towards your goals.",
  },
];

const audiences = [
  {
    icon: GraduationCap,
    title: "Students",
    description:
      "Explore career paths, understand the skills employers value and start building your network.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Graduates",
    description:
      "Discover relevant opportunities, strengthen your professional profile and move towards your next role.",
  },
  {
    icon: Users,
    title: "Mentors",
    description:
      "Share your experience, connect with emerging talent and support the next generation of professionals.",
  },
  {
    icon: Target,
    title: "Recruiters",
    description:
      "Discover emerging talent and connect with students and graduates with relevant skills and aspirations.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo.svg"
              width={40}
              height={40}
              alt="OrbitGrad logo"
              priority
            />
            <span className="font-jetBrainsMono text-lg font-bold tracking-tight">
              OrbitGrad
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 md:flex"
          >
            <Link
              href="#features"
              className="text-sm font-medium text-slate-600 transition hover:text-primary"
            >
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm font-medium text-slate-600 transition hover:text-primary"
            >
              How it works
            </Link>
            <Link
              href="#community"
              className="text-sm font-medium text-slate-600 transition hover:text-primary"
            >
              Who it's for
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="hidden rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 sm:px-5"
            >
              Get started
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet-50 via-white to-indigo-50" />
        <div className="absolute -right-40 top-10 -z-10 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />
        <div className="absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm">
              <Sparkles size={16} />
              Your career journey starts here
            </div>

            <h1 className="mt-7 max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Your potential deserves{" "}
              <span className="text-primary">the right connections.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              OrbitGrad helps students and graduates navigate their career
              journeys through AI-powered guidance, relevant opportunities
              and meaningful professional connections.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:opacity-90"
              >
                Start your journey
                <ArrowRight size={18} />
              </Link>

              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
              >
                Discover how it works
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />
                Personalised career guidance
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />
                Meaningful connections
              </span>
            </div>
          </div>

          {/* Product introduction visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-purple-200/60 to-indigo-200/60 blur-2xl" />

            <div className="relative rounded-3xl border border-white bg-white p-5 shadow-2xl shadow-purple-200/50 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Your career workspace
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Your next steps, all in one place.
                  </p>
                </div>
                <div className="rounded-xl bg-purple-50 p-3 text-primary">
                  <Sparkles size={21} />
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-br from-primary to-violet-700 p-5 text-white">
                <div className="flex items-center gap-2 text-sm text-purple-100">
                  <BrainCircuit size={17} />
                  AI career insight
                </div>
                <h3 className="mt-4 text-xl font-semibold">
                  Make your next career move with confidence.
                </h3>
                <p className="mt-2 text-sm leading-6 text-purple-100">
                  Understand your strengths, identify development areas and
                  explore opportunities aligned with your goals.
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                  Explore recommendations
                  <ArrowRight size={16} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-primary">
                    <Target size={19} />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-slate-900">
                    Skill development
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Identify skills to develop.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                    <BriefcaseBusiness size={19} />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-slate-900">
                    Opportunities
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Discover relevant roles.
                  </p>
                </div>

                <div className="col-span-2 flex items-center gap-4 rounded-2xl border border-slate-100 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <Users size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Your professional network
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Connect, communicate and grow together.
                    </p>
                  </div>
                  <ArrowRight className="ml-auto text-slate-400" size={18} />
                </div>
              </div>

              <p className="mt-4 text-center text-[11px] text-slate-400">
                Illustrative preview of OrbitGrad features
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-24 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What OrbitGrad offers"
            title="Everything you need to move forward"
            description="From understanding your career direction to building meaningful professional relationships, OrbitGrad brings important parts of your career journey together."
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 bg-slate-50 px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="A simpler way forward"
            title="Three steps towards your next opportunity"
            description="Getting started is straightforward. Build your professional presence, discover what is relevant and take action."
          />

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <article key={step.number} className="relative">
                {index !== steps.length - 1 && (
                  <div className="absolute left-16 top-7 hidden h-px w-[calc(100%-2rem)] bg-purple-200 md:block" />
                )}

                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-100 bg-white font-jetBrainsMono text-sm font-bold text-primary shadow-sm">
                  {step.number}
                </div>

                <h3 className="mt-6 text-xl font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Audience */}
      <section
        id="community"
        className="scroll-mt-24 px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Built for your journey"
            title="A platform for every stage of professional growth"
            description="Whether you're beginning your career, exploring new opportunities or helping others succeed, there is a place for you on OrbitGrad."
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience) => {
              const Icon = audience.icon;

              return (
                <article
                  key={audience.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-primary">
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {audience.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {audience.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-violet-800 px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-2xl">
            <Sparkles className="mx-auto text-purple-200" size={30} />
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Your next opportunity could start with one connection.
            </h2>
            <p className="mt-5 text-base leading-7 text-purple-100">
              Build your profile, discover opportunities and start making
              meaningful professional connections with OrbitGrad.
            </p>
            <Link
              href="/auth/register"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:bg-purple-50"
            >
              Join OrbitGrad
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo.svg"
              width={32}
              height={32}
              alt="OrbitGrad logo"
            />
            <span className="font-jetBrainsMono font-bold text-slate-900">
              OrbitGrad
            </span>
          </Link>

          <p className="text-sm text-slate-500">
            Supporting your journey from education to employment.
          </p>

          <div className="flex gap-5 text-sm font-medium text-slate-600">
            {/* <Link href="/auth/login" className="hover:text-primary">
              Log in
            </Link>
            <Link href="/auth/register" className="hover:text-primary">
              Register
            </Link> */}
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} OrbitGrad. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
