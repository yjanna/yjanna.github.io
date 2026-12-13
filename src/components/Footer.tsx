import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <p className="en-font">
        © {year} {profile.nickname}. All Rights Reserved.
      </p>
    </footer>
  );
}
