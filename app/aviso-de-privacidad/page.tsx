import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Aviso de Privacidad | Tecnológico de Software",
  robots: { index: false, follow: false },
};

export default function AvisoPrivacidadPage() {
  return (
    <main className="bg-[#f0f0f0] min-h-screen">
      <Header />
      <div className="max-w-[860px] mx-auto px-6 pt-[136px] pb-[100px]">
        <div className="bg-white rounded-[32px] p-8 lg:p-14 flex flex-col gap-8">

          <div className="flex flex-col gap-2">
            <h1 className="text-[clamp(24px,3vw,36px)] font-black text-[#01072a] leading-tight">
              Aviso de Privacidad Integral
            </h1>
            <p className="text-base font-semibold text-[#424242]">Instituto Tecnológico de Software</p>
          </div>

          <div className="flex flex-col gap-8 text-[#424242] text-[15px] leading-relaxed">

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">I. De la identidad y domicilio del responsable.</h2>
              <p>CAPACITI S.C.P., comercialmente conocida como "INSTITUTO TECNOLÓGICO DE SOFTWARE" (el "Responsable" y/o "Instituto tecnológico de software"), será el encargado de tratar los datos personales que usted (el "Titular") nos proporcione. Para los efectos señalados en el presente Aviso de Privacidad, el Responsable señala como su domicilio el ubicado en la calle 18 número 103 planta baja entre calles 23 y 25 de la colonia México, de la ciudad de Mérida, Yucatán. C.P. 97125</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">II. De los datos personales que serán sometidos a tratamiento.</h2>
              <p>Los datos personales que el Titular proporcione a través del llenado y remisión física o electrónica, redes sociales, llamadas telefónicas, chat y/o cualquier otro medio, y que serán sometidos a tratamiento son: (i) nombre(s), apellido paterno y apellido materno; (ii) domicilio; (iii) correo electrónico; (iv) número de teléfono, celular y/o fax; (v) fotografía; (vi) información sobre grados académicos (vii) lo relativo a historial académico y laboral (empleos anteriores); (viii) y datos relativos a interés en puestos de trabajo; (ix) aptitudes y capacidades; y (x) pretensiones laborales (incluyendo sueldo) (los "Datos").</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">III. De los datos personales sensibles.</h2>
              <p>El Responsable no solicitará en forma alguna, y el Titular no proporcionará en ningún momento al Responsable, "datos personales sensibles", es decir, aquellos datos personales íntimos o cuya utilización indebida pueda dar origen a discriminación o conlleve un riesgo grave para el Titular. El Titular se obliga a no proporcionar al Responsable ninguna información relativa a su origen racial o étnico, creencias religiosas, filosóficas y/o morales, afiliación sindical, opiniones políticas y/o preferencia sexual. En caso de que el Titular proporcione datos sensibles a través de documentos entregados físicamente o vía correo electrónico, acepta y consiente que los mismos sean tratados conforme a los términos y condiciones del sitio web y a su Aviso de Privacidad, siendo obligación del Titular no proporcionar este tipo de datos a terceros.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">IV. Del uso a sus datos.</h2>
              <p>Sus Datos serán tratados para las siguientes finalidades:</p>
              <p className="font-semibold text-[#212121]">Primarias.-</p>
              <ul className="flex flex-col gap-2 pl-4">
                {[
                  "Para la cotización, seguimiento, actualización y confirmación en cuanto a productos y servicios por contratarse o ya contratadas.",
                  "Para afiliar, bajo alguna de las diversas categorías, a los interesados en formalizar relaciones de negocios o educativas con Instituto tecnológico de software.",
                  "Para evaluación y ponderación de selección de personal, así como para la formalización de contratación de servicios profesionales o laborales que requiera Instituto tecnológico de software, incluyendo: (i) Procesos de contratación laboral o de prestación de servicios; (ii) Entrega de referencias en caso de que otra persona o empresa solicite informes sobre posibles candidatos a un puesto, trabajo, cargo o comisión.",
                  "Para el registro y atención de interesados en recibir información.",
                  "Para el cumplimiento de cualquier obligación jurídica derivada de las relaciones entre el titular y Instituto tecnológico de software.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-[#00aeea]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="font-semibold text-[#212121]">Mercadotécnicas.-</p>
              <ul className="flex flex-col gap-2 pl-4">
                <li className="flex items-start gap-2">
                  <span className="shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-[#00aeea]" />
                  Para el envío de promociones, ofertas y propaganda de Instituto Tecnológico de Software así como el ofrecimiento de nuevos productos y servicios mediante correo electrónico, WhatsApp y llamadas telefónicas.
                </li>
              </ul>
              <p className="font-semibold text-[#212121]">Accesorias.-</p>
              <ul className="flex flex-col gap-2 pl-4">
                <li className="flex items-start gap-2">
                  <span className="shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-[#00aeea]" />
                  Para la evaluación de la calidad del servicio brindado; realizar estudios internos de calidad y de procesos.
                </li>
              </ul>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">V. Del tratamiento de los datos y su negativa.</h2>
              <p>Para poder cumplir con las finalidades de este Aviso de Privacidad, así como para poder tratar los Datos, es posible que el Responsable entregue todo o parte de los Datos a terceras personas, las que podrán ser físicas o morales, empresas filiales o subsidiarias, incluyendo proveedores de bienes o servicios de outsourcing laboral, que requieran conocer esta información, incluyendo servidores de almacenamiento de información, quienes quedarán obligados, por contrato, a mantener la confidencialidad de los Datos y conforme a este Aviso de Privacidad. Los terceros receptores, podrán ser, de forma enunciativa, más no limitativa, empresas industriales, comerciales y/o de servicios.</p>
              <p>El Responsable se compromete a contar con las medidas legales y de seguridad suficientes y necesarias para garantizar que sus Datos permanezcan confidenciales y seguros.</p>
              <p>El Titular no deberá añadir datos personales no requeridos o diferentes a aquellos solicitados por el Responsable en los campos designados para ello, ya que cualquier conducta contraria no garantiza la confidencialidad de dicha información.</p>
              <p>A efecto de que el Titular pueda manifestar su negativa o revocar el consentimiento para el tratamiento de sus datos personales, deberá dirigirse al Responsable por medio del procedimiento establecido para el ejercicio de los Derechos ARCO (cuyo término se define más adelante), señalado en la Sección VI del presente Aviso de Privacidad.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">VI. Del ejercicio de los Derechos ARCO.</h2>
              <p>El Titular tendrá derecho para solicitar al Responsable en cualquier momento el acceso, rectificación, cancelación u oposición respecto de sus Datos (los "Derechos ARCO"), para lo cual deberá enviar una solicitud al Responsable, a la siguiente dirección: Calle 18 número 103 entre calles 23 y 25, de la colonia México, Mérida, Yucatán, C.P. 97125, o al correo electrónico: contacto@tecdesoftware.edu.mx</p>
              <p>La solicitud para ejercer los Derechos ARCO, o para revocar el consentimiento al tratamiento de los datos personales, deberá contener y estar acompañada de lo siguiente: (i) el nombre, apellido paterno y materno del Titular; (ii) su domicilio y/o correo electrónico y/o cualquier otro medio para comunicarle la respuesta a su solicitud; (iii) los documentos oficiales que acrediten la identidad o, en su caso, la representación legal del Titular; (iv) la descripción clara y precisa de los Datos respecto de los que se busca ejercer alguno de los derechos antes mencionados; y (v) cualquier otro elemento o documento que facilite la localización de los Datos del Titular.</p>
              <p>Una vez que el Responsable reciba el escrito del Titular referente al ejercicio de sus Derechos ARCO, el Responsable dentro de los 15 días hábiles tendrá que analizar, atender y enviar al Titular la respuesta correspondiente. El medio del envío de la respuesta podrá ser por la forma que indique el Titular o utilizando el mismo medio por el cual el Titular le hizo llegar el correspondiente escrito al Responsable.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">VII. De los mecanismos de comunicación.</h2>
              <p>Cualquier comunicación que el Titular dirija al Responsable relacionada al presente Aviso de Privacidad, deberá realizarse a las direcciones proporcionadas para el ejercicio de los Derechos ARCO, mencionando de manera clara y precisa: (i) el nombre, apellido paterno y materno del Titular; (ii) su domicilio y/o correo electrónico y/o cualquier otro medio para comunicarle la respuesta a su solicitud; (iii) los documentos oficiales que acrediten la identidad o, en su caso, la representación legal del Titular; y (iv) la descripción clara y precisa del objeto de su comunicación.</p>
              <p>De la misma manera, el Responsable atenderá y responderá cualquier comunicación que le sea dirigida dentro de los 7 días hábiles al haber recibido dicho escrito, ya sea en la en la misma forma en el que le hicieron llegar la comunicación o en la forma en que hubiesen indicado.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">VIII. De las modificaciones al Aviso de Privacidad.</h2>
              <p>El Responsable podrá modificar el presente Aviso de Privacidad tantas veces como considere necesario, tanto para guardar congruencia con los ordenamientos legales aplicables, a petición de las autoridades competentes y/o a nuestra propia conveniencia. En tanto el Responsable no modifique su identidad, se requieran del Titular más datos de los aquí mencionados, se modifique el fin del presente Aviso de Privacidad y/o cambien las condiciones de transferencia, el Titular está de acuerdo y conforme en que la forma de notificar cualquier cambio a este Aviso de Privacidad, será a través de la publicación correspondiente en la página de Internet https://tecdesoftware.edu.mx/aviso-de-privacidad/</p>
              <p>Es obligación del Titular visitar periódicamente dicho sitio a fin de verificar la versión más actual del Aviso de Privacidad. Para los casos en que el consentimiento del Titular sea necesario por los cambios realizados al presente Aviso de Privacidad, el Responsable le hará llegar el aviso correspondiente a cualquiera de los medios de contacto que el Titular nos haya brindado; se entenderá que el Titular acepta dicho Aviso hasta que no recibamos cualquier comunicación en sentido contrario.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">IX. De la aceptación de los términos.</h2>
              <p>Instituto Tecnológico de Software tratará su información y datos personales como confidenciales y mantendrá medidas preventivas dirigidas a protegerla contra pérdida, mal uso, acceso no autorizado, alteración o destrucción, no la divulgará para otro propósito que no sea el establecido en el presente Aviso de Privacidad, salvo que exista autorización expresa del titular para otro fin. Su información será tratada como confidencial y será administrada durante el tiempo necesario para lograr los fines mencionados en el presente Aviso de Privacidad, el cual podrá actualizarse para reflejar los cambios en nuestras prácticas para recabar información.</p>
              <p>Al aceptar este Aviso de Privacidad y dar de alta sus datos personales sensibles, Usted reconoce que entiende y acepta la recopilación y transmisión de su información y datos personales por parte de Instituto Tecnológico de Software según se señala en el presente Aviso de Privacidad, en cumplimiento a lo dispuesto en la Ley Federal de Protección de Datos Personales en Posesión de Particulares.</p>
              <p>La oposición a la aceptación del presente Aviso de Privacidad traerá como consecuencia la imposibilidad para finalizar el proceso de reclutamiento y selección del puesto solicitado.</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-base font-black text-[#01072a]">X. Autoridad.</h2>
              <p>Si considera que han sido vulnerados sus derechos respecto de la protección de datos personales, tiene el derecho de acudir ante la autoridad competente.</p>
            </section>

            <p className="text-sm text-[#9e9e9e] border-t border-[#eeeeee] pt-6">
              Última modificación: 11 de Junio del 2025.
            </p>

          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
