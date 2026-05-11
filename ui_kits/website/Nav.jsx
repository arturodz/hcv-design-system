function Nav({ onSubscribe }) {
  const [hover, setHover] = React.useState(null);
  const links = [
    { id: "inicio", label: "Inicio" },
    { id: "modelo", label: "Modelo de Incidencia" },
    { id: "quienes", label: "¿Quiénes somos?" },
    { id: "publicaciones", label: "Publicaciones" },
    { id: "transparencia", label: "Transparencia" },
    { id: "contacto", label: "Contacto" },
  ];
  return (
    <header style={{ background: "#fff", borderBottom: "1px solid rgba(60,57,54,0.10)" }}>
      {/* contact bar */}
      <div style={{
        background: "#3c3936", color: "#f6f1ea",
        fontSize: 12, fontFamily: "Open Sans, sans-serif",
      }}>
        <div style={{
          maxWidth: 1180, margin: "0 auto", padding: "8px 24px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          gap: 16,
        }}>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <a href="tel:+526621100220" style={{ color: "#f6f1ea", display: "inline-flex", gap: 6, alignItems: "center", textDecoration: "none" }}>
              <Icon name="phone" size={14}/> 662 111-0220
            </a>
            <a href="mailto:info@hermosillocomovamos.mx" style={{ color: "#f6f1ea", display: "inline-flex", gap: 6, alignItems: "center", textDecoration: "none" }}>
              <Icon name="mail" size={14}/> info@hermosillocomovamos.mx
            </a>
            <a href="#" style={{ color: "#eaae3c", textDecoration: "none", fontWeight: 600 }}>Mejora Regulatoria</a>
          </div>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <a href="#" style={{ color: "#f6f1ea" }}><Icon name="facebook" size={14}/></a>
            <a href="#" style={{ color: "#f6f1ea" }}><Icon name="twitter" size={14}/></a>
            <a href="#" style={{ color: "#f6f1ea" }}><Icon name="instagram" size={14}/></a>
            <a href="#" style={{ color: "#f6f1ea" }}><Icon name="youtube" size={14}/></a>
          </div>
        </div>
      </div>
      {/* main nav */}
      <div style={{
        maxWidth: 1180, margin: "0 auto",
        padding: "18px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none" }}>
          <img src="../../assets/logo-hcv.png" alt="Hermosillo ¿Cómo Vamos?" style={{ height: 50 }}/>
          <span style={{ fontFamily: "Montserrat, sans-serif", fontStyle: "italic", fontWeight: 500, fontSize: 13, color: "#6a5a4a", maxWidth: 140, lineHeight: 1.2 }}>
            Hacer de lo público un reto
          </span>
        </a>
        <nav style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`}
               onMouseEnter={() => setHover(l.id)}
               onMouseLeave={() => setHover(null)}
               style={{
                 fontFamily: "Montserrat, sans-serif",
                 fontWeight: 600, fontSize: 13,
                 color: hover === l.id ? "#ca752d" : "#3c3936",
                 textDecoration: "none",
                 padding: "8px 12px",
                 borderRadius: 6,
                 transition: "color 150ms",
               }}>
              {l.label}
            </a>
          ))}
          <Button variant="primary" size="sm" onClick={onSubscribe} style={{ marginLeft: 8 }}>
            Suscríbete
          </Button>
        </nav>
      </div>
    </header>
  );
}
window.Nav = Nav;
