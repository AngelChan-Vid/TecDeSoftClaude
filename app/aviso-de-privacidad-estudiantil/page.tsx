import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Aviso de Privacidad Estudiantil | Tecnológico de Software",
  robots: { index: false, follow: false },
};

export default function AvisoPrivacidadEstudiantilPage() {
  return (
    <main className="bg-[#f0f0f0] min-h-screen">
      <Header />
      <div className="max-w-[860px] mx-auto px-6 pt-[136px] pb-[100px]">
        <div className="bg-white rounded-[32px] p-8 lg:p-14 flex flex-col gap-8">

          <div className="flex flex-col gap-2">
            <h1 className="text-[clamp(24px,3vw,36px)] font-black text-[#01072a] leading-tight">
              Aviso de Privacidad Integral
            </h1>
            <p className="text-base font-semibold text-[#424242]">Estudiantes del Instituto Tecnológico de Software</p>
          </div>

          <div className="flex flex-col gap-8 text-[#424242] text-[15px] leading-relaxed">

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">I. Identidad y domicilio del responsable.</h2>
              <p>CAPACITI S.C.P., comercialmente conocida como "INSTITUTO TECNOLÓGICO DE SOFTWARE" ("La Institución"), con domicilio en la calle 18 número 103 planta baja entre calles 23 y 25 de la colonia México, de la ciudad de Mérida, Yucatán, México C.P. 97125, es responsable del tratamiento de los datos personales que usted (el "Titular") nos proporcione, los cuales serán protegidos conforme a lo dispuesto por la Ley General de Protección de Datos Personales en Posesión de Sujetos Obligados, y demás normatividad que resulte aplicable.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">II. Datos personales y datos personales sensibles.</h2>
              <p>Para las finalidades posteriormente señaladas, se recaban los datos personales que el Titular proporciona a través del llenado y remisión física, medios electrónicos, redes sociales, llamadas telefónicas, chat y/o cualquier otro medio, y que serán sometidos a tratamiento son: (i) Datos de identificación tales como nombre completo, domicilio, CURP, lugar de nacimiento, rubrica y/o firma, sexo, biométricos; (ii) correo electrónico; (iii) número de teléfono fijo y/o celular; (iv) uso de imagen; (v) información académica (vi) en ocasiones la institución podrá solicitar datos sensibles tales como datos de salud, lengua indígena que habla, origen racial o étnico. (los "Datos").</p>
              <p>La información proporcionada también se utilizará para fines estadísticos y se presentará disociada del titular de los datos personales, por lo que no será posible identificarlo.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">III. Finalidades del tratamiento de sus datos.</h2>
              <p className="font-semibold text-[#212121]">Primarias</p>
              <ul className="flex flex-col gap-2 pl-4">
                {[
                  "Para crear un expediente de estudiante y asignarle una matrícula;",
                  "Para la elaboración de diversos documentos académicos durante la estancia en la institución",
                  "Para la elaboración de los recibos de pago de los diferentes servicios ofrecidos en esta Institución;",
                  "Para evaluarle e informarle del desempeño académico;",
                  "Para otorgarle becas en caso de cumplir con los requisitos establecidos;",
                  "Para enviarle información sobre asuntos escolares, administrativos y financieros,",
                  "Para tramitar el alta del Seguro Estudiantil Privado",
                  "Para participar en programas de vinculación con instituciones públicas o privadas",
                  "Para identificarle en la aplicación de exámenes,",
                  "Para la asignación y/o selección de Servicio Social, prácticas profesionales y proyectos Dual en empresas",
                  "Para la administración del acceso electrónico a los sistemas e infraestructuras tecnológicas del Instituto,",
                  "Elaboración y registro de los documentos que acrediten sus estudios en este Instituto y ante las autoridades estatales y federales",
                  "Para contactar a sus familiares o terceros en caso de emergencia,",
                  "Para realizar reportes estadísticos trimestrales, cuatrimestrales y anuales, y",
                  "Para realizar reportes financieros",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-[#00aeea]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="font-semibold text-[#212121]">Secundarias</p>
              <ul className="flex flex-col gap-2 pl-4">
                {[
                  "Para elaborar un perfil para la bolsa de trabajo",
                  "Para envío de información con fines de mercadotecnia",
                  "Para comunicarle sobre cursos, diplomados y eventos.",
                  "Para aplicación de encuestas",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-[#00aeea]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">IV. Transferencia de datos personales y su negativa.</h2>
              <p>Para poder cumplir con las finalidades de este Aviso de Privacidad, así como para poder tratar los Datos, es posible que La Institución, entregue todo o parte de los Datos a terceras personas, las que podrán ser físicas o morales, empresas filiales o subsidiarias, entidades gubernamentales que requieran conocer esta información, incluyendo servidores de almacenamiento de información, quienes quedarán obligados, por contrato, a mantener la confidencialidad de los Datos y conforme a este Aviso de Privacidad. Los terceros receptores, podrán ser, de forma enunciativa, más no limitativa, empresas, autoridades gubernamentales e instituciones Privadas.</p>
              <p>La Institución, se compromete a contar con las medidas legales y de seguridad suficientes y necesarias para garantizar que sus Datos permanezcan confidenciales y seguros.</p>
              <p>El Titular no deberá añadir datos personales no requeridos o diferentes a aquellos solicitados por La Institución en los campos designados para ello, ya que cualquier conducta contraria no garantiza la confidencialidad de dicha información.</p>
              <p>Para manifestar su oposición para que La Institución transfiera y/o comparta sus datos personales, el titular deberá enviar un correo electrónico a la dirección contacto@tecdesoftware.edu.mx indicándonos en el cuerpo del correo su (i) el nombre completo del Titular; (ii) su domicilio y/o correo electrónico y/o cualquier otro medio para comunicarle la respuesta a su solicitud; (iii) los documentos oficiales que acrediten la identidad o, en su caso, la representación legal del Titular; (iv) la descripción clara y precisa de los Datos respecto de los que se busca ejercer alguno de los derechos antes mencionados; y (v) cualquier otro elemento o documento que facilite la localización de los Datos del Titular, así como cumplir con el procedimiento establecido para el ejercicio de los Derechos ARCO (cuyo término se define más adelante), señalado en la Sección V del presente Aviso de Privacidad.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">V. ¿Dónde puedo ejercer mis Derechos ARCO?</h2>
              <p>Usted podrá ejercer sus derechos de acceso, rectificación, cancelación u oposición (derechos ARCO) al tratamiento de sus datos personales, de conformidad con el artículo 16 párrafo segundo de la Constitución Política de los Estados Unidos Mexicanos, así como del Título Tercero, Capítulos I y II de la Ley General de Protección de Datos Personales en Posesión de Sujetos Obligados.</p>
              <p>El Titular tendrá derecho a solicitar a La Institución en cualquier momento el acceso, rectificación, cancelación u oposición respecto de sus Datos (los "Derechos ARCO"), para lo cual deberá presentar en la Institución ubicado en la calle 18 número 103 entre calles 23 y 25, de la colonia México, Mérida, Yucatán, C.P. 97125 o al correo electrónico: contacto@tecdesoftware.edu.mx su solicitud.</p>
              <p>La solicitud para ejercer los Derechos ARCO, o para revocar el consentimiento al tratamiento de los datos personales, deberá contener y estar acompañada de lo siguiente: (i) el nombre completo del Titular; (ii) su domicilio y/o correo electrónico y/o cualquier otro medio para comunicarle la respuesta a su solicitud; (iii) los documentos oficiales que acrediten la identidad o, en su caso, la representación legal del Titular; (iv) la descripción clara y precisa de los Datos respecto de los que se busca ejercer alguno de los derechos antes mencionados; y (v) cualquier otro elemento o documento que facilite la localización de los Datos del Titular.</p>
              <p>Una vez que La Institución reciba el escrito del Titular referente al ejercicio de sus Derechos ARCO, La Institución dentro de los 15 días hábiles analizará, atenderá y enviará al Titular la respuesta correspondiente. El medio del envío de la respuesta podrá ser por la forma que indique el Titular o utilizando el mismo medio por el cual el Titular le hizo llegar el correspondiente escrito a La Institución.</p>
              <p>En caso de que el titular se sienta afectado y/o no conforme con la resolución emitida por La Institución, tiene disponible la acción de protección de derechos ante el Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">VI. Modificaciones al Aviso de Privacidad.</h2>
              <p>La Institución podrá modificar el presente Aviso de Privacidad tantas veces como considere necesario, tanto para guardar congruencia con los ordenamientos legales aplicables, a petición de las autoridades competentes y/o a nuestra propia conveniencia. En tanto La Institución no modifique su identidad, se requieran del Titular más datos de los aquí mencionados, se modifique el fin del presente Aviso de Privacidad y/o cambien las condiciones de transferencia, el Titular está de acuerdo y conforme en que la forma de notificar cualquier cambio a este Aviso de Privacidad será a través de la publicación correspondiente en la página de Internet www.tecdesoftware.edu.mx</p>
              <p>Es obligación del Titular visitar periódicamente dicho sitio a fin de verificar la versión más actual del Aviso de Privacidad. Para los casos en que el consentimiento del Titular sea necesario por los cambios realizados al presente Aviso de Privacidad, La Institución le hará llegar el aviso correspondiente a cualquiera de los medios de contacto que el Titular nos haya brindado; se entenderá que el Titular acepta dicho Aviso hasta que no recibamos cualquier comunicación en sentido contrario.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">VII. De la aceptación de los términos.</h2>
              <p>La Institución, tratará su información y datos personales como confidenciales y mantendrá medidas preventivas dirigidas a protegerla contra pérdida, mal uso, acceso no autorizado, alteración o destrucción, no la divulgará para otro propósito que no sea el establecido en el presente Aviso de Privacidad, salvo que exista autorización expresa del titular para otro fin. Su información será tratada como confidencial y será administrada durante el tiempo necesario para lograr los fines mencionados en el presente Aviso de Privacidad, el cual podrá actualizarse para reflejar los cambios en nuestras prácticas para recabar información.</p>
              <p>Al aceptar este Aviso de Privacidad y dar de alta sus datos personales sensibles, Usted reconoce que entiende y acepta la recopilación y transmisión de su información y datos personales por parte de La Institución según se señala en el presente Aviso de Privacidad, en cumplimiento a lo dispuesto en la Ley Federal de Protección de Datos Personales en Posesión de Particulares.</p>
              <p>La oposición a la aceptación del presente Aviso de Privacidad traerá como consecuencia sin responsabilidad para La Institución, la cancelación o suspensión de los servicios que La Institución le proporciona al Titular.</p>
            </section>

            <div className="flex flex-col gap-6 border-t border-[#eeeeee] pt-6">
              <p className="text-sm text-[#9e9e9e]">Última fecha de actualización de este aviso de privacidad: Mayo-2024</p>

              <div className="flex flex-col gap-4 bg-[#f8f8f8] rounded-2xl p-6">
                <h2 className="text-base font-black text-[#01072a]">Aviso de Privacidad Simplificado</h2>
                <p className="font-semibold text-sm text-[#424242]">Para el estudiantado del Instituto Tecnológico de Software</p>
                <p>En cumplimiento con lo establecido por la Ley Federal de Protección de Datos Personales en Posesión de Particulares y su Reglamento, CAPACITI S.C.P., comercialmente conocida como "INSTITUTO TECNOLÓGICO DE SOFTWARE" ("La Institución"), con domicilio en el predio marcado con el número 103 de la calle 18 por 23 y 25 de la Colonia México, de la ciudad de Mérida, Yucatán, con teléfono de atención 999-286-6905, hace de su conocimiento la política de Privacidad en el tratamiento de sus datos personales: Los datos personales del titular, incluyendo los sensibles que actualmente o en el futuro obren en nuestra bases de datos, serán tratados por La Institución, quien será responsable de su información personal con la finalidad de identificarlo; poder comunicarlo o contactarle; conocer las formalidades para desarrollar las actividades adecuadamente, entre otras actividades con las relacionadas con la relación educativa entre el alumno y La Institución, mismo que requieren de nuestros servicios.</p>
                <p>Si desea conocer nuestro aviso de privacidad integral, lo podrá consultar en el portal www.tecdesoftware.edu.mx</p>
              </div>
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
