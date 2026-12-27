import { LegalPage } from './LegalPage'
import { site } from '@/content/site'

export default function Privacidad() {
  return (
    <LegalPage
      title="Política de privacidad"
      description="Qué datos personales trata PaMenAgency, con qué finalidad, durante cuánto tiempo y qué derechos puedes ejercer."
      path="/legal/privacidad" updated="27 de diciembre de 2026"
    >
      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>
          Responsable: {site.titular.nombre} (nombre comercial: {site.name})
        </li>
        <li>NIF: {site.titular.nif}</li>
        <li>Domicilio: {site.titular.domicilio}</li>
        <li>Correo de contacto: {site.email}</li>
      </ul>

      <h2>2. Qué datos tratamos</h2>
      <p>
        Este sitio recoge datos personales en dos casos: el formulario de contacto y las
        herramientas con cuenta (Facturas, Asistente, Incidencias y Presupuestos).
      </p>
      <h3>En el formulario de contacto</h3>
      <ul>
        <li>Datos identificativos: nombre y, si lo indicas, empresa.</li>
        <li>Datos de contacto: correo electrónico y, opcionalmente, teléfono.</li>
        <li>
          Datos que decidas incluir voluntariamente: sector, tipo de necesidad, referencia de
          presupuesto y el contenido del mensaje.
        </li>
      </ul>
      <p>
        No se solicitan categorías especiales de datos. Te pedimos que no incluyas en el mensaje
        datos de salud, datos de terceros ni información confidencial: para eso ya habrá un canal
        adecuado si empezamos a trabajar juntos.
      </p>

      <h3>En las herramientas</h3>
      <ul>
        <li>
          Datos de la cuenta: nombre, empresa, correo electrónico y contraseña. La contraseña no se
          guarda: se guarda una huella de la que no se puede recuperar.
        </li>
        <li>
          El contenido que subas o escribas: facturas, documentos, preguntas, incidencias,
          presupuestos, fotos y notas de voz, y los datos de clientes o proveedores que incluyan.
        </li>
        <li>
          En el Asistente, un registro de uso: las preguntas de cada persona y qué documentos abre,
          descarga o recibe en una respuesta. Lo ve la administración de su empresa.
        </li>
        <li>
          En Incidencias, el parte de trabajo puede incluir fotos y el nombre y la firma de quien lo
          recibe.
        </li>
        <li>
          Datos del plan contratado. El pago se hace en la página de Stripe: los datos de la tarjeta
          no pasan por nuestros servidores.
        </li>
        <li>
          En la demo sin registro no pedimos ningún dato. Lo que se escriba o se suba en ella se
          borra automáticamente en menos de 48 horas, salvo que decidas guardar tu cuenta.
        </li>
      </ul>
      <p>
        Si subes documentos con datos de otras personas, debes estar legitimado para hacerlo.
      </p>
      <p>
        De los datos de la cuenta y del plan responde {site.name}. De los datos personales que cada
        empresa mete en las herramientas —de sus clientes, proveedores o trabajadores— responde esa
        empresa; {site.name} los trata solo por encargo suyo, como se explica en los términos y
        condiciones. Si una empresa usa las herramientas con tus datos, dirígete primero a ella.
      </p>

      <h3>Lo que no recogemos</h3>
      <ul>
        <li>Para navegar por la web no hace falta registrarse ni crear una cuenta.</li>
        <li>No se crean perfiles ni se toman decisiones automatizadas sobre las personas.</li>
        <li>
          El diagnóstico de la web se calcula íntegramente en tu navegador: sus respuestas no se
          envían ni se almacenan en ningún servidor.
        </li>
      </ul>

      <h2>3. Finalidad y base jurídica</h2>
      <ul>
        <li>
          <strong>Responder a tu consulta.</strong> Base jurídica: tu consentimiento, prestado al
          marcar la casilla del formulario, y la aplicación de medidas precontractuales a petición
          tuya.
        </li>
        <li>
          <strong>Mantener la comunicación</strong> derivada de esa consulta mientras siga abierta.
        </li>
        <li>
          <strong>Prestar el servicio de las herramientas</strong> que uses o contrates. Base
          jurídica: la ejecución del contrato, que son las condiciones que aceptas al crear la cuenta
          o al entrar en la demo.
        </li>
      </ul>
      <p>
        No se utilizan tus datos para enviarte comunicaciones comerciales no solicitadas ni se
        incorporan a ninguna lista de difusión.
      </p>

      <h2>4. Plazo de conservación</h2>
      <p>
        Los datos del formulario se conservan durante el tiempo necesario para atender tu consulta
        y, después, durante los plazos de prescripción legalmente aplicables a posibles
        responsabilidades. Transcurridos esos plazos, se suprimen.
      </p>
      <p>
        Los datos de las herramientas se conservan mientras tengas la cuenta. Puedes descargarlos y
        borrar la cuenta con todo su contenido desde la propia herramienta, cuando quieras.
      </p>
      <p>
        En el Asistente, el registro de quién consulta cada documento se borra solo al cabo de un año.
        Las preguntas se guardan mientras exista la cuenta de quien las hizo.
      </p>

      <h2>5. Destinatarios</h2>
      <p>
        No se ceden datos a terceros salvo obligación legal. Sí pueden intervenir proveedores que
        prestan servicios técnicos —alojamiento web y correo electrónico— actuando como
        encargados del tratamiento, con contrato conforme al artículo 28 del RGPD.
      </p>
      <p>
        Proveedores utilizados: Vercel Inc. (alojamiento web) y Google LLC (Gmail, correo
        electrónico).
      </p>
      <p>
        En las herramientas intervienen además Neon (base de datos), Groq (lectura de textos, fotos y
        notas de voz con inteligencia artificial) y Stripe (pagos).
      </p>

      <h2>6. Transferencias internacionales</h2>
      <p>
        Si alguno de los proveedores anteriores trata datos fuera del Espacio Económico Europeo, la
        transferencia se ampara en una decisión de adecuación o en las cláusulas contractuales tipo
        aprobadas por la Comisión Europea. Vercel, Google, Neon, Groq y Stripe son empresas
        estadounidenses o pertenecen a grupos con matriz en Estados Unidos, así que puede haber
        tratamientos en ese país.
      </p>

      <h2>7. Tus derechos</h2>
      <p>
        Puedes ejercer los derechos de acceso, rectificación, supresión, limitación del
        tratamiento, portabilidad y oposición, así como retirar el consentimiento en cualquier
        momento, escribiendo a {site.email} e indicando
        el derecho que deseas ejercer.
      </p>
      <p>
        Si consideras que el tratamiento no se ajusta a la normativa, puedes presentar una
        reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).
      </p>

      <h2>8. Seguridad</h2>
      <p>
        Se aplican medidas técnicas y organizativas razonables para proteger los datos frente a
        pérdida, acceso no autorizado o divulgación indebida. El sitio se sirve mediante conexión
        cifrada.
      </p>

      <h2>9. Cookies</h2>
      <p>
        El uso de cookies y tecnologías similares se describe en la política de cookies, accesible
        desde el pie de página. Puedes modificar tu elección en cualquier momento.
      </p>

      <h2>10. Cambios en esta política</h2>
      <p>
        Esta política puede actualizarse para adaptarse a cambios normativos o a nuevos
        tratamientos. La fecha de la última actualización figura al final del documento. Para
        cualquier duda previa, escribe a {site.email}.
      </p>
    </LegalPage>
  )
}
