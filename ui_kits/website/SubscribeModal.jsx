function SubscribeModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(60,57,54,0.6)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 100, padding: 24,
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: "#fff", borderRadius: 12, padding: "40px 36px",
        maxWidth: 480, width: "100%",
        boxShadow: "0 16px 40px rgba(60,57,54,0.30)",
        position: "relative",
      }}>
        <button onClick={onClose} style={{
          position: "absolute", top: 16, right: 16, background: "transparent",
          border: "none", cursor: "pointer", color: "#6a5a4a",
          width: 32, height: 32, borderRadius: 999,
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}><Icon name="close" size={18}/></button>
        <div style={{
          fontFamily: "Montserrat, sans-serif", fontSize: 12, fontWeight: 700,
          letterSpacing: "0.14em", textTransform: "uppercase", color: "#ca752d", marginBottom: 12,
        }}>Suscribirte</div>
        <h3 style={{
          fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 26,
          lineHeight: 1.15, color: "#3c3936", margin: "0 0 8px",
        }}>Recibe nuestro boletín</h3>
        <p style={{ fontSize: 14, color: "#6a5a4a", margin: "0 0 24px" }}>
          Investigación, artículos y agendas ciudadanas, directo a tu correo.
        </p>
        <form onSubmit={(e) => { e.preventDefault(); onClose(); }} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input type="email" placeholder="Email *" required
                 style={{ padding: "12px 14px", border: "1.5px solid rgba(60,57,54,0.18)", borderRadius: 6, fontFamily: "Open Sans, sans-serif", fontSize: 14 }}/>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <input type="text" placeholder="Nombre(s)"
                   style={{ padding: "12px 14px", border: "1.5px solid rgba(60,57,54,0.18)", borderRadius: 6, fontFamily: "Open Sans, sans-serif", fontSize: 14 }}/>
            <input type="text" placeholder="Apellido(s)"
                   style={{ padding: "12px 14px", border: "1.5px solid rgba(60,57,54,0.18)", borderRadius: 6, fontFamily: "Open Sans, sans-serif", fontSize: 14 }}/>
          </div>
          <Button variant="primary" size="lg" type="submit" style={{ justifyContent: "center", marginTop: 4 }}>
            Suscribirme
          </Button>
          <div style={{ fontSize: 11, color: "#9c8a78", textAlign: "center", marginTop: 4 }}>
            100% sitio seguro · No vendemos tus datos.
          </div>
        </form>
      </div>
    </div>
  );
}
window.SubscribeModal = SubscribeModal;
