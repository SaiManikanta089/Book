export default function Logo({ className = '' }) {
  return (
    <a href="#home" className={`brand ${className}`} aria-label="BOOKBridge Home">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="10" fill="#C2593F" />
        <path
          d="M8 22.5C11.5 20.2 15 20.8 18 22.5C21 20.8 24.5 20.2 28 22.5V26.5C24.5 24.5 21 25 18 26.5C15 25 11.5 24.5 8 26.5V22.5Z"
          fill="#FAF7F2"
        />
        <path
          d="M10.5 18C12.5 13 23.5 13 25.5 18"
          stroke="#F6E5C0"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="18" cy="11.5" r="2" fill="#F6E5C0" />
      </svg>
      <span>
        BOOK<span className="brand__accent">Bridge</span>
      </span>
    </a>
  );
}
