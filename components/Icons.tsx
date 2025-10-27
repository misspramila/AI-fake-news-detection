
import React from 'react';

export const BrainCircuitIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 5a3 3 0 1 0-5.993.142" />
    <path d="M18 5a3 3 0 1 0-5.993.142" />
    <path d="M12 12a3 3 0 1 0-5.993.142" />
    <path d="M18 12a3 3 0 1 0-5.993.142" />
    <path d="M12 19a3 3 0 1 0-5.993.142" />
    <path d="M18 19a3 3 0 1 0-5.993.142" />
    <path d="M12 5v0a3 3 0 1 1 5.993-.142" />
    <path d="M6 5v0a3 3 0 1 1 5.993-.142" />
    <path d="M12 12v0a3 3 0 1 1 5.993-.142" />
    <path d="M6 12v0a3 3 0 1 1 5.993-.142" />
    <path d="M12 19v0a3 3 0 1 1 5.993-.142" />
    <path d="M6 19v0a3 3 0 1 1 5.993-.142" />
    <path d="M9 7.5a2.5 2.5 0 0 1 0 5" />
    <path d="M15 7.5a2.5 2.5 0 0 0 0 5" />
    <path d="M9 14.5a2.5 2.5 0 0 1 0 5" />
    <path d="M15 14.5a2.5 2.5 0 0 0 0 5" />
  </svg>
);

export const CheckCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.06-1.06L11.25 12.94l-1.72-1.72a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.06 0l4.5-4.5z"
      clipRule="evenodd"
    />
  </svg>
);

export const XCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 00-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 101.06 1.06L12 13.06l1.72 1.72a.75.75 0 101.06-1.06L13.06 12l1.72-1.72a.75.75 0 10-1.06-1.06L12 10.94l-1.72-1.72z"
      clipRule="evenodd"
    />
  </svg>
);

export const QuestionMarkCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.38-3.47a.75.75 0 00-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 101.06 1.06L12 13.06l1.72 1.72a.75.75 0 101.06-1.06L13.06 12l1.72-1.72a.75.75 0 00-1.06-1.06L12 10.94l-1.37-1.37zM12 18a.75.75 0 100-1.5.75.75 0 000 1.5z"
        clipRule="evenodd"
      />
       <path d="M12 18a.75.75 0 100-1.5.75.75 0 000 1.5z" />
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12 17.25a.75.75 0 100 1.5.75.75 0 000-1.5zM12 6.75a1.5 1.5 0 00-1.5 1.5v.008c0 .817.618 1.48 1.412 1.636a2.25 2.25 0 01-1.162 4.362.75.75 0 001.5 0 1.5 1.5 0 00-1.5-1.5v-.008c0-.817.618-1.48 1.412-1.636a2.25 2.25 0 011.162-4.362.75.75 0 00-1.5 0z" clipRule="evenodd" />

    </svg>
  );

  export const LinkIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M12.97 4.97a.75.75 0 011.06 0l4.5 4.5a.75.75 0 010 1.06l-4.5 4.5a.75.75 0 01-1.06-1.06L16.44 12l-3.47-3.47a.75.75 0 010-1.06zm-6 8.54a.75.75 0 010-1.06L10.44 9l-3.47-3.47a.75.75 0 01-1.06-1.06l4.5-4.5a.75.75 0 011.06 0l4.5 4.5a.75.75 0 010 1.06l-4.5 4.5a.75.75 0 01-1.06 0L9.56 12l3.47 3.47a.75.75 0 01-1.06 1.06l-4.5-4.5z" clipRule="evenodd" />
        <path fillRule="evenodd" d="M10.78 4.22a.75.75 0 00-1.06 0L4.22 9.72a.75.75 0 000 1.06l5.5 5.5a.75.75 0 101.06-1.06l-4.72-4.72 4.72-4.72a.75.75 0 000-1.06zm-2.25 6a.75.75 0 000 1.06l4.72 4.72 4.72-4.72a.75.75 0 10-1.06-1.06L12 14.69l-2.47-2.47a.75.75 0 00-1.06 0z" clipRule="evenodd" />
        <path fillRule="evenodd" d="M18.364 5.636a.75.75 0 01.75.75v11.228a.75.75 0 01-1.5 0V7.136l-3.182 3.182a.75.75 0 01-1.06-1.06L16.5 5.121H12.75a.75.75 0 010-1.5h5.614zm-4.242 12.728a.75.75 0 010-1.06l3.182-3.182a.75.75 0 011.06 1.06l-4.242 4.243z" clipRule="evenodd" />
        <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6a3 3 0 003 3h12a3 3 0 003-3v-6a3 3 0 00-3-3v-3A5.25 5.25 0 0012 1.5zm-3.75 5.25v3a1.5 1.5 0 001.5 1.5h4.5a1.5 1.5 0 001.5-1.5v-3a3.75 3.75 0 10-7.5 0z" clipRule="evenodd" />
        <path d="M10.5 8.25a.75.75 0 00-1.5 0v.219c-.352.09-2.25.65-2.25 2.531v1.5a.75.75 0 001.5 0v-1.5c0-.441.353-.805 1.25-1.031V8.25zm6 0a.75.75 0 00-1.5 0v.219c.897.226 1.25.59 1.25 1.031v1.5a.75.75 0 001.5 0v-1.5c0-1.88-1.898-2.44-2.25-2.531V8.25z" />
    </svg>
  );

  export const TagIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M4.5 3.75a.75.75 0 00-.75.75v15a.75.75 0 00.75.75h15a.75.75 0 00.75-.75V8.25a.75.75 0 00-.22-.53l-6-6a.75.75 0 00-.53-.22h-8.5zM15 4.5l4.5 4.5h-4.5V4.5zM10.5 12a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5z" clipRule="evenodd" />
        <path d="M11.25 10.5a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" />
    </svg>
  );

  export const KeyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M6.75 8.25a.75.75 0 01.75-.75h9a.75.75 0 010 1.5h-9a.75.75 0 01-.75-.75zm.75 2.25a.75.75 0 000 1.5h9a.75.75 0 000-1.5h-9z" clipRule="evenodd" />
        <path fillRule="evenodd" d="M3 4.5a.75.75 0 01.75-.75h16.5a.75.75 0 01.75.75v15a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75v-15zm1.5 0v15h15V4.5h-15z" clipRule="evenodd" />
    </svg>
  );
