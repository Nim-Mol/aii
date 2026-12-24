import { PackageCard } from "@/components/Cards";
import { listPackages } from "@/lib/content";
import { AUDIENCES, type Audience } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Services" };

export default async function Services() {
  const packages = await listPackages();
  return (
    <div className="page">
      <div className="wrap page__head">
        <p className="kicker">Services</p>
        <h1>Our training</h1>
        <p className="lede">
          Courses for people with a physical or intellectual disability, with support staff training and organisation partnerships to back them up. Every course can be adapted, and all
          materials come in accessible formats.
        </p>
      </div>
      {(Object.keys(AUDIENCES) as Audience[]).map((aud) => (
        <section key={aud} id={aud} className="band band--tight" aria-labelledby={`h-${aud}`}>
          <div className="wrap">
            <h2 id={`h-${aud}`} className="section-title section-title--sm">
              {AUDIENCES[aud].label}
            </h2>
            <p className="muted">{AUDIENCES[aud].blurb}</p>
            <div className="grid">
              {packages
                .filter((p) => p.audience === aud)
                .map((p) => (
                  <PackageCard key={p.slug} p={p} />
                ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
