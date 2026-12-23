import CV_CA from "../assets/cv-ca.pdf";
import CV_ES from "../assets/cv-es.pdf";
import CV_EN from "../assets/cv-en.pdf";

const CV_BY_LANG = { ca: CV_CA, es: CV_ES, en: CV_EN };

// Nombre con el que se guarda el archivo al descargarlo: NombreApellidos_CV_idioma.pdf
// (sin espacios ni tildes, que es lo que mejor llevan los portales de empleo y los ATS).
const CV_OWNER = "JavierAlgarraPerez";

/** URL y nombre de archivo del CV para un idioma (cae a inglés si no existe). */
export const cvFor = (language) => {
  const lang = CV_BY_LANG[language] ? language : "en";
  return { href: CV_BY_LANG[lang], filename: `${CV_OWNER}_CV_${lang}.pdf` };
};
