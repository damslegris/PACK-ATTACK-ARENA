// No network or build dependency; images and films are relative to this page.
const stations=[
 ['01-grid','01 • Grille','Le cadre témoin est protégé : même canette, même arche, même ouverture de départ. Les ajouts se lisent à travers et autour de la porte.'],
 ['02-press','02 • Presse hydraulique','Les bogies amortisseurs coupent la chicane ; le coureur est sur le plateau de presse entre les montants, sous la traverse.'],
 ['03-transfer','03 • Transfert','Tables latérales de rouleaux, insert EPDM et alimentation transversale : le sens des matières n’est pas toujours celui de la course.'],
 ['04-hoist','04 • Levage','Des suspentes relient les poutres aux arcs. Le vide sous la galerie est réel ; le palan circule au-dessus des tables mobiles.'],
 ['05-robot','05 • Automates','Les manipulateurs de piste suivent le volume de contact. Les cellules plus hautes opèrent sur leurs propres bancs, derrière les garde-corps.'],
 ['05-optics','05 • Lecture optique','Cherchez les trois ouvertures : bac jaune, optique et réemploi. Les colonnes et les coffrets de service restent hors des ouvertures.'],
 ['06-die','06 • Matrice','À hauteur du pilote, la face inférieure de la matrice et la butée donnent l’échelle ; ce ne sont pas des portiques de signalétique.'],
 ['06-buffer','06 • Dérivation','La reprise à rouleaux, à gauche, descend sous le lit à bandes d’inspection. Les deux surfaces rejoignent le convoyeur transversal suivant.'],
 ['07-elevator','07 • Élévateurs','Le tablier à chaînes traverse la batterie de silos. Les branches, le palier et les points de réception restent jouables.'],
 ['08-cascade','08 • Plongée','Bords relevés de la goulotte au premier plan, cyclone et toiture à mi-distance, cour des matières et crêtes dans le lointain.'],
 ['09-quay','09 • Expédition','Courir sur les rouleaux longe les quais actifs : baies de réception, chariots chargés et palettes à hauteur de piste.'],
 ['09-arrival','09 • Arrivée','Le damier signale la ligne de chronométrage, non la totalité du quai. Derrière la porte, la tribune clôt le site.']
];
const details=[['01-manipulateur','Manipulateur et vérin articulé'],['02-colis','Caisse scellée et bande kraft'],['09-bac','Bac ouvert et mandrins'],['03-amortisseur','Sabot amortisseur H2'],['04-sous-pont','Sous-face de la galerie'],['05-double-lit','Lit principal et dérivation'],['06-quai','Mât de levage et charge'],['07-campus','Hangars et bassins de reprise'],['08-panorama','Cour au pied de la descente']];
const $=id=>document.getElementById(id),select=$('station'),range=$('split');
for(const [i,[key,label]] of stations.entries()){const option=new Option(label,key,false,i===1);select.add(option)}
function station(){const i=select.selectedIndex,[key,label,notice]=stations[i],before=`before/${key}.jpg`,run=`after/${key}.jpg`,after=i<8?run:`matched/${key}.jpg`;
 $('heading').textContent=label;$('note').textContent=notice;$('method').textContent=i<8?'Course continue • même graine, même pilote, même instant.':'Comparaison contrôlée • reprise 2 s en amont avec les 12 entrées de conduite enregistrées. La course continue est consultable séparément.';
 for(const [id,src,alt] of [['old',before,'Témoin — '],['new',after,'Production 02 — ']]){const img=$(id);img.src=src;img.alt=alt+label;}
 $('full-old').href=before;$('full-new').href=after;$('full-run').href=run;$('full-run').hidden=i<8;
}
function split(){const value=range.value+'%';$('scene').style.setProperty('--split',value);$('percent').value=value;}
select.addEventListener('change',station);range.addEventListener('input',split);station();split();
for(const [i,[key,label]] of details.entries()){const figure=document.createElement('figure'),link=document.createElement('a'),img=new Image(),caption=document.createElement('figcaption'),num=document.createElement('span');img.src=link.href=`details/${key}.jpg`;img.loading='lazy';img.alt=label;link.append(img);num.textContent='D'+String(i+1).padStart(2,'0');caption.append(num,label);figure.append(link,caption);$('gallery').append(figure);}
