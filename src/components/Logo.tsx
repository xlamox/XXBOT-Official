export function BotMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 42" fill="none">
      <path d="M24 10V5" stroke="currentColor" strokeWidth="3" />
      <circle cx="24" cy="3.5" r="3.5" fill="#F08072" />
      <path d="M1 23a4 4 0 0 1 4-4h38a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4z" fill="currentColor" />
      <rect x="4" y="9" width="40" height="32" rx="12.5" fill="currentColor" />
      <rect x="9" y="15" width="30" height="20.5" rx="8.5" fill="#180c22" />
      <path className="mark-eyes" d="M18 23v5m12-5v5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <a className="wordmark inline-flex items-center" href="#top" aria-label="XXBOT home">
      <BotMark className="wordmark-face text-turq" />
      <svg aria-hidden="true" viewBox="0 0 122 24" className="wordmark-type" fill="currentColor" fillRule="evenodd">
        <path d="M0 .7h7.7L13 7.9 18.3.7h7.3L16.7 12l9.2 11.3h-7.8l-5.4-7.4-5.5 7.4H0L8.9 12zM24.5.7h7.7l5.3 7.2L42.8.7h7.3L41.2 12l9.2 11.3h-7.8l-5.4-7.4-5.5 7.4h-7.2L33.4 12z" />
        <path d="M51.5.7h13.3c5.1 0 7.8 1.8 7.8 5.6 0 2.2-1.1 4-3.6 5 3 .8 4.4 2.9 4.4 5.5 0 4.1-3.1 6.5-8.6 6.5H51.5zm6 4.7v4.3h6.4c1.7 0 2.6-.8 2.6-2.2s-.9-2.1-2.6-2.1zm0 8.6v4.6h6.9c2 0 2.9-.8 2.9-2.3s-1-2.3-2.9-2.3z" />
        <path d="M74.8 12C74.8 4.4 79.8.2 87.5.2s12.7 4.2 12.7 11.8-5 11.8-12.7 11.8S74.8 19.6 74.8 12zm6.3 0c0 4.1 2.1 6.5 6.4 6.5s6.4-2.4 6.4-6.5-2.1-6.5-6.4-6.5-6.4 2.4-6.4 6.5zM100.7.7H122v5.4h-7.5v17.2h-6.2V6.1h-7.6z" />
      </svg>
    </a>
  );
}