import EnquiryForm from "@/components/EnquiryForm";
import { listPackages } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata = { title: "Contact" };

export default async function Contact({ searchParams }: { searchParams: Promise<{ package?: string }> }) {
  const [{ package: pkg }, packages] = await Promise.all([searchParams, listPackages()]);
  return (
    <div className="page">
      <div className="wrap detail">
        <div className="detail__main">
          <p className="kicker">Contact</p>
          <h1>Request a proposal or a free discovery call</h1>
          <p className="lede">Tell us a little about your organisation. We reply within two working days, in the way you prefer.</p>
          <EnquiryForm packages={packages.map((p) => ({ slug: p.slug, name: p.name }))} initial={pkg} />
        </div>
        <aside className="detail__side">
          <h2 className="h3">Other ways to reach us</h2>
          <p>Email, phone, text relay and video call with a BSL interpreter are all fine. Just tell us what works for you in the form.</p>
          <h2 className="h3">Your privacy</h2>
          <p>We only use your details to reply to your enquiry. We never share them.</p>
        </aside>
      </div>
    </div>
  );
}
