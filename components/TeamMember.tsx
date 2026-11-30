"use client";

import { useState } from "react";

interface TeamMemberProps {
  name: string;
  initials: string;
  imgSrc: string;
  role?: string;
  linkedin?: string;
}

export default function TeamMember({
  name,
  initials,
  imgSrc,
  role,
  linkedin,
}: TeamMemberProps) {
  const [imgError, setImgError] = useState(false);

  const avatar = (
    <div className="avatar">
      {!imgError && (
        <img
          src={imgSrc}
          alt={name}
          onError={() => setImgError(true)}
        />
      )}
      <span className="initials" aria-hidden="true">
        {initials}
      </span>
    </div>
  );

  return (
    <li className="member">
      {linkedin ? (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="avatar-wrap"
          aria-label={`${name} LinkedIn`}
        >
          {avatar}
        </a>
      ) : (
        <div className="avatar-wrap">{avatar}</div>
      )}
      <div className="member-info">
        {linkedin ? (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="name"
          >
            {name}
          </a>
        ) : (
          <span className="name">{name}</span>
        )}
        {role && <span className="role">{role}</span>}
      </div>
    </li>
  );
}
