"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import Navigation from "../Navigation";

export interface StayPlacesType  {
  id: number;
  name: string;
  neighborhood: string;
  room_price: number;
  number_of_people: number;
  photo: string;
  latitude: number;
  longitude: number;
  photo_by: string;
};

 


const CartagenaMap = dynamic(() => import("../CartagenaMap"), {
  ssr: false,
  loading: () => <div className="map-loading">Loading Cartagena…</div>,
});

export default function Home() {
  const [points, setPoints] = useState<StayPlacesType[]>([]);
  const [selected, setSelected] = useState<StayPlacesType  | null>(null);

const sectionRef = useRef<HTMLElement | null>(null);

  const scrollToSection = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    fetch("./alojamientos.json")
      .then((response) => response.json())
      .then((data: StayPlacesType[]) => {
        setPoints(data);
        setSelected(data[0] ?? null);
      });
  }, []);

  console.log("points", points);
  console.log("selected", selected);

  return (
    <main className="landing-shell">
      <nav ref={sectionRef}>
        <Navigation />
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
                  {selected.room_price} COP
                </p>
                <h3>{selected.name}</h3>
                <p>
                  Barrio: {selected.neighborhood} · Para {selected.number_of_people} personas
                </p>
               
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
