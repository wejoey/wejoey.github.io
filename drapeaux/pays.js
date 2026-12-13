"use strict";

// Pays et territoires du jeu.
// code (nom du fichier dans flags/) → [nom en français, continent, niveau]
// Niveau 1 : pays très connus · 2 : tous les autres pays · 3 : territoires et régions.
// Continents : AF Afrique, AM Amériques, AS Asie, EU Europe, OC Océanie.
// Les territoires qui utilisent le même drapeau que leur pays (Réunion, Svalbard…)
// sont volontairement absents.
const PAYS = {
  // --- Afrique ---
  dz: ["Algérie", "AF", 1], ao: ["Angola", "AF", 2], bj: ["Bénin", "AF", 2],
  bw: ["Botswana", "AF", 2], bf: ["Burkina Faso", "AF", 2], bi: ["Burundi", "AF", 2],
  cv: ["Cap-Vert", "AF", 2], cm: ["Cameroun", "AF", 1], cf: ["Centrafrique", "AF", 2],
  km: ["Comores", "AF", 2], cg: ["Congo", "AF", 2], cd: ["Congo (RDC)", "AF", 1],
  ci: ["Côte d'Ivoire", "AF", 1], dj: ["Djibouti", "AF", 2], eg: ["Égypte", "AF", 1],
  er: ["Érythrée", "AF", 2], sz: ["Eswatini", "AF", 2], et: ["Éthiopie", "AF", 2],
  ga: ["Gabon", "AF", 2], gm: ["Gambie", "AF", 2], gh: ["Ghana", "AF", 1],
  gn: ["Guinée", "AF", 2], gw: ["Guinée-Bissau", "AF", 2], gq: ["Guinée équatoriale", "AF", 2],
  ke: ["Kenya", "AF", 1], ls: ["Lesotho", "AF", 2], lr: ["Liberia", "AF", 2],
  ly: ["Libye", "AF", 2], mg: ["Madagascar", "AF", 1], mw: ["Malawi", "AF", 2],
  ml: ["Mali", "AF", 2], ma: ["Maroc", "AF", 1], mu: ["Maurice", "AF", 2],
  mr: ["Mauritanie", "AF", 2], mz: ["Mozambique", "AF", 2], na: ["Namibie", "AF", 2],
  ne: ["Niger", "AF", 2], ng: ["Nigeria", "AF", 1], ug: ["Ouganda", "AF", 2],
  rw: ["Rwanda", "AF", 2], st: ["Sao Tomé-et-Principe", "AF", 2], sn: ["Sénégal", "AF", 1],
  sc: ["Seychelles", "AF", 2], sl: ["Sierra Leone", "AF", 2], so: ["Somalie", "AF", 2],
  sd: ["Soudan", "AF", 2], ss: ["Soudan du Sud", "AF", 2], za: ["Afrique du Sud", "AF", 1],
  tz: ["Tanzanie", "AF", 2], td: ["Tchad", "AF", 2], tg: ["Togo", "AF", 2],
  tn: ["Tunisie", "AF", 1], zm: ["Zambie", "AF", 2], zw: ["Zimbabwe", "AF", 2],

  // --- Amériques ---
  ag: ["Antigua-et-Barbuda", "AM", 2], ar: ["Argentine", "AM", 1], bs: ["Bahamas", "AM", 2],
  bb: ["Barbade", "AM", 2], bz: ["Belize", "AM", 2], bo: ["Bolivie", "AM", 2],
  br: ["Brésil", "AM", 1], ca: ["Canada", "AM", 1], cl: ["Chili", "AM", 1],
  co: ["Colombie", "AM", 1], cr: ["Costa Rica", "AM", 2], cu: ["Cuba", "AM", 1],
  dm: ["Dominique", "AM", 2], do: ["République dominicaine", "AM", 2], ec: ["Équateur", "AM", 2],
  us: ["États-Unis", "AM", 1], gd: ["Grenade", "AM", 2], gt: ["Guatemala", "AM", 2],
  gy: ["Guyana", "AM", 2], ht: ["Haïti", "AM", 1], hn: ["Honduras", "AM", 2],
  jm: ["Jamaïque", "AM", 1], mx: ["Mexique", "AM", 1], ni: ["Nicaragua", "AM", 2],
  pa: ["Panama", "AM", 2], py: ["Paraguay", "AM", 2], pe: ["Pérou", "AM", 1],
  kn: ["Saint-Christophe-et-Niévès", "AM", 2], lc: ["Sainte-Lucie", "AM", 2],
  vc: ["Saint-Vincent-et-les-Grenadines", "AM", 2], sv: ["Salvador", "AM", 2],
  sr: ["Suriname", "AM", 2], tt: ["Trinité-et-Tobago", "AM", 2], uy: ["Uruguay", "AM", 1],
  ve: ["Venezuela", "AM", 1],

  // --- Asie ---
  af: ["Afghanistan", "AS", 2], sa: ["Arabie saoudite", "AS", 1], am: ["Arménie", "AS", 2],
  az: ["Azerbaïdjan", "AS", 2], bh: ["Bahreïn", "AS", 2], bd: ["Bangladesh", "AS", 2],
  bt: ["Bhoutan", "AS", 1], mm: ["Birmanie", "AS", 2], bn: ["Brunei", "AS", 2],
  kh: ["Cambodge", "AS", 2], cn: ["Chine", "AS", 1], kp: ["Corée du Nord", "AS", 2],
  kr: ["Corée du Sud", "AS", 1], ae: ["Émirats arabes unis", "AS", 2], ge: ["Géorgie", "AS", 2],
  in: ["Inde", "AS", 1], id: ["Indonésie", "AS", 1], iq: ["Irak", "AS", 2],
  ir: ["Iran", "AS", 1], il: ["Israël", "AS", 1], jp: ["Japon", "AS", 1],
  jo: ["Jordanie", "AS", 2], kz: ["Kazakhstan", "AS", 1], kg: ["Kirghizistan", "AS", 2],
  kw: ["Koweït", "AS", 2], la: ["Laos", "AS", 2], lb: ["Liban", "AS", 1],
  my: ["Malaisie", "AS", 2], mv: ["Maldives", "AS", 2], mn: ["Mongolie", "AS", 2],
  np: ["Népal", "AS", 1], om: ["Oman", "AS", 2], uz: ["Ouzbékistan", "AS", 2],
  pk: ["Pakistan", "AS", 1], ps: ["Palestine", "AS", 2], ph: ["Philippines", "AS", 1],
  qa: ["Qatar", "AS", 2], sg: ["Singapour", "AS", 2], lk: ["Sri Lanka", "AS", 2],
  sy: ["Syrie", "AS", 2], tj: ["Tadjikistan", "AS", 2], tw: ["Taïwan", "AS", 2],
  th: ["Thaïlande", "AS", 1], tl: ["Timor oriental", "AS", 2], tm: ["Turkménistan", "AS", 2],
  tr: ["Turquie", "AS", 1], vn: ["Vietnam", "AS", 1], ye: ["Yémen", "AS", 2],

  // --- Europe ---
  al: ["Albanie", "EU", 2], de: ["Allemagne", "EU", 1], ad: ["Andorre", "EU", 2],
  at: ["Autriche", "EU", 1], be: ["Belgique", "EU", 1], by: ["Biélorussie", "EU", 2],
  ba: ["Bosnie-Herzégovine", "EU", 2], bg: ["Bulgarie", "EU", 2], cy: ["Chypre", "EU", 2],
  hr: ["Croatie", "EU", 1], dk: ["Danemark", "EU", 1], es: ["Espagne", "EU", 1],
  ee: ["Estonie", "EU", 2], fi: ["Finlande", "EU", 1], fr: ["France", "EU", 1],
  gr: ["Grèce", "EU", 1], hu: ["Hongrie", "EU", 1], ie: ["Irlande", "EU", 1],
  is: ["Islande", "EU", 1], it: ["Italie", "EU", 1], xk: ["Kosovo", "EU", 2],
  lv: ["Lettonie", "EU", 2], li: ["Liechtenstein", "EU", 2], lt: ["Lituanie", "EU", 2],
  lu: ["Luxembourg", "EU", 1], mk: ["Macédoine du Nord", "EU", 2], mt: ["Malte", "EU", 2],
  md: ["Moldavie", "EU", 2], mc: ["Monaco", "EU", 2], me: ["Monténégro", "EU", 2],
  no: ["Norvège", "EU", 1], nl: ["Pays-Bas", "EU", 1], pl: ["Pologne", "EU", 1],
  pt: ["Portugal", "EU", 1], ro: ["Roumanie", "EU", 1], gb: ["Royaume-Uni", "EU", 1],
  ru: ["Russie", "EU", 1], sm: ["Saint-Marin", "EU", 2], rs: ["Serbie", "EU", 2],
  sk: ["Slovaquie", "EU", 2], si: ["Slovénie", "EU", 2], se: ["Suède", "EU", 1],
  ch: ["Suisse", "EU", 1], cz: ["Tchéquie", "EU", 1], ua: ["Ukraine", "EU", 1],
  va: ["Vatican", "EU", 2],

  // --- Océanie ---
  au: ["Australie", "OC", 1], fj: ["Fidji", "OC", 2], ki: ["Kiribati", "OC", 2],
  mh: ["Îles Marshall", "OC", 2], fm: ["Micronésie", "OC", 2], nr: ["Nauru", "OC", 2],
  nz: ["Nouvelle-Zélande", "OC", 1], pw: ["Palaos", "OC", 2], pg: ["Papouasie-Nouvelle-Guinée", "OC", 2],
  sb: ["Îles Salomon", "OC", 2], ws: ["Samoa", "OC", 2], to: ["Tonga", "OC", 2],
  tv: ["Tuvalu", "OC", 2], vu: ["Vanuatu", "OC", 2],

  // --- Territoires et régions (niveau 3) ---
  "gb-eng": ["Angleterre", "EU", 3], "gb-sct": ["Écosse", "EU", 3], "gb-wls": ["Pays de Galles", "EU", 3],
  "es-ct": ["Catalogne", "EU", 3], "es-pv": ["Pays basque", "EU", 3], "es-ga": ["Galice", "EU", 3],
  ax: ["Åland", "EU", 3], fo: ["Îles Féroé", "EU", 3], gi: ["Gibraltar", "EU", 3],
  gg: ["Guernesey", "EU", 3], je: ["Jersey", "EU", 3], im: ["Île de Man", "EU", 3],
  gl: ["Groenland", "AM", 3], pr: ["Porto Rico", "AM", 3], aw: ["Aruba", "AM", 3],
  cw: ["Curaçao", "AM", 3], sx: ["Saint-Martin (partie néerlandaise)", "AM", 3],
  bm: ["Bermudes", "AM", 3], ky: ["Îles Caïmans", "AM", 3], vg: ["Îles Vierges britanniques", "AM", 3],
  vi: ["Îles Vierges des États-Unis", "AM", 3], ai: ["Anguilla", "AM", 3], ms: ["Montserrat", "AM", 3],
  tc: ["Îles Turques-et-Caïques", "AM", 3], fk: ["Îles Malouines", "AM", 3], mq: ["Martinique", "AM", 3],
  hk: ["Hong Kong", "AS", 3], mo: ["Macao", "AS", 3],
  nc: ["Nouvelle-Calédonie", "OC", 3], pf: ["Polynésie française", "OC", 3],
  gu: ["Guam", "OC", 3], as: ["Samoa américaines", "OC", 3], mp: ["Îles Mariannes du Nord", "OC", 3],
  ck: ["Îles Cook", "OC", 3], nu: ["Niue", "OC", 3], tk: ["Tokelau", "OC", 3],
  nf: ["Île Norfolk", "OC", 3], pn: ["Îles Pitcairn", "OC", 3], cx: ["Île Christmas", "OC", 3],
  cc: ["Îles Cocos", "OC", 3]
};

// Drapeaux presque identiques : jamais proposés ensemble comme réponses.
const JUMEAUX = [["td", "ro"], ["mc", "id"]];
