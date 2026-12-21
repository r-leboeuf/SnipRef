// Jeu de cas de SnipRef. Pages et références de synthèse : aucun site réel n'est interrogé.
// sel : texte sélectionné ; html : page sans sélection ; page : contexte de la sélection.
// attendu : chaîne copiée, tableau (panneau de choix) ou null (rien de copié).
const item = (a, t, x = '') => `<div class="item"><h3>${t}</h3><span class="author">${a}</span>${x}</div>`;
const metas = o => Object.entries(o).map(([k, v]) => `<meta name="${k}" content="${v}">`).join('');
const n = '\u00A0';
const q = t => `«${n}${t}${n}»`;
const revue = metas({ citation_title: 'Un tout autre article', citation_author: 'Marie Durand', citation_journal_title: 'Revue québécoise', citation_volume: '31', citation_issue: '2', citation_publication_date: '2018' });

module.exports = [
  // --- Sélection : usage français, année en fin de référence
  { nom: 'livre du README', sel: 'Romain Le Boeuf, Le traité de Paix, Pedone, 2018, 624 p.', attendu: 'Romain Le Boeuf, Le traité de Paix, Pedone, 2018, 624 p.' },
  { nom: 'revue du README', sel: 'Romain Le Boeuf, "La paix", Revue québécoise, vol. 1, n° 2, pp. 12-15', attendu: `Romain Le Boeuf, ${q('La paix')}, Revue québécoise, vol. 1, n° 2, pp. 12-15` },
  { nom: 'presse du README', sel: 'Romain Le Boeuf, "La paix", Le Monde, 26 avril 2019', attendu: `Romain Le Boeuf, ${q('La paix')}, Le Monde, 26 avril 2019` },
  { nom: 'article, guillemets français', sel: 'P. Weil, « Vers une normativité relative ? », RGDIP, 1982, pp. 5-47.', attendu: `P. Weil, ${q('Vers une normativité relative ?')}, RGDIP, 1982, pp. 5-47` },
  { nom: 'tome, numéro et note', sel: '12. P. Weil, « Vers une normativité relative ? », RGDIP, t. 86, n° 1, 1982, pp. 5-47, spéc. p. 12.', attendu: `P. Weil, ${q('Vers une normativité relative ?')}, RGDIP, vol. 86, n° 1, 1982, pp. 5-47` },
  { nom: 'nom en capitales (P.)', sel: 'WEIL (P.), « Vers une normativité relative ? », RGDIP, 1982/1, p. 5', attendu: `P. WEIL, ${q('Vers une normativité relative ?')}, RGDIP, n° 1, 1982, p. 5` },
  { nom: 'année dans le titre', sel: 'Jean Dupont, « La crise de 1929 et le droit », Revue historique, 1982, pp. 5-47', attendu: `Jean Dupont, ${q('La crise de 1929 et le droit')}, Revue historique, 1982, pp. 5-47` },
  { nom: 'livre, ville et éditeur', sel: 'Jean Combacau, Serge Sur, Droit international public, Paris, LGDJ, 2019, 13e éd., 900 p.', attendu: 'Jean Combacau, Serge Sur, Droit international public, Paris, LGDJ, 13e éd., 2019, 900 p.' },
  { nom: 'titre avec virgule', sel: 'Marie Durand, Le droit, la guerre et la paix, Paris, Pedone, 1995', attendu: 'Marie Durand, Le droit, la guerre et la paix, Paris, Pedone, 1995' },
  { nom: 'nom inversé', sel: 'Le Boeuf, Romain, Le traité de paix en droit international, Paris, Pedone, 2018', attendu: 'Romain Le Boeuf, Le traité de paix en droit international, Paris, Pedone, 2018' },
  { nom: 'page précise dans un livre', sel: 'Marie Durand, La responsabilité des États, Bruxelles, Bruylant, 1995, p. 12', attendu: 'Marie Durand, La responsabilité des États, Bruxelles, Bruylant, 1995, p. 12' },
  { nom: 'mélanges', sel: 'Paul Martin, « Le consentement », in Mélanges Michel Virally, Paris, Pedone, 1991, pp. 101-120', attendu: `Paul Martin, ${q('Le consentement')}, in Mélanges Michel Virally, Paris, Pedone, 1991, pp. 101-120` },
  { nom: 'ouvrage ancien', sel: 'Bluntschli, J.-C. (1874). Le droit international codifié. Guillaumin, Paris.', attendu: `J.-C. Bluntschli, ${q('Le droit international codifié')}, Guillaumin, Paris, 1874` },
  { nom: 'ouvrage ancien, usage français', sel: 'Henry Bonfils, Manuel de droit international public, Paris, Rousseau, 1894', attendu: 'Henry Bonfils, Manuel de droit international public, Paris, Rousseau, 1894' },
  { nom: 'jurisprudence : texte rendu tel quel', sel: 'CIJ, Activités militaires au Nicaragua, arrêt du 27 juin 1986, Rec. 1986, p. 14', attendu: 'CIJ, Activités militaires au Nicaragua, arrêt du 27 juin 1986, Rec. 1986, p. 14' },
  // --- Sélection : usages anglophones
  { nom: 'APA', sel: 'Weil, P. (1983). Towards relative normativity. American Journal of International Law, 77(3), 413-442.', attendu: `P. Weil, ${q('Towards relative normativity')}, American Journal of International Law, vol. 77, n° 3, 1983, pp. 413-442` },
  { nom: 'APA, titre interrogatif', sel: 'Weil, P. (1983). Towards relative normativity in international law? American Journal of International Law, 77(3), 413-442.', attendu: `P. Weil, ${q('Towards relative normativity in international law?')}, American Journal of International Law, vol. 77, n° 3, 1983, pp. 413-442` },
  { nom: 'APA, deux auteurs', sel: 'Weil, P., & Combacau, J. (1983). Towards relative normativity. European Journal, 7(2), 41-44.', attendu: `P. Weil, J. Combacau, ${q('Towards relative normativity')}, European Journal, vol. 7, n° 2, 1983, pp. 41-44` },
  { nom: 'APA, dates dans le titre', sel: 'Dupont, J. (1990). La guerre de 1914-1918 et le droit. Revue historique, 12(3), 45-67.', attendu: `J. Dupont, ${q('La guerre de 1914-1918 et le droit')}, Revue historique, vol. 12, n° 3, 1990, pp. 45-67` },
  { nom: 'APA, auteur institutionnel', sel: 'Institut de droit international (2019). Résolution sur les pandémies. Annuaire, 80(1), 12-20.', attendu: `Institut de droit international, ${q('Résolution sur les pandémies')}, Annuaire, vol. 80, n° 1, 2019, pp. 12-20` },
  { nom: 'Chicago', sel: 'Koskenniemi, Martti. The Gentle Civilizer of Nations. Cambridge: Cambridge University Press, 2001.', attendu: 'Martti Koskenniemi, The Gentle Civilizer of Nations, Cambridge, Cambridge University Press, 2001' },
  { nom: 'OSCOLA', sel: 'Prosper Weil, "Towards Relative Normativity" (1983) 77 AJIL 413', attendu: `Prosper Weil, ${q('Towards Relative Normativity')}, AJIL, vol. 77, 1983, p. 413` },
  { nom: 'Chicago, article', sel: 'Weil, Prosper. "Towards Relative Normativity in International Law?" American Journal of International Law 77, no. 3 (1983): 413–42.', attendu: `Prosper Weil, ${q('Towards Relative Normativity in International Law?')}, American Journal of International Law, vol. 77, n° 3, 1983, pp. 413-42` },
  { nom: 'guillemets imbriqués', sel: 'Serge Sur, « Le « juridique » et le politique », AFDI, 2005, pp. 1-12', attendu: 'Serge Sur, “Le « juridique » et le politique”, AFDI, 2005, pp. 1-12' },
  { nom: 'deux auteurs et édition', sel: 'Pierre-Marie Dupuy et Yann Kerbrat, Droit international public, 15e éd., Paris, Dalloz, 2020, 1000 p.', attendu: 'Pierre-Marie Dupuy, Yann Kerbrat, Droit international public, 15e éd., Paris, Dalloz, 2020, 1000 p.' },
  { nom: 'phrase ordinaire : texte rendu tel quel', sel: 'Le 3 mai 2018, la Cour a jugé que la demande était irrecevable, ce que la doctrine a critiqué.', attendu: 'Le 3 mai 2018, la Cour a jugé que la demande était irrecevable, ce que la doctrine a critiqué.' },
  { nom: 'deux références', selLignes: ['P. Weil, « Vers une normativité relative ? », RGDIP, 1982, pp. 5-47.', 'Marie Durand, La responsabilité des États, Bruxelles, Bruylant, 1995, 320 p.'],
    attendu: [`P. Weil, ${q('Vers une normativité relative ?')}, RGDIP, 1982, pp. 5-47`, 'Marie Durand, La responsabilité des États, Bruxelles, Bruylant, 1995, 320 p.'] },
  // --- Contexte de page : compléter, mais seulement l'article de la revue affichée
  { nom: 'note citant une autre revue', page: revue, sel: 'P. Weil, « Vers une normativité relative ? », RGDIP, 1982, pp. 5-47.', attendu: `P. Weil, ${q('Vers une normativité relative ?')}, RGDIP, 1982, pp. 5-47` },
  { nom: 'note citant un livre', page: revue, sel: 'Marie Durand, La responsabilité des États, Bruxelles, Bruylant, 1995', attendu: 'Marie Durand, La responsabilité des États, Bruxelles, Bruylant, 1995' },
  { nom: 'sommaire complété', page: revue, selLignes: ['Le traité de paix en droit international', 'Romain Le Boeuf', 'pp. 12-15'], attendu: `Romain Le Boeuf, ${q('Le traité de paix en droit international')}, Revue québécoise, vol. 31, n° 2, 2018, pp. 12-15` },
  // --- Pages sans sélection
  { nom: 'presse', html: '<meta property="og:title" content="La paix"><meta property="og:site_name" content="Le Monde"><meta property="article:published_time" content="2019-04-26T10:00"><div class="author"><a>Romain Le Boeuf</a></div>', attendu: `Romain Le Boeuf, ${q('La paix')}, Le Monde, 26 avril 2019` },
  { nom: 'métadonnées de revue', html: revue, attendu: `Marie Durand, ${q('Un tout autre article')}, Revue québécoise, vol. 31, n° 2, 2018` },
  { nom: 'JSON-LD, nom du journal', html: '<script type="application/ld+json">{"@type":"NewsArticle","headline":"La paix par le droit","author":{"name":"Jean Combacau"},"datePublished":"2019-04-26","publisher":{"name":"Le Figaro"}}</script>', attendu: `Jean Combacau, ${q('La paix par le droit')}, Le Figaro, 26 avril 2019` },
  { nom: 'auteur à initiales répété dans le titre', html: metas({ citation_title: 'J.-P. Queneudec : Les incertitudes de la nouvelle convention', citation_author: 'J.-P. Queneudec', citation_journal_title: 'RGDIP' }), attendu: `J.-P. Queneudec, ${q('Les incertitudes de la nouvelle convention')}, RGDIP` },
  { nom: 'article ancien', html: metas({ citation_title: 'De la guerre et de la neutralité', citation_author: 'Gustave Rolin-Jaequemyns', citation_journal_title: 'RDILC', citation_publication_date: '1870' }), attendu: `Gustave Rolin-Jaequemyns, ${q('De la guerre et de la neutralité')}, RDILC, 1870` },
  { nom: 'notice de catalogue', html: '<table><tr><th>Auteur</th><td>Le Boeuf, Romain</td></tr><tr><th>Titre</th><td>Le traité de paix en droit international</td></tr><tr><th>Éditeur</th><td>Paris : Pedone, 2018</td></tr></table>', attendu: 'Romain Le Boeuf, Le traité de paix en droit international, Pedone, 2018' },
  { nom: 'liste : éditeur et année propres à chaque ouvrage', html: item('Romain Dupont', 'Le traité de paix en droit international, Paris, Pedone, 2018') + item('Marie Durand', 'La responsabilité internationale des États, Bruxelles, Bruylant, 1995') + item('Paul Martin', 'Les sources du droit international public et privé'),
    attendu: [`Romain Dupont, ${q('Le traité de paix en droit international')}, Paris, Pedone, 2018`, `Marie Durand, ${q('La responsabilité internationale des États')}, Bruxelles, Bruylant, 1995`, `Paul Martin, ${q('Les sources du droit international public et privé')}, ex.test`] },
  { nom: 'liste : dates propres à chaque article', html: item('Romain Dupont', 'Le traité de paix en droit international', '<span class="date">2018</span>') + item('Marie Durand', 'La responsabilité internationale des États', '<span class="date">1995</span>'),
    attendu: [`Romain Dupont, ${q('Le traité de paix en droit international')}, ex.test, 2018`, `Marie Durand, ${q('La responsabilité internationale des États')}, ex.test, 1995`] },
  { nom: 'sommaire : volume et année communs', html: '<h2>Volume 31, numéro 2, 2018</h2>' + item('Romain Dupont', 'Le traité de paix en droit international') + item('Marie Durand', 'La responsabilité internationale des États'),
    attendu: [`Romain Dupont, ${q('Le traité de paix en droit international')}, ex.test, vol. 31, n° 2, 2018`, `Marie Durand, ${q('La responsabilité internationale des États')}, ex.test, vol. 31, n° 2, 2018`] },
  { nom: 'page sans auteur', html: '<h1>Une page quelconque sans auteur</h1>', attendu: null },
];
