'use client';

import Link from 'next/link';
import * as React from 'react';

type ProductCardProps = {
  href: string;
  terminalPath: string;
  name: string;
  pricing?: string | undefined;
  description: string;
};

/**
 * Terminal-styled product tile with magnetic tilt on pointer move (bradeac.dev cards).
 *
 * @param props - Link target, path label, and display copy for one product.
 * @returns Anchor wrapping the faux-terminal product card.
 */
export function ProductCard(props: ProductCardProps) {
  const cardRef = React.useRef<HTMLAnchorElement>(null);
  const isExternal = /^https?:\/\//i.test(props.href);

  function onMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = cardRef.current;
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translateY(-4px) rotateX(${-y * 0.02}deg) rotateY(${x * 0.02}deg)`;
  }

  function onMouseLeave() {
    const el = cardRef.current;
    if (el) {
      el.style.transform = '';
    }
  }

  const shell = (
    <>
      <div className="card-terminal-bar">
        <span className="card-terminal-dot card-terminal-dot--red" />
        <span className="card-terminal-dot card-terminal-dot--amber" />
        <span className="card-terminal-dot card-terminal-dot--green" />
        <span className="card-terminal-title">{props.terminalPath}</span>
      </div>
      <div className="product-card-body">
        <div className="product-card-header">
          <h3 className="product-card-title glitch-hover">{props.name}</h3>
          {props.pricing ? (
            <span className="product-card-pricing">{props.pricing}</span>
          ) : null}
        </div>
        <p className="product-card-description">{props.description}</p>
      </div>
    </>
  );

  if (isExternal) {
    return (
      <a
        ref={cardRef}
        className="card product-card"
        href={props.href}
        rel="noopener noreferrer"
        target="_blank"
        onMouseLeave={onMouseLeave}
        onMouseMove={onMouseMove}
      >
        {shell}
      </a>
    );
  }

  return (
    <Link
      ref={cardRef}
      className="card product-card"
      href={props.href}
      onMouseLeave={onMouseLeave}
      onMouseMove={onMouseMove}
    >
      {shell}
    </Link>
  );
}
