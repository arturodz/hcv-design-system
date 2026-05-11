function Hero() {
  return (
    <section style={{
      background: "#f6f1ea",
      backgroundImage: "url('../../assets/texture-paper.svg')",
      backgroundSize: "300px 300px",
      borderBottom: "1px solid rgba(60,57,54,0.10)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        maxWidth: 1180, margin: "0 auto",
        padding: "96px 24px 128px",
        display: "grid", gridTemplateColumns: "1.1fr 0.9fr",
        gap: 64, alignItems: "center",
        position: "relative", zIndex: 2,
      }}>
        <div>
          <div style={{
            fontFamily: "Montserrat, sans-serif", fontSize: 12, fontWeight: 700,
            letterSpacing: "0.16em", textTransform: "uppercase",
            color: "#ca752d", marginBottom: 20,
          }}>
            Observatorio ciudadano · Hermosillo, Sonora
          </div>
          <h1 style={{
            fontFamily: "Montserrat, sans-serif", fontWeight: 800,
            fontSize: 64, lineHeight: 1.02, letterSpacing: "-0.02em",
            color: "#3c3936", margin: "0 0 24px", textWrap: "balance",
          }}>
            Hacer de lo público <span style={{ color: "#ca752d", fontStyle: "italic" }}>un reto.</span>
          </h1>
          <p style={{
            fontFamily: "Open Sans, sans-serif", fontSize: 19,
            lineHeight: 1.55, color: "#6a5a4a",
            maxWidth: 520, margin: "0 0 36px",
          }}>
            Somos una iniciativa sin fines de lucro y apartidista. Promovemos la participación
            ciudadana con el propósito de que Hermosillo sea un mejor lugar para vivir.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button variant="primary" size="lg">
              Saber más <Icon name="arrowRight" size={16}/>
            </Button>
            <Button variant="secondary" size="lg">
              <Icon name="download" size={16}/> Informe 2025
            </Button>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div style={{
            aspectRatio: "4/5",
            borderRadius: 12,
            background: "linear-gradient(160deg, #ca752d 0%, #eaae3c 60%, #c8902a 100%)",
            boxShadow: "0 16px 40px rgba(60,57,54,0.18)",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* radial sun */}
            <div style={{
              position: "absolute", top: "18%", right: "-15%",
              width: 280, height: 280, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,255,255,0.45), transparent 60%)",
            }}/>
            {/* saguaro horizon at bottom */}
            <img src="../../assets/pattern-saguaro.svg"
                 alt="Sonoran horizon"
                 style={{
                   position: "absolute", bottom: 0, left: 0, right: 0,
                   width: "100%", filter: "brightness(0) invert(0.18)",
                   opacity: 0.55,
                 }}/>
          </div>
          <div style={{
            position: "absolute", bottom: -28, left: -24,
            background: "#fff", border: "1px solid rgba(60,57,54,0.10)",
            borderRadius: 12, padding: "14px 20px",
            boxShadow: "0 8px 24px rgba(60,57,54,0.10)",
            display: "flex", flexDirection: "column", gap: 2,
          }}>
            <div style={{
              fontFamily: "Montserrat, sans-serif", fontSize: 10, fontWeight: 700,
              letterSpacing: "0.14em", textTransform: "uppercase", color: "#ca752d",
            }}>Indicadores 2025</div>
            <div style={{
              fontFamily: "Montserrat, sans-serif", fontSize: 32, fontWeight: 800,
              color: "#3c3936", lineHeight: 1, fontFeatureSettings: '"tnum" 1',
            }}>62<span style={{ fontSize: 18, color: "#6a5a4a" }}>%</span></div>
            <div style={{ fontSize: 11, color: "#6a5a4a" }}>satisfacción con servicios públicos</div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
