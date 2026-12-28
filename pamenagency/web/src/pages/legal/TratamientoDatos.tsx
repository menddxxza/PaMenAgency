import { LegalPage } from './LegalPage'
import { site } from '@/content/site'

export default function TratamientoDatos() {
  return (
    <LegalPage
      title="Política de tratamiento de datos"
      description="Detalle de las actividades de tratamiento de datos personales realizadas a través del sitio web de PamenAgency."
      path="/legal/tratamiento-de-datos" updated="27 de diciembre de 2026"
    >
      <h2>1. Objeto de este documento</h2>
      <p>
        Este documento amplía la política de privacidad y describe, actividad por actividad, qué
        datos se tratan a través del sitio web y de las herramientas, con qué base jurídica y durante cuánto tiempo. Es
        el detalle operativo de lo que allí se resume.
      </p>

      <h2>2. Actividades de tratamiento</h2>

      <h3>2.1 Atención de consultas recibidas por el formulario</h3>
      <ul>
        <li>
          <strong>Categorías de interesados:</strong> personas que envían el formulario de contacto.
        </li>
        <li>
          <strong>Categorías de datos:</strong> identificativos y de contacto, más la información
          que la persona decida incluir en el mensaje.
        </li>
        <li>
          <strong>Finalidad:</strong> responder a la consulta y, en su caso, elaborar una propuesta.
        </li>
        <li>
          <strong>Base jurídica:</strong> consentimiento del interesado y medidas precontractuales
          adoptadas a su petición.
        </li>
        <li>
          <strong>Conservación:</strong> mientras dure la consulta y, después, durante los plazos
          de prescripción aplicables.
        </li>
        <li>
          <strong>Destinatarios:</strong> proveedores de alojamiento y de correo electrónico como
          encargados del tratamiento.
        </li>
      </ul>

      <h3>2.2 Gestión del consentimiento de cookies</h3>
      <ul>
        <li>
          <strong>Datos:</strong> la elección realizada sobre las categorías de cookies y la fecha
          en que se realizó.
        </li>
        <li>
          <strong>Ubicación:</strong> almacenamiento local del navegador de la persona usuaria.
          Esta información no se transmite a ningún servidor.
        </li>
        <li>
          <strong>Base jurídica:</strong> cumplimiento de la obligación legal de acreditar el
          consentimiento.
        </li>
      </ul>

      <h3>2.3 Diagnóstico orientativo</h3>
      <p>
        Las respuestas del diagnóstico se procesan exclusivamente en el navegador de la persona
        usuaria y no se transmiten ni se almacenan. No existe tratamiento de datos personales por
        parte del responsable en esta funcionalidad.
      </p>

      <h3>2.4 Cuentas y planes de las herramientas</h3>
      <ul>
        <li>
          <strong>Datos:</strong> nombre, empresa, correo electrónico, huella de la contraseña y plan
          contratado. Los datos de la tarjeta los trata Stripe.
        </li>
        <li>
          <strong>Finalidad y base jurídica:</strong> prestar y cobrar el servicio, en ejecución del
          contrato.
        </li>
        <li>
          <strong>Conservación:</strong> mientras exista la cuenta y, después, lo que obligue la ley
          para los datos de facturación. Las demos sin registro se borran en menos de 48 horas.
        </li>
      </ul>

      <h3>2.5 Contenido que las empresas meten en las herramientas</h3>
      <ul>
        <li>
          <strong>Quién responde:</strong> cada empresa es la responsable; {site.name} actúa como
          encargada, según el apartado 7 de los términos y condiciones.
        </li>
        <li>
          <strong>Registro de consultas del Asistente:</strong> qué persona abre, descarga o recibe en
          una respuesta cada documento. Sirve para controlar el acceso a la documentación, solo lo ve
          la administración de la empresa y se borra al cabo de un año.
        </li>
        <li>
          <strong>Conservación del resto:</strong> hasta que la empresa lo borre o borre su cuenta.
        </li>
      </ul>

      <h2>3. Encargados del tratamiento</h2>
      <p>
        Los proveedores que acceden a datos personales por cuenta del responsable lo hacen bajo
        contrato conforme al artículo 28 del RGPD. Relación de encargados: Vercel Inc. (alojamiento
        web) y Google LLC (Gmail, correo electrónico). En las herramientas, además, Neon (base de
        datos) y Groq (inteligencia artificial). Stripe gestiona los pagos.
      </p>

      <h2>4. Medidas de seguridad</h2>
      <ul>
        <li>Transmisión cifrada mediante HTTPS en todo el sitio.</li>
        <li>Acceso a los mensajes recibidos limitado a las personas que deben atenderlos.</li>
        <li>Minimización: sólo se solicitan los datos necesarios para responder.</li>
        <li>Supresión de la información una vez cumplidos los plazos de conservación.</li>
      </ul>

      <h2>5. Ejercicio de derechos</h2>
      <p>
        Las solicitudes de acceso, rectificación, supresión, limitación, portabilidad u oposición
        se dirigen a {site.email} y se responden en el
        plazo máximo de un mes desde su recepción, prorrogable conforme a la normativa.
      </p>

      <h2>6. Violaciones de seguridad</h2>
      <p>
        En caso de violación de seguridad de los datos personales, se notificará a la autoridad de
        control competente en el plazo legalmente previsto y, cuando proceda por el riesgo para los
        derechos y libertades, a las personas afectadas.
      </p>
    </LegalPage>
  )
}
