import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <p>
        © {year} {profile.nameEn}. All Rights Reserved.
      </p>
    </footer>
  );
}
