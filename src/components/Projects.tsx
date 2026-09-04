import Link from 'next/link';
import { PROJECTS } from '../data/projects';
import { waLink } from '../lib/site';

export function Projects() {
  // Tidak ada proyek berarti bagian ini tidak dirender sama sekali.
  // Lebih baik hilang daripada tampil setengah jadi.
  if (PROJECTS.length === 0) return null;

  return (
    <section id="pekerjaan" className="py-20 tablet:py-24 desktop:py-28">
      <div className="container-page">
        <div className="grid-page">
          <div className="col-span-4 tablet:col-span-6 desktop:col-span-7">
            <p className="tag">Pekerjaan kami</p>
            <h2 className="font-sora text-foreground mt-5 text-3xl text-balance">
              Masalah nyata, hasil yang bisa diukur
            </h2>
          </div>

          <div className="col-span-4 tablet:col-span-2 desktop:col-span-3 desktop:col-start-10 flex items-end">
            <a
              href={waLink('Halo Code Leaf, saya mau tanya soal proyek yang pernah dikerjakan.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost w-full"
            >
              Diskusi proyek
            </a>
          </div>
        </div>

        <ul className="grid-page mt-12">
          {PROJECTS.map((project) => (
            <li key={project.slug} className="col-span-4 tablet:col-span-4 desktop:col-span-6">
              <article className="border-border bg-surface flex h-full flex-col rounded-2xl border p-7">
                <div className="text-subtle flex items-center gap-2 text-sm">
                  <span>{project.client}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="font-sora text-foreground mt-3 text-xl text-balance">
                  {project.title}
                </h3>

                <dl className="mt-5 space-y-3">
                  <div>
                    <dt className="text-subtle text-sm">Masalah</dt>
                    <dd className="text-muted mt-1 text-base">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-subtle text-sm">Hasil</dt>
                    <dd className="text-foreground mt-1 text-base">{project.outcome}</dd>
                  </div>
                </dl>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="bg-surface-green text-primary-text-strong rounded-full px-3 py-1 text-sm"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {project.href && (
                  <div className="mt-auto pt-6">
                    <Link href={project.href} className="text-primary-text text-base font-medium">
                      Baca studi kasus
                    </Link>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
