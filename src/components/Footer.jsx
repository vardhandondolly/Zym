import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const LINK_GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "#about" },
      { label: "Programs", href: "#programs" },
      { label: "Trainers", href: "#trainers" },
      { label: "Membership", href: "#membership" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "BMI Calculator", href: "#bmi" },
      { label: "Workout Explorer", href: "#workouts" },
      { label: "Gallery", href: "#gallery" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <a href="#home" className="navbar__logo">
            ZY<span className="text-accent">M</span>
          </a>
          <p>Train hard. Live strong. A fitness community built for real, sustainable progress.</p>
          <div className="footer__socials">
            <a href="#" aria-label="ZYM on Instagram"><FaInstagram /></a>
            <a href="#" aria-label="ZYM on Twitter"><FaTwitter /></a>
            <a href="#" aria-label="ZYM on Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="ZYM on YouTube"><FaYoutube /></a>
          </div>
        </div>

        {LINK_GROUPS.map((group) => (
          <div className="footer__group" key={group.title}>
            <h4>{group.title}</h4>
            <ul>
              {group.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer__group">
          <h4>Contact</h4>
          <ul>
            <li>V.Kota, Chittoor District, AP</li>
            <li>+91 XXXXX XXXXX</li>
            <li>info@zymfitness.com</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} ZYM Fitness Center. All rights reserved.</p>
        <p>Designed as a frontend demo project.</p>
      </div>
    </footer>
  );
}
