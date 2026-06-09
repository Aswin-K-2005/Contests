const input = {
  en: { hello: "Hello", bye: "Goodbye" },
  fr: { hello: "Bonjour", bye: "Au revoir" },
  es: { hello: "Hola" }
};

const output = {};

Object.entries(input).forEach(([lang, translations]) => {
  Object.entries(translations).forEach(([key, value]) => {
    if (!output[key]) {
      output[key] = {};
    }
    output[key][lang] = value;
  });
});

console.log(output);
   
