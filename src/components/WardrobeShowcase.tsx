"use client";

import { useEffect, useState } from "react";

const wardrobeStyles = [
  { id: "diamond", name: "Diamond Mirror", finish: "Walnut • Mirror panels" },
  { id: "floral", name: "Floral Classic", finish: "Warm wood • Carved detailing" },
  { id: "rustic", name: "Rustic Signature", finish: "Natural walnut • Slatted panels" },
];

export default function WardrobeShowcase() {
  const [active, setActive] = useState(0);
  const [rotation, setRotation] = useState({ x: -5, y: -18 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % wardrobeStyles.length);
      setRotation({ x: -5, y: -18 });
    }, 6800);
    return () => window.clearInterval(timer);
  }, []);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setRotation({ x: -y * 13, y: -18 + x * 28 });
  };

  const current = wardrobeStyles[active];

  return (
    <div className="wardrobe-showcase" aria-label="Interactive 3D wardrobe collection">
      <div className="wardrobe-orbit wardrobe-orbit-one" />
      <div className="wardrobe-orbit wardrobe-orbit-two" />
      <div
        className="wardrobe-stage"
        onPointerMove={handleMove}
        onPointerLeave={() => setRotation({ x: -5, y: -18 })}
        onTouchMove={(event) => {
          const touch = event.touches[0];
          if (!touch) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const x = (touch.clientX - bounds.left) / bounds.width - 0.5;
          setRotation({ x: -5, y: -18 + x * 24 });
        }}
        style={{ "--wardrobe-rotate-x": `${rotation.x}deg`, "--wardrobe-rotate-y": `${rotation.y}deg` } as React.CSSProperties}
      >
        <div className={`wardrobe-model wardrobe-${current.id}`} key={current.id}>
          <div className="wardrobe-carcass">
            <div className="wardrobe-face wardrobe-face-front">
              <div className="wardrobe-crown" />
              <div className="wardrobe-door wardrobe-door-left">
                <span className="wardrobe-door-inset" />
                <span className="wardrobe-handle" />
                <span className="wardrobe-detail" />
              </div>
              <div className="wardrobe-door wardrobe-door-right">
                <span className="wardrobe-door-inset" />
                <span className="wardrobe-handle" />
                <span className="wardrobe-detail" />
              </div>
              <div className="wardrobe-plinth" />
            </div>
            <div className="wardrobe-face wardrobe-face-side" />
            <div className="wardrobe-face wardrobe-face-top" />
            <div className="wardrobe-face wardrobe-face-bottom" />
          </div>
          <div className="wardrobe-ground-shadow" />
        </div>
      </div>
      <div className="wardrobe-caption">
        <span className="wardrobe-kicker">Featured craftsmanship</span>
        <strong>{current.name}</strong>
        <span>{current.finish}</span>
        <div className="wardrobe-pagination" aria-label="Choose wardrobe model">
          {wardrobeStyles.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show ${item.name}`}
              aria-pressed={active === index}
              className={active === index ? "active" : ""}
              onClick={() => {
                setActive(index);
                setRotation({ x: -5, y: -18 });
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
