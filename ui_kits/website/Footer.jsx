function Footer() {
  return (
    <footer id="contacto" style={{ background: "#2b2825", color: "#f6f1ea", paddingTop: 80 }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr",
          gap: 48, paddingBottom: 64,
        }}>
          <div>
            <img src="../../assets/logo-hcv.png" alt="HCV"
                 style={{ height: 56, marginBottom: 18, filter: "brightness(0) invert(1)" }}/>
            <div style={{
              fontFamily: "Montserrat, sans-serif", fontSize: 12, fontWeight: 700,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "#eaae3c", marginBottom: 14,
            }}>Desde Hermosillo ¿Cómo Vamos?</div>
            <p style={{ fontFamily: "Open Sans, sans-serif", fontSize: 14, lineHeight: 1.6, color: "rgba(246,241,234,0.78)", maxWidth: 420, margin: 0 }}>
              Promovemos la participación ciudadana con el propósito de que Hermosillo sea
              un mejor lugar para vivir. Te invitamos a visitarnos.
            </p>
            <div style={{ display: "flex", gap: 14, marginTop: 20 }}>
              {["facebook","instagram","youtube","twitter"].map(n => (
                <a key={n} href="#" style={{
                  width: 36, height: 36, borderRadius: 999,
                  background: "rgba(255,255,255,0.06)",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  color: "#f6f1ea",
                }}>
                  <Icon name={n} size={16}/>
                </a>
              ))}
            </div>
          </div>
          <div>
            <div style={{
              fontFamily: "Montserrat, sans-serif", fontSize: 12, fontWeight: 700,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "#eaae3c", marginBottom: 18,
            }}>Mapa del Sitio</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {["Inicio","¿Quiénes somos?","Artículos","Publicaciones","Contacto","Política de privacidad"].map(l => (
                <li key={l}><a href="#" style={{ color: "rgba(246,241,234,0.78)", textDecoration: "none", fontFamily: "Open Sans, sans-serif", fontSize: 14 }}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div style={{
              fontFamily: "Montserrat, sans-serif", fontSize: 12, fontWeight: 700,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "#eaae3c", marginBottom: 18,
            }}>Contacto</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontFamily: "Open Sans, sans-serif", fontSize: 14, color: "rgba(246,241,234,0.78)" }}>
              <a href="tel:+526621100220" style={{ color: "inherit", textDecoration: "none", display: "inline-flex", gap: 8, alignItems: "center" }}>
                <Icon name="phone" size={14}/> 662 111-0220
              </a>
              <a href="mailto:info@hermosillocomovamos.mx" style={{ color: "inherit", textDecoration: "none", display: "inline-flex", gap: 8, alignItems: "center" }}>
                <Icon name="mail" size={14}/> info@hermosillocomovamos.mx
              </a>
              <a href="#" style={{ color: "#eaae3c", textDecoration: "none", fontWeight: 600 }}>Mejora Regulatoria →</a>
            </div>
          </div>
        </div>
        {/* horizon strip */}
        <div style={{ height: 64, opacity: 0.55, filter: "brightness(0) invert(1)" }}>
          <img src="../../assets/pattern-saguaro.svg" style={{ width: "100%", height: "100%" }}/>
        </div>
        <div style={{
          borderTop: "1px solid rgba(246,241,234,0.10)",
          padding: "20px 0", fontSize: 12, color: "rgba(246,241,234,0.5)",
          fontFamily: "Open Sans, sans-serif",
          display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
        }}>
          <div>© 2026 Hermosillo ¿Cómo Vamos? · Todos los derechos reservados</div>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Aviso de Privacidad</a>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
