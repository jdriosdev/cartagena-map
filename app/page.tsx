"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import Navigation from "./Navigation";
import { StayPlacesType } from "./alojamientos/page";

export interface PointOfInterest  {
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
  const [points, setPoints] = useState<PointOfInterest[] | StayPlacesType[]>([]);
  const [selected, setSelected] = useState<any | null>(null);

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
      <nav ref={sectionRef}>
        <Navigation />
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> La otra Cartagena:
          </p>
          <h1>
            guía de campo del turismo de
            <br />
            bajo<em>  costo</em>
          </h1>
          <p className="lede">
            A Cartagena de Indias suelen narrarla desde el lujo: casas boutique, restaurantes exclusivos y vitrinas de alto nivel. Sin embargo, existe otra ciudad que se recorre sin tiquete de entrada, que sabe a plaza de mercado o a deliciosos fritos, que se baila a cambio de propinas en Getsemaní y que se habita en hostales o alojamientos de renta corta. En octubre de 2026 salimos a explorarla mediante encuestas, entrevistas, mapas trazados a mano y un ejercicio comparativo del precio de una Coca-Cola y una botella de agua en distintos puntos de la ciudad. Esta página es el punto de partida de este recorrido.

En el mapa interactivo podemos encontrar 48 lugares: plazas, fortificaciones, museos, parques iglesias, playas y mercados. En todos ellos se puede realizar turismo a bajo costo. Toca cada punto para ver su foto y una breve descripción.
          </p>
          <a className="explore-button" href="#explore">
            DESCUBRE LA CIUDAD <span>↗</span>
          </a>
        </div>

        <div className="map-column" id="explore">
          <div className="map-header">
            <div>
              <p>DESCUBRE</p>
              <h2>La ciudad amurallada</h2>
            </div>
            <div className="map-count">
              <strong>{points.length}</strong>
              <span>Lugares</span>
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
                    Leer mas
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
