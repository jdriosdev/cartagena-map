"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

type PointOfInterest = {
  id: number;
  name: string;
  category: string;
  sector_zone: string;
  description: string;
  latitude: number;
  longitude: number;
  photo_by: string;
};

 


const CartagenaMap = dynamic(() => import("./CartagenaMap"), {
  ssr: false,
  loading: () => <div className="map-loading">Loading Cartagena…</div>,
});

export default function Home() {
  const [points, setPoints] = useState<PointOfInterest[]>([]);
  const [selected, setSelected] = useState<PointOfInterest | null>(null);

const sectionRef = useRef<HTMLElement | null>(null);

  const scrollToSection = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    fetch("/destinos_turisticos_2.json")
      .then((response) => response.json())
      .then((data: PointOfInterest[]) => {
        setPoints(data);
        setSelected(data[0] ?? null);
      });
  }, []);

  return (
    <main className="landing-shell">
      <nav ref={sectionRef} className="topbar" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Cartagena home">
          <span className="brand-mark">C</span>
          <span>CARTAGENA</span>
        </a>
        <div className="nav-links">
          <a className="active" href="#explore">
            Explore
          </a>
          <a href="#story">Our Story</a>
          <a href="#plan">Plan a Trip</a>
        </div>
        <button className="menu-button" aria-label="Open menu">
          <span />
          <span />
        </button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> Caribbean Colombia
          </p>
          <h1>
            Where history
            <br />
            meets the <em>sea.</em>
          </h1>
          <p className="lede">
            Wander through sun-washed streets, storied walls, and a city that
            dances between old-world charm and Caribbean rhythm.
          </p>
          <a className="explore-button" href="#explore">
            Explore the city <span>↗</span>
          </a>
        </div>

        <div className="map-column" id="explore">
          <div className="map-header">
            <div>
              <p>DISCOVER</p>
              <h2>The walled city</h2>
            </div>
            <div className="map-count">
              <strong>{points.length}</strong>
              <span>places</span>
            </div>
          </div>

          <div className="map-frame">
            <CartagenaMap
              points={points}
              selected={selected}
              onSelect={setSelected}
            />
            {selected && (
              <aside className="place-card" aria-live="polite">
                <button
                  className="place-close"
                  onClick={() => setSelected(null)}
                  aria-label="Close place details"
                >
                  ×
                </button>
                <p
                  className="place-category"
                  style={{ color: '#ef8d43'}}
                >
                  {selected.category}
                </p>
                <h3>{selected.name}</h3>
                <p>
                  {selected.description.length > 200
                    ? `${selected.description.slice(0, 200)}… `
                    : selected.description}
                  <Link href={`/${selected.id}`} className="read-more">
                    Read more
                  </Link>
                </p>
                <div className="place-meta">
                  <span>10.4° N</span>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      <section
        className="poi-strip"
        id="story"
        aria-label="Featured places"
      >
        {points.map((point, index) => (
          <button
            key={point.id}
            className={`poi-item ${
              selected?.id === point.id ? "selected" : ""
            }`}
            onClick={() =>{
              scrollToSection()
              setSelected(point) }}
          >
            <span className="poi-number">0{index + 1}</span>
            <span className="poi-name">{point.name}</span>
            <span className="poi-arrow">↗</span>
          </button>
        ))}
      </section>
    </main>
  );
}
