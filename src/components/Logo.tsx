const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-blue-600"
      >
        <path
          d="M12 2L4 8V12C4 16.42 7.58 20.58 12 22C16.42 20.58 20 16.42 20 12V8L12 2Z"
          fill="currentColor"
          opacity="0.2"
        />
        <path
          d="M12 2L4 8V12C4 16.42 7.58 20.58 12 22C16.42 20.58 20 16.42 20 12V8L12 2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 22V10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="12"
          cy="8"
          r="1"
          fill="currentColor"
        />
      </svg>
      <span className="text-2xl font-bold text-blue-600">Grifterverse</span>
    </div>
  );
};

export default Logo;
