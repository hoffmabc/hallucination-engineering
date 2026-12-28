"use client";

import Image from "next/image";
import { useRef } from "react";

type ProductShowcaseProps = {
  name: string;
  category: string;
  href: string;
  host: string;
  summary: string;
  image: string;
  alt: string;
};

export function ProductShowcase({
  name,
  category,
  href,
  host,
  summary,
  image,
  alt,
}: ProductShowcaseProps) {
  const cardRef = useRef<HTMLElement>(null);

  const reset = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--gx", "50%");
    card.style.setProperty("--gy", "0%");
  };

  return (
    <article
      ref={cardRef}
      className="product-card"
      onPointerMove={(event) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          return;
        }
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
        card.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      }}
      onPointerLeave={reset}
    >
      <a
        className="product-frame"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="device-chrome" aria-hidden="true">
          <span className="device-dot" />
          <span className="device-dot" />
          <span className="device-dot" />
          <span className="device-url">{host}</span>
        </span>
        <span className="device-screen">
          <Image
            src={image}
            alt={alt}
            width={2880}
            height={1800}
            className="product-shot"
            sizes="(min-width: 900px) 36rem, 100vw"
          />
        </span>
      </a>
      <div className="product-body">
        <p className="kicker">{category}</p>
        <h3>{name}</h3>
        <p>{summary}</p>
        <a
          className="product-link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {host}
        </a>
      </div>
    </article>
  );
}
