function PublicationShelf() {
  const pubs = [
    { yr: "2026", title: "Agenda para transformar la gestión del agua en Hermosillo", color: "#ca752d", pages: 32 },
    { yr: "2025", title: "Encuesta de Percepción Ciudadana", color: "#3c3936", pages: 64 },
    { yr: "2025", title: "Hermosillo con futuro: cómo acelerar su crecimiento", color: "#eaae3c", textDark: true, pages: 52 },
    { yr: "2025", title: "Informe de Indicadores", color: "#5b7c4a", pages: 148 },
    { yr: "2025", title: "¿Cómo vamos con el transporte público?", color: "#a4351d", pages: 28 },
  ];
  return (
    <section id="publicaciones" style={{
      background: "#fff",
      backgroundImage: "url('../../assets/texture-paper.svg')",
      backgroundSize: "300px 300px",
      borderTop: "1px solid rgba(60,57,54,0.10)",
      borderBottom: "1px solid rgba(60,57,54,0.10)",
    }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "96px 24px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 36, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{
              fontFamily: "Montserrat, sans-serif", fontSize: 12, fontWeight: 700,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "#ca752d", marginBottom: 10,
            }}>Investigación abierta</div>
            <h2 style={{
              fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 40,
              letterSpacing: "-0.015em", color: "#3c3936", margin: 0,
            }}>Publicaciones</h2>
          </div>
          <a href="#" style={{
            fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 14,
            color: "#ca752d", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6,
          }}>Ver todas <Icon name="arrowRight" size={14}/></a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 18 }}>
          {pubs.map((p, i) => (
            <a key={i} href="#" style={{
              background: "#fff", border: "1px solid rgba(60,57,54,0.10)", borderRadius: 8,
              overflow: "hidden", boxShadow: "0 1px 2px rgba(60,57,54,0.08)",
              textDecoration: "none", color: "inherit",
              display: "flex", flexDirection: "column",
            }}>
              <div style={{
                aspectRatio: "3/4", padding: "20px 18px",
                background: p.color, color: p.textDark ? "#3c3936" : "#fff",
                display: "flex", flexDirection: "column", justifyContent: "space-between",
                fontFamily: "Montserrat, sans-serif",
                backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 6px)",
              }}>
                <div style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 600, opacity: 0.85 }}>{p.yr}</div>
                <div style={{ fontSize: 15, fontWeight: 800, lineHeight: 1.15, textWrap: "balance" }}>{p.title}</div>
              </div>
              <div style={{ padding: "10px 14px", fontSize: 11, color: "#6a5a4a", fontFamily: "JetBrains Mono, monospace", display: "flex", justifyContent: "space-between" }}>
                <span>PDF</span><span>{p.pages} pp</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
window.PublicationShelf = PublicationShelf;
