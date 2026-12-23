import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="inner footer-inner">
        <p>
          © {year} {profile.nameEn}. All Rights Reserved.
        </p>
        <a href="#intro">Back to top ↑</a>
      </div>
    </footer>
  );
}
