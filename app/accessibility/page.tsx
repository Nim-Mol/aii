import Link from "next/link";

export const metadata = { title: "Accessibility statement" };

export default function Accessibility() {
  return (
    <div className="page">
      <div className="wrap wrap--text">
        <p className="kicker">Accessibility</p>
        <h1>Accessibility statement</h1>
        <div className="prose">
          <p>We want everyone to be able to use this website, including people who use screen readers, switches, voice control or magnification.</p>
          <p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. This site:</p>
          <ul>
            <li>works with a keyboard alone, with a visible focus outline</li>
            <li>uses fonts designed for low-vision and early readers</li>
            <li>lets you make text larger, switch to high contrast, add reading spacing and stop animations, using Reading options at the top of every page</li>
            <li>respects your device settings for reduced motion</li>
            <li>keeps language plain and sentences short</li>
          </ul>
          <p>
            If something does not work for you, or you need content in another format, please <Link href="/contact">contact us</Link>. We will reply
            within two working days.
          </p>
        </div>
      </div>
    </div>
  );
}
