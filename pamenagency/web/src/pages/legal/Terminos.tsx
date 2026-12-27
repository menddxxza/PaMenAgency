import { LegalPage } from './LegalPage'
import { site } from '@/content/site'

export default function Terminos() {
  return (
    <LegalPage
      title="Términos y condiciones"
      description="Condiciones de uso del sitio web de PaMenAgency, de sus herramientas y del formulario de contacto."
      path="/legal/terminos" updated="27 de diciembre de 2026"
    >
      <h2>1. Ámbito</h2>
      <p>
        Estos términos regulan el uso del sitio web de {site.name}. La contratación de servicios,
        cuando se produzca, se regirá por la propuesta y el contrato firmados entre las partes,
        que prevalecerán sobre este documento en lo que se refiera a la prestación concreta.
      </p>

      <h2>2. Uso del sitio</h2>
      <p>
        El acceso es libre y gratuito. La persona usuaria se compromete a no utilizar el sitio con
        fines ilícitos, a no intentar acceder a áreas restringidas, a no introducir código dañino y
        a no realizar acciones que puedan afectar a su disponibilidad.
      </p>

      <h2>3. Contenidos divulgativos</h2>
      <p>
        Las guías del centro de conocimiento y el resto de contenidos informativos se ofrecen tal
        cual, con finalidad divulgativa. No sustituyen asesoramiento profesional y su aplicación es
        responsabilidad de quien la lleva a cabo.
      </p>

      <h2>4. Diagnóstico orientativo</h2>
      <p>
        La herramienta de diagnóstico disponible en la web genera un resultado a partir de las
        respuestas facilitadas, mediante un cálculo que se ejecuta en el propio navegador. Ese
        resultado es orientativo, no constituye un análisis profesional y no incluye estimaciones
        de ahorro, coste ni retorno de ningún tipo.
      </p>

      <h2>5. Formulario de contacto</h2>
      <p>
        El envío del formulario no genera ninguna obligación contractual para ninguna de las
        partes. Es una solicitud de información. {site.name} podrá responder, solicitar aclaraciones
        o declinar la petición.
      </p>
      <p>
        Quien utiliza el formulario garantiza que los datos facilitados son veraces y que, si
        incluye datos de terceros, cuenta con legitimación para hacerlo.
      </p>

      <h2>6. Herramientas con cuenta y demo</h2>
      <p>
        Facturas, Asistente, Incidencias y Presupuestos se pueden probar sin registrarse, en una demo
        con datos de ejemplo y un número pequeño de usos. La demo es temporal: su contenido se borra
        automáticamente en menos de 48 horas, salvo que guardes tu cuenta. No subas a la demo
        documentos que no quieras tratar así.
      </p>
      <p>
        Con una cuenta gratuita dispones de los usos de prueba que indica cada herramienta, sin
        tarjeta. Los planes de pago se cobran por adelantado a través de Stripe, al mes o al año, y se
        renuevan solos por el mismo periodo hasta que los canceles. Se cambian o cancelan desde «Mi
        plan»; si cancelas, no se te vuelve a cobrar y conservas el plan hasta el final del periodo que
        ya has pagado. Los precios se muestran sin IVA. Los límites de uso son mensuales también en el
        pago anual.
      </p>
      <p>
        El pack incluye las cuatro herramientas en su plan Profesional, con una cuenta en cada una.
        Quien lo compra activa las demás con un enlace y puede cambiar la cuenta de cada herramienta
        una vez al mes. Si el pack se cancela o no se puede cobrar, esas cuentas vuelven al plan gratis
        y conservan sus datos.
      </p>
      <p>
        Las herramientas usan inteligencia artificial y pueden equivocarse: conviene revisar el
        resultado antes de contabilizar una factura, enviar un presupuesto o tomar una decisión.
      </p>
      <p>
        Quien usa una herramienta conserva sus documentos y datos, y garantiza que puede subirlos. Se
        puede descargar todo y borrar la cuenta desde la propia herramienta.
      </p>

      <h2>7. Datos personales que metes en las herramientas</h2>
      <p>
        Cuando una empresa usa las herramientas con datos de sus clientes, proveedores o trabajadores,
        esa empresa es la responsable de esos datos y {site.name} es la encargada del tratamiento. Este
        apartado es el contrato de encargo que exige el artículo 28 del Reglamento General de
        Protección de Datos y dura mientras exista la cuenta.
      </p>
      <p>
        El encargo consiste en guardar, leer, ordenar y mostrar lo que la empresa sube, para que
        funcione la herramienta. Los datos son los que contengan sus facturas, documentos, preguntas,
        incidencias, presupuestos, fotos, firmas y notas de voz. No están pensadas para datos de salud
        ni otras categorías especiales: no los subas.
      </p>
      <p>{site.name} se compromete a:</p>
      <ul>
        <li>Tratar esos datos solo para prestar el servicio y según las instrucciones de la empresa.</li>
        <li>Mantener la confidencialidad y aplicar medidas de seguridad adecuadas al riesgo.</li>
        <li>
          Usar solo los proveedores que indica la política de privacidad, con las mismas obligaciones, y
          avisar de los cambios para que la empresa pueda oponerse.
        </li>
        <li>
          Ayudar a la empresa a atender los derechos de las personas y avisarla sin dilación indebida si
          hay una violación de seguridad que afecte a sus datos.
        </li>
        <li>Facilitarle la información necesaria para demostrar que todo esto se cumple.</li>
        <li>
          Permitirle descargar sus datos y borrarlos con la cuenta, salvo lo que la ley obligue a
          conservar.
        </li>
      </ul>
      <p>
        La empresa se compromete a tener base legal para los datos que sube y a informar a las personas
        afectadas. En el Asistente, la administración puede ver qué pregunta cada persona y qué
        documentos consulta: la empresa debe contárselo a su equipo antes de empezar a usarlo.
      </p>

      <h2>8. Propiedad intelectual</h2>
      <p>
        Los contenidos del sitio están protegidos conforme se detalla en el aviso legal. Se permite
        la cita con indicación de la fuente; no se autoriza su explotación comercial sin permiso
        previo por escrito.
      </p>

      <h2>9. Enlaces</h2>
      <p>
        El sitio puede contener enlaces a recursos externos. {site.name} no controla esos recursos
        ni responde de sus contenidos, disponibilidad o políticas.
      </p>

      <h2>10. Disponibilidad y modificaciones</h2>
      <p>
        {site.name} puede modificar, suspender o retirar total o parcialmente los contenidos del
        sitio, así como estos términos, sin necesidad de aviso previo. La versión aplicable es la
        publicada en el momento del acceso.
      </p>

      <h2>11. Ley aplicable</h2>
      <p>
        Estos términos se rigen por la legislación española. Para cualquier controversia, las
        partes se someten a los juzgados y tribunales que correspondan conforme a la normativa
        de protección de personas consumidoras y usuarias aplicable.
      </p>
    </LegalPage>
  )
}
