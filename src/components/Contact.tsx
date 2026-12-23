import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import Reveal from './Reveal';

export default function Contact() {
  const [toast, setToast] = useState<string | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const showToast = (message: string) => {
    setToast(message);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(null), 2400);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast('이메일 주소가 복사됐어요.');
    } catch {
      showToast('복사에 실패했어요. 메일 앱으로 열어주세요.');
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="inner">
        <Reveal>
          <article className="card card-contact">
            <p className="eyebrow">05 · Contact</p>
            <h2 id="contact-title" className="contact-title">
              함께 만들
              <br />
              <span className="grad-text">프로젝트가 있나요?</span>
            </h2>
            <p className="contact-text">
              합류 혹은 협업을 제안하고자 하신다면 메일을 보내주세요.
              멋진 프로젝트를 함께할 동료들을 기다리고 있습니다!
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <button type="button" className="btn btn-ghost btn-lg" onClick={copyEmail}>
                이메일 복사하기
              </button>
            </div>
          </article>
        </Reveal>
      </div>

      <div className={`toast ${toast ? 'is-show' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </section>
  );
}
