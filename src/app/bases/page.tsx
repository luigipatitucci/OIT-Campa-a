import Link from "next/link";
import styles from "./page.module.css";
export const metadata = {
  title: "Bases y condiciones | Registrarte Conviene",
  description:
    "Bases y condiciones del sorteo y encuesta de opinión Registrarte Conviene.",
};

export default function BasesPage() {
  return (
    <main className={styles.container}>
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Registrarte Conviene</p>

          <h1>
            Bases y condiciones del sorteo
            <span> y encuesta de opinión</span>
          </h1>

          <p className={styles.intro}>
            En esta página se encuentran las bases y condiciones completas de
            la acción denominada “Sorteo Registrarte Conviene”.
          </p>

          <Link
            href="/bases-sorteo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.downloadButton}
          >
            Descargar Bases y Condiciones (PDF)
          </Link>
        </header>

        <article className={styles.content}>
          <section>
            <h2>Primera: Organizador y objeto de la acción</h2>

            <p>
              Planteos SAS (en adelante, el <strong>“Organizador”</strong>), con
              domicilio legal en México 478, Moreno, Provincia de Buenos Aires,
              CUIT 30719143608, realiza esta acción denominada{" "}
              <strong>“Sorteo Registrarte Conviene”</strong> (en adelante, la{" "}
              <strong>“Acción”</strong>), con el apoyo de la Organización
              Internacional del Trabajo (OIT).
            </p>

            <p>
              La Acción tiene como objeto promover la participación en la
              encuesta de opinión destinada a medir los resultados de la
              campaña sobre registro del personal de casas particulares en el
              Área Metropolitana de Buenos Aires (AMBA).
            </p>
          </section>

          <section>
            <h2>Segunda: Vigencia y alcance territorial</h2>

            <p>
              La Acción tendrá vigencia exclusiva en el territorio de la Ciudad
              Autónoma de Buenos Aires y el Gran Buenos Aires (en adelante, el{" "}
              <strong>“Área de Cobertura”</strong>).
            </p>

            <p>
              El plazo de vigencia para participar en la Acción se inicia el{" "}
              <strong>20 de julio de 2026</strong> y finaliza el{" "}
              <strong>3 de agosto de 2026 a las 23:59 horas</strong>. Las
              encuestas completadas fuera de este período no serán consideradas
              para la adjudicación de los premios.
            </p>
          </section>

          <section>
            <h2>Tercera: Requisitos de participación (Elegibilidad)</h2>

            <p>
              Podrán participar en la Acción las personas humanas mayores de 18
              años en el Área de Cobertura y que completen la encuesta de
              opinión en su totalidad durante el plazo de vigencia.
            </p>

            <p>
              La participación es gratuita. No se exige la compra de ningún
              producto ni la contratación de servicios para participar en esta
              Acción.
            </p>

            <p>
              No podrán participar de esta Acción quienes trabajen o mantengan
              una relación de colaboración profesional directa con Planteos
              SAS, la OIT, la productora de la campaña o la agencia de
              investigación a cargo de la encuesta, como tampoco sus familiares
              directos hasta el segundo grado de consanguinidad.
            </p>
          </section>

          <section>
            <h2>
              Cuarta: Mecánica de participación y confidencialidad de datos
            </h2>

            <p>
              Quienes reúnan las condiciones de elegibilidad podrán ingresar a
              la encuesta a través de los enlaces distribuidos en la campaña de
              Meta (Facebook e Instagram). Para participar del Sorteo, deberán
              completar todo el formulario de preguntas.
            </p>

            <p>
              Al finalizar el cuestionario de opinión, se ofrecerá la opción
              voluntaria de ingresar los datos de contacto (nombre, apellido y
              dirección de correo electrónico) para registrarse en el sorteo.
            </p>

            <p>
              Se admitirá una sola participación registrada por persona humana
              y dirección de correo electrónico.
            </p>

            <p>
              Las respuestas brindadas en la encuesta se almacenarán de manera
              disociada y anónima de los datos de contacto provistos para el
              sorteo. Las opiniones recolectadas no se asociarán con la identidad
              de los participantes, protegiendo su confidencialidad conforme a
              lo establecido por la Ley 25.326 de Protección de Datos Personales
              de la República Argentina.
            </p>
          </section>

          <section>
            <h2>Quinta: Premios y condiciones de uso</h2>

            <p>
              El programa de premios de la Acción consta de{" "}
              <strong>3 (tres) premios individuales</strong>. Cada premio
              consiste en 1 (una) orden de compra digital (tarjeta de regalo o
              gift card) de supermercados Jumbo por un valor nominal de{" "}
              <strong>$150.000 (ciento cincuenta mil pesos)</strong> cada una.
              El monto total de los premios distribuidos asciende a{" "}
              <strong>$450.000 (cuatrocientos cincuenta mil pesos)</strong>.
            </p>

            <p>
              De acuerdo con las condiciones operativas de la plataforma emisora
              (Gifycard) y el comercio asociado (supermercados Jumbo), el uso del
              premio se rige por las siguientes especificaciones:
            </p>

            <ol>
              <li>
                <strong>Vencimiento:</strong> El saldo de cada orden de compra
                tiene una vigencia improrrogable de 6 (seis) meses, equivalentes
                a 180 días corridos, a partir de la fecha de su emisión.
                Transcurrido dicho plazo, la orden vencerá automáticamente y el
                saldo no utilizado se perderá sin derecho a reclamo o reembolso
                alguno.
              </li>

              <li>
                <strong>Utilización:</strong> Es válida exclusivamente para
                realizar compras presenciales en las sucursales físicas de
                supermercados Jumbo dentro de la República Argentina. No está
                habilitada para compras online a través del sitio web de Jumbo.
              </li>

              <li>
                <strong>Fraccionamiento:</strong> El saldo de la orden es
                fraccionable. Puede ser consumido en una o en varias
                transacciones sucesivas hasta agotar su valor nominal total. Si
                el monto de la compra supera el saldo disponible, el ganador
                podrá abonar la diferencia con cualquier medio de pago aceptado
                por el establecimiento comercial.
              </li>

              <li>
                <strong>Exclusiones:</strong> La orden es válida para adquirir
                cualquiera de los productos comercializados en los locales de
                Jumbo, sin exclusiones de categorías generales. No podrá ser
                canjeada por dinero en efectivo.
              </li>

              <li>
                <strong>Vuelto:</strong> No se entregará vuelto ni dinero en
                efectivo en caso de que la compra sea por un monto menor al saldo
                disponible. El saldo remanente quedará registrado en la tarjeta
                digital para futuras compras dentro de su plazo de vigencia.
              </li>
            </ol>

            <p>
              Las órdenes de compra se entregarán en formato digital a los
              correos electrónicos de los ganadores.
            </p>

            <p>
              Los premios no son transferibles, negociables, reembolsables ni
              canjeables por dinero en efectivo o por otros bienes de la entidad
              Organizadora.
            </p>

            <p>
              <strong>Aclaración marcaria:</strong> Esta Acción no cuenta con el
              patrocinio, aval, representación ni autorización directa de
              Cencosud S.A. o de supermercados Jumbo. La mención de la marca
              comercial se realiza únicamente con carácter ilustrativo para
              identificar el establecimiento donde se pueden canjear las órdenes
              de compra.
            </p>
          </section>

          <section>
            <h2>Sexta: Sorteo y asignación de suplentes</h2>

            <p>
              El sorteo de los premios se llevará a cabo el{" "}
              <strong>7 de agosto de 2026</strong>.
            </p>

            <p>
              La selección de los ganadores se realizará de forma aleatoria
              mediante una plataforma informática. Se designarán 3 (tres)
              ganadores titulares y al menos 3 (tres) ganadores suplentes por
              cada premio, ordenados por prelación.
            </p>

            <p>
              Los 3 (tres) premios se adjudicarán a 3 (tres) personas físicas
              distintas. Ningún participante podrá resultar adjudicatario de más
              de un premio.
            </p>
          </section>

          <section>
            <h2>Séptima: Notificación y adjudicación de premios</h2>

            <p>
              Los ganadores titulares serán notificados el mismo{" "}
              <strong>7 de agosto de 2026</strong> a través de correo
              electrónico, WhatsApp o llamada telefónica, de acuerdo con los
              datos suministrados al completar la encuesta.
            </p>

            <p>
              Cada ganador titular tendrá un plazo improrrogable de{" "}
              <strong>72 (setenta y dos) horas hábiles</strong> desde el envío
              de la notificación para confirmar la aceptación del premio y
              acreditar su identidad mediante el envío digital de su DNI.
            </p>

            <p>
              Si un ganador titular no responde en el plazo indicado, si los
              datos provistos fueran incorrectos, si no acreditara su identidad
              o si no cumpliera con las bases de esta Acción, perderá de forma
              automática todo derecho sobre el premio.
            </p>

            <p>
              En ese caso, el Organizador procederá a notificar al suplente
              correspondiente según el orden de prelación establecido en el
              sorteo, quien contará con el mismo plazo de 72 horas hábiles y las
              mismas condiciones para validar su adjudicación.
            </p>
          </section>

          <section>
            <h2>Octava: Tratamiento de impuestos</h2>

            <p>
              El Organizador asumirá el costo de cualquier tributo nacional,
              provincial o municipal que grave de manera directa la adjudicación
              de los premios, incluyendo el impuesto a los premios establecido
              por la Ley 20.630 y sus modificatorias, liberando al ganador de
              toda carga impositiva originada para la adjudicación del premio.
            </p>
          </section>

          <section>
            <h2>Novena: Tratamiento de datos personales y derechos</h2>

            <p>
              Los datos personales de contacto (nombre, apellido y dirección de
              correo electrónico) recolectados en el marco de esta Acción se
              utilizarán exclusivamente con el objeto de administrar el sorteo,
              verificar la identidad de los participantes y gestionar la entrega
              de los premios.
            </p>

            <p>
              Los responsables del tratamiento y almacenamiento de la base de
              datos personales son Planteos SAS y la OIT. Los datos
              identificatorios del sorteo, las respuestas recolectadas en la
              encuesta y la documentación de respaldo de los ganadores se
              conservarán hasta el{" "}
              <strong>31 de diciembre de 2026</strong>, fecha en la que serán
              eliminados de manera definitiva.
            </p>

            <p>
              Los participantes podrán ejercer sus derechos de acceso,
              rectificación, actualización y supresión de sus datos personales
              enviando un correo electrónico a{" "}
              <a href="mailto:info@registrarteconviene.ar">
                info@registrarteconviene.ar
              </a>
              , conforme a las previsiones de la Ley 25.326.
            </p>
          </section>

          <section>
            <h2>Décima: Publicación de resultados</h2>

            <p>
              A fin de resguardar la privacidad y confidencialidad de los
              participantes, los nombres e información identificatoria de las
              personas ganadoras no serán publicados en medios de comunicación
              abiertos ni redes sociales de manera masiva.
            </p>
          </section>

          <section>
            <h2>Undécima: Aceptación de las bases</h2>

            <p>
              La participación en la encuesta de opinión y en el sorteo implica
              el conocimiento y la aceptación total de estas bases y condiciones
              por parte de los participantes.
            </p>

            <p>
              Cualquier controversia o caso no previsto en las presentes bases
              será resuelto de forma exclusiva por el Organizador, en
              consonancia con la legislación aplicable en la República
              Argentina.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}