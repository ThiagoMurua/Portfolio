// cvHtml.js - Contenido del CV en HTML (generado automaticamente)
// Se usa en el boton Descargar CV.

export const CV_FILE_NAME = 'Thiago_Murua_CV.html';
export const CV_MIME_TYPE = 'text/html';

export const cvHtml = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CV - Thiago Murúa</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    background: #f1f5f9;
    color: #0f172a;
    padding: 32px 16px;
  }
  .cv {
    max-width: 820px;
    margin: 0 auto;
    background: #fff;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 20px 50px rgba(15, 23, 42, .12);
  }
  header {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #2563eb 100%);
    color: #fff;
    padding: 40px;
  }
  header h1 { font-size: 34px; letter-spacing: -.5px; }
  header .role { font-size: 15px; color: #93c5fd; margin-top: 6px; font-weight: 600; }
  header .meta { margin-top: 18px; display: flex; flex-wrap: wrap; gap: 10px; }
  header .meta span {
    background: rgba(255,255,255,.14);
    border: 1px solid rgba(255,255,255,.22);
    padding: 6px 12px; border-radius: 999px; font-size: 12.5px;
  }
  .body { padding: 36px 40px 44px; }
  section { margin-bottom: 28px; }
  h2 {
    font-size: 12px; text-transform: uppercase; letter-spacing: 2px;
    color: #2563eb; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 14px;
  }
  p.lead { font-size: 15px; line-height: 1.7; color: #334155; }
  .item { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
  .item h3 { font-size: 15.5px; color: #0f172a; }
  .item .when { font-size: 12.5px; color: #64748b; font-weight: 600; white-space: nowrap; }
  .item p { font-size: 13.5px; color: #475569; margin-top: 5px; line-height: 1.6; }
  .tags { display: flex; flex-wrap: wrap; gap: 8px; }
  .tag {
    background: #eff6ff; color: #1d4ed8; border: 1px solid #dbeafe;
    padding: 6px 12px; border-radius: 8px; font-size: 12.5px; font-weight: 600;
  }
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
  @media (max-width: 640px) { .two-col { grid-template-columns: 1fr; } }
  ul { list-style: none; }
  li { font-size: 13.5px; color: #475569; padding: 5px 0 5px 18px; position: relative; line-height: 1.55; }
  li::before { content: "▸"; position: absolute; left: 0; color: #2563eb; }
  .contact-line { font-size: 13.5px; color: #334155; padding: 4px 0; }
  .contact-line b { color: #0f172a; }
  footer {
    background: #f8fafc; border-top: 1px solid #e2e8f0;
    padding: 16px 40px; font-size: 11.5px; color: #94a3b8; text-align: center;
  }
</style>
</head>
<body>
<div class="cv">
  <header>
    <h1>Thiago Murúa</h1>
    <div class="role">Barbero · DJ · Estudiante</div>
    <div class="meta">
      <span>18 años</span>
      <span>San Vicente, Buenos Aires — Argentina</span>
      <span>Escuela Técnica N°2</span>
    </div>
  </header>

  <div class="body">
    <section>
      <h2>Perfil</h2>
      <p class="lead">
        Me apasiona el mundo de la barbería y la música, disfruto cortar el pelo y expresarme
        a través de la música como DJ. También me interesa el mundo de las finanzas, el trading
        y la bolsa, siempre buscando aprender cosas nuevas, desarrollar habilidades y encontrar
        oportunidades para crecer.
      </p>
    </section>

    <section>
      <h2>Formación académica</h2>
      <div class="item">
        <div>
          <h3>Escuela Técnica N°2 — Educación Secundaria</h3>
          <p>Secundario completo con orientación técnica.</p>
        </div>
        <div class="when">En curso / Egresado</div>
      </div>
    </section>

    <div class="two-col">
      <section>
        <h2>Habilidades técnicas</h2>
        <div class="tags">
          <span class="tag">Barbería y corte</span>
          <span class="tag">DJ / Mezcla musical</span>
          <span class="tag">Trading</span>
          <span class="tag">Análisis bursátil</span>
          <span class="tag">Finanzas</span>
          <span class="tag">React Native</span>
        </div>
      </section>

      <section>
        <h2>Habilidades blandas</h2>
        <ul>
          <li>Aprendizaje continuo</li>
          <li>Proactividad y búsqueda de oportunidades</li>
          <li>Comunicación y trato con el cliente</li>
          <li>Gestión del tiempo</li>
          <li>Creatividad y expresión artística</li>
        </ul>
      </section>
    </div>

    <section>
      <h2>Intereses</h2>
      <ul>
        <li><b>Barbería:</b> corte, atención al cliente y atención a detalle.</li>
        <li><b>Música:</b> actuación como DJ, selección y mezcla de temas.</li>
        <li><b>Finanzas:</b> trading, bolsa y análisis de oportunidades.</li>
      </ul>
    </section>

    <section>
      <h2>Contacto</h2>
      <div class="contact-line"><b>Email:</b> thiagomurua2097@gmail.com</div>
      <div class="contact-line"><b>Teléfono:</b> +54 222 454-3412</div>
      <div class="contact-line"><b>Instagram:</b> @_thiagomurua</div>
      <div class="contact-line"><b>Ubicación:</b> San Vicente, Buenos Aires, Argentina</div>
    </section>
  </div>

  <footer>Currículum generado desde la app de portafolio — Thiago Murúa</footer>
</div>
</body>
</html>
`;
