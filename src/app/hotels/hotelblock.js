"use client";

import Image from "next/image";

export default function HotelBlock({ id, name, capacity }) {
  const imageLoader = ({ src }) => {
    return `Images/${src}.jpg`;
  };
  return (
    <main>
      <div>
        <h1>{id}</h1>
        <h1>{name}</h1>
        <p>{capacity}</p>

        <Image
          src={`/${id}`}
          height={400}
          width={500}
          loader={imageLoader}
          alt="hotelImages"
        />
      </div>
    </main>
  );
}
