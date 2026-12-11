import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import destinations from "../../public/destinos_turisticos_2.json";
import Image from "next/image";

export function generateStaticParams() {
  return destinations.map(({ id }) => ({ id: String(id) }));
}

export default function DestinationPage({ params }: PageProps<"/[id]">) {
  return (
    <main className="detail-shell">
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Cartagena home">
          <span className="brand-mark">C</span>
          <span>CARTAGENA</span>
        </a>
        <div className="nav-links">
          <Link className="active" href="/">
            Explore
          </Link>
          <a href="#destination-map">Location</a>
        </div>
        <a className="detail-back-link" href="/">
          ← All places
        </a>
      </nav>

      <Suspense
        fallback={
          <div className="destination-loading" role="status">
            Loading destination details...
          </div>
        }
      >
        <DestinationDetails params={params} />
      </Suspense>
    </main>
  );
}

async function DestinationDetails({
  params,
}: {
  params: PageProps<"/[id]">["params"];
}) {
  const { id } = await params;
  const destination = destinations.find((place) => place.id === Number(id));

  if (!destination) {
    notFound();
  }

  const mapBounds = [
    destination.longitude - 0.003,
    destination.latitude - 0.003,
    destination.longitude + 0.003,
    destination.latitude + 0.003,
  ].join(",");
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${mapBounds}&layer=mapnik&marker=${destination.latitude},${destination.longitude}`;

  return (
    <article className="destination-detail">
        <div className="destination-heading">
          <p className="eyebrow">
            <span />
            {destination.category} · {destination.sector_zone}
          </p>
          <h1>{destination.name}</h1>
        </div>

        <div className="destination-overview">
          <div
            className="destination-photo-placeholder"
            role="img"
            aria-label={`Photo placeholder for ${destination.name}`}
          >
            <Image
              src={ `/photos/img (${destination.id }).webp`} 
              width={500}
              height={500}
              alt="Picture of the author"
            />
          </div>

          <div className="destination-description">
            <p className="destination-section-label">ABOUT THIS PLACE</p>
            <p>{destination.description}</p>
            <p className="photo-credit">Photo credit: {destination.photo_by}</p>
          </div>
        </div>

        <section
          className="destination-location"
          id="destination-map"
          aria-labelledby="location-heading"
        >
          <div className="location-heading">
            <div>
              <p className="destination-section-label">FIND YOUR WAY</p>
              <h2 id="location-heading">Location</h2>
            </div>
            <p className="location-coordinates">
              {destination.latitude.toFixed(6)}° N,{" "}
              {Math.abs(destination.longitude).toFixed(6)}° W
            </p>
          </div>
          <iframe
            className="destination-map"
            src={mapUrl}
            title={`Map showing the location of ${destination.name}`}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </section>

        <a className="detail-return-link" href="/#">
          ← Back to exploring Cartagena
        </a>
    </article>
  );
}
