function MissionBlock() {
  const blocks = [
    {
      eyebrow: "Modelo de Incidencia",
      title: "Nuestro modelo de incidencia",
      body: "Como organización, buscamos contribuir al fortalecimiento de la democracia y las instituciones, mediante la promoción activa de principios y valores cívicos que permitan construir a la ciudadanía y gobiernos una mejor ciudad.",
      cta: "Saber más",
      tone: "terracotta",
    },
    {
      eyebrow: "¿Quiénes somos?",
      title: "Hermosillo ¿Cómo Vamos?",
      body: "Es el espacio donde ciudadanos, organizaciones, colectivos, activistas, académicos y especialistas se encuentran para reflexionar y compartir conocimientos con una misma meta: construir un mejor lugar para vivir.",
      cta: "Conoce al equipo",
      tone: "charcoal",
    },
  ];
  return (
    <section id="modelo" style={{ background: "#fff" }}>
      <div style={{
        maxWidth: 1180, margin: "0 auto",
        padding: "96px 24px",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 48,
      }}>
        {blocks.map((b, i) => (
          <article key={i} style={{
            background: b.tone === "terracotta" ? "#fbf3e9" : "#f6f1ea",
            borderRadius: 12,
            padding: "40px 36px",
            borderLeft: b.tone === "terracotta" ? "none" : "none",
            border: "1px solid rgba(60,57,54,0.08)",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              fontFamily: "Montserrat, sans-serif", fontSize: 12, fontWeight: 700,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: b.tone === "terracotta" ? "#ca752d" : "#6a5a4a",
              marginBottom: 12,
            }}>{b.eyebrow}</div>
            <h2 style={{
              fontFamily: "Montserrat, sans-serif", fontWeight: 800,
              fontSize: 32, lineHeight: 1.1, letterSpacing: "-0.015em",
              color: "#3c3936", margin: "0 0 16px", textWrap: "balance",
            }}>{b.title}</h2>
            <p style={{
              fontFamily: "Open Sans, sans-serif", fontSize: 16,
              lineHeight: 1.6, color: "#6a5a4a", margin: "0 0 24px",
            }}>{b.body}</p>
            <Button variant={b.tone === "terracotta" ? "primary" : "dark"}>
              {b.cta} <Icon name="arrowRight" size={14}/>
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}
window.MissionBlock = MissionBlock;
