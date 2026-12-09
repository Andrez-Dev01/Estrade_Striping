import type { Metadata } from "next";
import Image from "next/image";
import { GALLERY } from "@/lib/content";

export const metadata: Metadata = {
  title: "Admin Demo | Estrada Striping",
  description:
    "A static demonstration of the Estrada Striping management view. Sample content only.",
  robots: { index: false, follow: false },
};

const stats = [
  { label: "New requests", value: "4" },
  { label: "Jobs this week", value: "6" },
  { label: "Awaiting sign-off", value: "2" },
  { label: "Messages", value: "3" },
];

const capabilities = [
  "Review inbound estimate requests",
  "Update job availability",
  "Track active jobs and status",
  "Collect customer sign-offs",
  "Reply to customer messages",
  "Swap site photos without a developer",
];

const jobs = [
  {
    customer: "Central Plaza HOA",
    service: "Seal coating + striping",
    status: "Quoted",
  },
  {
    customer: "Valley Medical Lot B",
    service: "Fire lane re-stripe",
    status: "Scheduled",
  },
  {
    customer: "River Retail Center",
    service: "Asphalt patching",
    status: "In progress",
  },
  {
    customer: "Northside Courts",
    service: "Sports court lines",
    status: "Sign-off",
  },
];

export default function AdminDemoPage() {
  return (
    <div className="bg-brand-mist">
      <section className="border-b border-black/10 bg-white">
        <div className="site-container section-pad">
          <p className="eyebrow">Demonstration Only</p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            Admin Demo — sample management view
          </h1>
          <p className="mt-4 max-w-2xl text-brand-ink/70">
            Static sample content with no login and no live data. This page shows
            what an owner dashboard could look like once quotes and jobs are
            connected for real.
          </p>
        </div>
      </section>

      <section className="site-container section-pad space-y-12">
        <div>
          <h2 className="font-display text-2xl font-semibold text-brand-ink">
            At a Glance
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-md border border-black/10 bg-white p-5"
              >
                <p className="text-3xl font-bold text-brand-blue">{stat.value}</p>
                <p className="mt-1 text-sm text-brand-ink/65">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-brand-ink">
            What You Control
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {capabilities.map((item) => (
              <li
                key={item}
                className="rounded-md border border-black/10 bg-white px-4 py-3 text-sm text-brand-ink/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-brand-ink">
            Requests & Jobs
          </h2>
          <div className="mt-5 overflow-x-auto rounded-md border border-black/10 bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-black/10 bg-brand-mist/70">
                <tr>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Service</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.customer} className="border-b border-black/5">
                    <td className="px-4 py-3">{job.customer}</td>
                    <td className="px-4 py-3 text-brand-ink/70">{job.service}</td>
                    <td className="px-4 py-3 font-medium text-brand-blue">
                      {job.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-brand-ink">
            Site Photos
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
            {GALLERY.images.map((image) => (
              <div
                key={image.src}
                className="relative aspect-square overflow-hidden rounded-md bg-white"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
