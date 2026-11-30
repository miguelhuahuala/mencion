export const metadata = { title: "Política de privacidad" };

const CONTACT = process.env.CONTACT_EMAIL ?? "contacto@menciones.org";

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 text-sm leading-relaxed">
      <h1 className="text-2xl font-semibold tracking-tight">Política de privacidad</h1>
      <p className="text-muted">Última actualización: 30 de noviembre de 2026.</p>

      <h2 className="pt-2 font-semibold">Qué datos tratamos</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Tu correo electrónico y tu contraseña (guardada cifrada con un hash; nadie puede leerla).</li>
        <li>Lo que configuras en tus proyectos: marcas, dominios, competidores y prompts.</li>
        <li>Los resultados de las mediciones: las respuestas de las IAs y las fuentes que citan.</li>
      </ul>

      <h2 className="pt-2 font-semibold">Para qué los usamos</h2>
      <p>
        Solo para darte el servicio: identificarte al ingresar y medir la visibilidad de las marcas que configuras. No vendemos
        ni cedemos tus datos a terceros con fines comerciales.
      </p>

      <h2 className="pt-2 font-semibold">Con quién se comparten: nuestros proveedores</h2>
      <p>
        Menciones no consulta a las IAs directamente: usamos servicios de terceros. Les enviamos solo lo necesario para cada
        tarea:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>
            <a className="text-accent underline" href="https://dataforseo.com" target="_blank" rel="noopener noreferrer">DataForSEO</a>
          </strong>{" "}
          (proveedor de datos y APIs para SEO). Consumimos sus APIs para obtener las respuestas de ChatGPT, Claude, Gemini y
          Perplexity y las fuentes que citan: le enviamos tus prompts y el país e idioma del proyecto, y DataForSEO hace esas
          consultas en los servicios de OpenAI, Anthropic, Google y Perplexity. En “Descubrir prompts” le
          enviamos los productos o categorías que escribes, para obtener las preguntas más buscadas y su volumen estimado. No le
          enviamos tu correo ni los datos de tu cuenta.
        </li>
        <li>
          <strong>Anthropic (Claude).</strong> Para clasificar el sentiment, le enviamos cada prompt, su respuesta y los nombres
          de las marcas mencionadas.
        </li>
        <li>
          <strong>Resend.</strong> Envía los correos del servicio, como la verificación de tu cuenta y la recuperación de tu
          contraseña: recibe tu dirección de correo y el contenido de esos mensajes.
        </li>
        <li>
          <strong>Google Analytics.</strong> Mide de forma agregada cómo se usa el sitio (ver “Cookies”).
        </li>
        <li>
          <strong>Railway.</strong> Aloja la aplicación y su base de datos.
        </li>
      </ul>
      <p>
        Algunos de estos proveedores procesan los datos fuera del Perú (por ejemplo, en Estados Unidos). Los nombres de tus
        marcas y competidores se usan dentro de Menciones para analizar las respuestas y no se envían a DataForSEO, salvo que
        los escribas dentro de un prompt.
      </p>

      <h2 className="pt-2 font-semibold">Tus derechos</h2>
      <p>
        De acuerdo con la Ley N.° 29733, Ley de Protección de Datos Personales del Perú, puedes pedir acceso, rectificación,
        cancelación u oposición al tratamiento de tus datos escribiendo a{" "}
        <a className="text-accent underline" href={`mailto:${CONTACT}`}>{CONTACT}</a>. Si eliminas tu proyecto, se borran también
        sus mediciones.
      </p>

      <h2 className="pt-2 font-semibold">Cookies</h2>
      <p>
        Usamos una cookie técnica para mantener tu sesión iniciada y Google Analytics para medir de forma agregada cómo se usa el
        sitio (páginas visitadas, país, tipo de dispositivo), con la IP anonimizada. No usamos cookies publicitarias ni vendemos
        esos datos. Puedes bloquear Google Analytics desde la configuración de tu navegador.
      </p>
    </article>
  );
}
