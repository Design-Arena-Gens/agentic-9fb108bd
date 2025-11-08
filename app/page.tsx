"use client";

import { useMemo, useState } from "react";

const greetings = [
  "Hey there",
  "Bonjour",
  "Hola",
  "Ciao",
  "Konnichiwa",
  "Namaste",
  "Salaam",
  "Olá"
];

export default function HomePage() {
  const [index, setIndex] = useState(0);
  const greeting = useMemo(() => greetings[index % greetings.length], [index]);

  return (
    <main
      style={{
        maxWidth: 640,
        width: "clamp(280px, 80vw, 640px)",
        padding: "4rem",
        background: "rgba(8, 12, 24, 0.7)",
        borderRadius: "24px",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        boxShadow:
          "0 30px 60px rgba(0, 0, 0, 0.35), inset 0 0 0 1px rgba(255, 255, 255, 0.03)"
      }}
    >
      <section style={{ display: "grid", gap: "2rem" }}>
        <header>
          <p
            style={{
              textTransform: "uppercase",
              letterSpacing: "0.4rem",
              fontSize: "0.8rem",
              color: "rgba(255, 255, 255, 0.5)",
              marginBottom: "1rem"
            }}
          >
            Agentic Presence
          </p>
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
              fontWeight: 700
            }}
          >
            {greeting}, I&apos;m ready when you are.
          </h1>
        </header>

        <p style={{ color: "rgba(255, 255, 255, 0.75)", margin: 0 }}>
          This minimal interface is standing by for your next instruction. Tap
          the button to cycle through greetings from around the world and keep
          the conversation moving.
        </p>

        <button
          style={{
            justifySelf: "start",
            padding: "0.9rem 1.8rem",
            borderRadius: "999px",
            border: "none",
            background:
              "linear-gradient(135deg, rgba(64, 131, 255, 0.9), rgba(110, 78, 255, 0.9))",
            color: "#fff",
            fontSize: "1rem",
            fontWeight: 600,
            letterSpacing: "0.03em",
            cursor: "pointer",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            boxShadow: "0 15px 40px rgba(64, 131, 255, 0.35)"
          }}
          onClick={() => setIndex((value) => value + 1)}
          onMouseDown={(event) => {
            event.currentTarget.style.transform = "translateY(2px)";
          }}
          onMouseUp={(event) => {
            event.currentTarget.style.transform = "translateY(0)";
          }}
        >
          Next greeting
        </button>

        <footer
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.5rem",
            color: "rgba(255, 255, 255, 0.45)",
            fontSize: "0.85rem"
          }}
        >
          <span>Autonomously generated interface</span>
          <span>Ready for deployment</span>
        </footer>
      </section>
    </main>
  );
}
