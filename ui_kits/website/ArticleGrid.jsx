function ArticleGrid() {
  const articles = [
    {
      tag: "Seguridad", date: "mayo 4, 2026",
      title: "Accidentes con sustancias peligrosas y la cultura de la seguridad",
      color: "linear-gradient(135deg, #ca752d 0%, #eaae3c 100%)",
    },
    {
      tag: "Movilidad", date: "abril 30, 2026",
      title: "El negocio del tráfico vehicular: ¿quién gana con una ciudad ineficiente?",
      color: "linear-gradient(135deg, #3c3936 0%, #6a5a4a 100%)",
    },
    {
      tag: "Integridad", date: "abril 20, 2026",
      title: "La integridad empresarial: el cimiento de la sostenibilidad y la resiliencia",
      color: "linear-gradient(135deg, #5b7c4a 0%, #8aa775 100%)",
    },
    {
      tag: "Medio Ambiente", date: "abril 13, 2026",
      title: "De la hora del planeta a la gobernanza ambiental",
      color: "linear-gradient(135deg, #a4351d 0%, #ca752d 100%)",
    },
  ];
  const [hover, setHover] = React.useState(null);
  return (
    <section style={{ background: "#f6f1ea" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "96px 24px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 36, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{
              fontFamily: "Montserrat, sans-serif", fontSize: 12, fontWeight: 700,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "#ca752d", marginBottom: 10,
            }}>Lo más reciente</div>
            <h2 style={{
              fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 40,
              letterSpacing: "-0.015em", color: "#3c3936", margin: 0,
            }}>Artículos</h2>
          </div>
          <a href="#" style={{
            fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 14,
            color: "#ca752d", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6,
          }}>Ver todos <Icon name="arrowRight" size={14}/></a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {articles.map((a, i) => (
            <a key={i} href="#"
               onMouseEnter={() => setHover(i)}
               onMouseLeave={() => setHover(null)}
               style={{
                 background: "#fff", borderRadius: 12, overflow: "hidden",
                 border: "1px solid rgba(60,57,54,0.10)",
                 boxShadow: hover === i ? "0 8px 24px rgba(60,57,54,0.10)" : "0 1px 2px rgba(60,57,54,0.08)",
                 transform: hover === i ? "translateY(-2px)" : "translateY(0)",
                 transition: "all 200ms cubic-bezier(0.2,0.7,0.2,1)",
                 textDecoration: "none", color: "inherit",
                 display: "flex", flexDirection: "column",
               }}>
              <div style={{ aspectRatio: "16/9", background: a.color, position: "relative" }}>
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18), transparent 50%)" }}/>
              </div>
              <div style={{ padding: "16px 18px 20px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                <div style={{
                  fontFamily: "Montserrat, sans-serif", fontSize: 10, fontWeight: 700,
                  letterSpacing: "0.12em", textTransform: "uppercase", color: "#ca752d",
                }}>{a.tag}</div>
                <h3 style={{
                  fontFamily: "Montserrat, sans-serif", fontSize: 16, fontWeight: 700,
                  lineHeight: 1.25, color: "#3c3936", margin: 0, textWrap: "balance",
                }}>{a.title}</h3>
                <div style={{ marginTop: "auto", paddingTop: 8, fontSize: 12, color: "#9c8a78", fontFamily: "Open Sans, sans-serif" }}>
                  <strong style={{ color: "#6a5a4a", fontWeight: 600 }}>Comunicación HCV</strong> · {a.date}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
window.ArticleGrid = ArticleGrid;
