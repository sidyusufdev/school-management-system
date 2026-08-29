import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  BookOpenText,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  Users,
} from 'lucide-react';

const stats = [
  { label: 'Students Managed', value: '12k+' },
  { label: 'Teachers Active', value: '850' },
  { label: 'Attendance Rate', value: '96%' },
  { label: 'Admin Tasks', value: '24/7' },
];

const modules = [
  {
    icon: Users,
    title: 'Student Portal',
    description: 'Track attendance, grades, assignments, notifications, and profile updates in one place.',
  },
  {
    icon: BookOpenText,
    title: 'Academic Flow',
    description: 'Manage class schedules, academic records, homework, and term-wise performance seamlessly.',
  },
  {
    icon: BarChart3,
    title: 'Reports & Insights',
    description: 'View system-wide analytics, class reports, and performance summaries for smarter decisions.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Access',
    description: 'Role-based dashboards keep students, teachers, and admins protected with proper permissions.',
  },
];

const roles = [
  { name: 'Student', description: 'Access attendance, grades, assignments, timetable, and notifications.' },
  { name: 'Teacher', description: 'Monitor classes, enter grades, manage assignments, and update attendance.' },
  { name: 'Admin', description: 'Control users, classes, reports, and the full school operational dashboard.' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-500/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-6">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">SchoolFlow</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Management</p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#roles" className="hover:text-white">Roles</a>
            <a href="#dashboard" className="hover:text-white">Dashboard</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="hidden rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 hover:border-white/30 hover:text-white md:inline-flex">
              Login
            </Link>
            <Link href="/auth/signup" className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-400">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </header>

        <section className="grid items-center gap-10 pb-14 pt-16 md:grid-cols-2 md:pt-20">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200">
              <LayoutDashboard className="h-3.5 w-3.5" />
              Smart school operations
            </div>
            <h1 className="max-w-xl text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
              One platform for your entire school ecosystem.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-slate-300">
              Manage academics, attendance, fees, communication, and student records from a single, secure dashboard built for modern schools.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/auth/signup" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-200">
                Start Free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/dashboard/admin" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:border-white/30 hover:bg-white/5">
                View Demo
              </Link>
            </div>
          </div>

          <div id="dashboard" className="relative">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
              <div className="rounded-2xl border border-white/10 bg-slate-950 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">School Overview</p>
                    <h2 className="mt-1 text-2xl font-bold text-white">Dashboard</h2>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                    Online
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-blue-500/10 p-4">
                    <p className="text-sm text-blue-200">Attendance</p>
                    <p className="mt-2 text-3xl font-bold text-white">96%</p>
                  </div>
                  <div className="rounded-2xl bg-violet-500/10 p-4">
                    <p className="text-sm text-violet-200">Assignments</p>
                    <p className="mt-2 text-3xl font-bold text-white">482</p>
                  </div>
                  <div className="rounded-2xl bg-emerald-500/10 p-4">
                    <p className="text-sm text-emerald-200">Students</p>
                    <p className="mt-2 text-3xl font-bold text-white">12k</p>
                  </div>
                  <div className="rounded-2xl bg-amber-500/10 p-4">
                    <p className="text-sm text-amber-200">Teachers</p>
                    <p className="mt-2 text-3xl font-bold text-white">850</p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm text-slate-300">Student Progress</p>
                    <p className="text-xs text-slate-400">This term</p>
                  </div>
                  <div className="space-y-3">
                    {[70, 82, 90, 76].map((value, index) => (
                      <div key={index}>
                        <div className="mb-1 flex justify-between text-xs text-slate-400">
                          <span>Class {index + 1}</span>
                          <span>{value}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-800">
                          <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" style={{ width: `${value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14">
          <div className="grid gap-4 md:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <p className="text-sm text-slate-300">{item.label}</p>
                <p className="mt-3 text-3xl font-bold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="py-14">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">Features</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Built to support every school workflow</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {modules.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="roles" className="py-14">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300">User roles</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">The platform works for everyone</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {roles.map((role) => (
              <div key={role.name} className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Role</p>
                <h3 className="mt-3 text-2xl font-bold text-white">{role.name}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-300">{role.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-14">
          <div className="rounded-3xl border border-blue-400/20 bg-gradient-to-r from-blue-600/20 via-indigo-600/10 to-purple-600/20 p-8 text-center shadow-xl shadow-blue-900/20">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-200">Ready to launch</p>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">Bring your school operations online with confidence.</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/auth/signup" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-200">
                Create Account
              </Link>
              <Link href="/auth/login" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/5">
                Sign In
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
