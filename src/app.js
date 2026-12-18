var password = "admin123";          // secret en dur
var apiKey = "sk-123456789abcdef";

function calculTotal(items) {
  var total = 0;
  var unused = 42;                  // variable inutilisee
  for (var i = 0; i < items.length; i++) {
    if (items[i].prix == null) {    // == au lieu de ===
      total = total;                // auto-affectation
    } else {
      total = total + items[i].prix;
    }
  }
  return total;
}

function calculTotal2(items) {      // copie identique de calculTotal
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    if (items[i].prix == null) {
      total = total;
    } else {
      total = total + items[i].prix;
    }
  }
  return total;
}

function verifierAge(age) {
  if (age > 18) {
    return "majeur";
  } else if (age > 18) {            // condition identique, jamais atteinte
    return "impossible";
  }
  return "mineur";
}

function executer(code) {
  return eval(code);                // eval = faille de securite
}

try {
  console.log(calculTotal([{ prix: 10 }, { prix: null }]));
} catch (e) {}                      // erreur avalee silencieusement

console.log(verifierAge(20), executer("2+2"));
