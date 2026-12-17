# Énoncé (à donner aux étudiants).
Le gérant de la boulangerie « Le Fournil » vous confie la création de son site. Vous démarrez par la page d'accueil : uniquement la structure, sans aucun style.

## JOUR 1

Consignes :

✅ Créez le dossier fournil/ et le fichier index.html avec le squelette HTML5 complet (titre : « Le Fournil — Boulangerie artisanale »).

✅ Dans le body, créez un header contenant un h1 (nom de la boulangerie) et un nav avec trois liens factices : Accueil, La carte, Contact (href="#" pour l'instant).

✅ Dans main, créez deux section : « Notre savoir-faire » (h2 + un paragraphe de 2 phrases) et « Nos produits phares » (h2 + trois article, chacun avec un h3 et une phrase).

✅ Créez un footer avec l'adresse fictive et les horaires.

✅ Ajoutez des commentaires HTML pour repérer chaque zone.

✅ Ouvrez la page avec Live Server, puis inspectez-la (F12) : repérez le body et dépliez l'arbre.

✅ Validez le code sur validator.w3.org (onglet « Validate by direct input »)
=> (voir docs/validator.md)

✅ Énoncé. Complétez le site du Fournil : la navigation devient fonctionnelle et vous créez la page « La carte » avec produits, photos et tarifs.

## JOUR 2

Consignes :

✅ Dans img/, placez 3 images libres de droits (Unsplash, Pexels), redimensionnées à ~800 px de large.

✅ Créez carte.html en dupliquant le squelette et le header/footer de index.html.

✅ Dans les deux pages, transformez la navigation en ul de li contenant des liens vers index.html, carte.html, contact.html.

✅ Sur index.html, ajoutez une image avec figure/figcaption dans « Notre savoir-faire », et un lien externe vers un site de votre choix s'ouvrant dans un nouvel onglet.

✅ Sur carte.html : un h2 « Nos pains », une liste des 3 pains avec leur photo (alt soigné) ; un h2 « Tarifs » avec un tableau (colonnes : Produit, Format, Prix) de 4 lignes minimum et un caption.

✅ Ajoutez un lien d'ancre en haut de page « Voir les tarifs » pointant vers l'id du titre « Tarifs ».

✅ Vérifiez que tous les liens fonctionnent et que les images s'affichent.

## JOUR 3

Énoncé. Ajoutez à la page d'accueil du Fournil une galerie photo et un bloc « Infos pratiques », puis un header collant.

Consignes :

✅ Dans index.html, créez une section « Notre boutique » contenant 6 figure (images de pains/viennoiseries) dans un div class="galerie".

✅ Galerie en Grid : repeat(auto-fit, minmax(220px, 1fr)), gap: 1rem ; images en width: 100%, height: 200px, object-fit: cover.

✅ Faites en sorte que la première photo occupe 2 colonnes (span 2) sur grand écran.

✅ Mettez en page la section « Infos pratiques » (adresse, horaires, téléphone) : 2 colonnes égales avec Grid.

❌ Sur chaque figure, ajoutez un badge « Nouveau » en position: absolute (parent en relative) sur 2 d'entre elles.

❌ Rendez le header collant (position: sticky; top: 0; z-index: 10).

❌ Réduisez la fenêtre : la galerie s'adapte-t-elle sans aucune media query ?

## JOUR 4

1. Calculez le montant HT, le montant de TVA et le montant TTC dans trois variables distinctes.
2. Déclarez avec let un booléen clientFidele à true. Si le client est fidèle, une remise de 10 % s'applique sur le HT (utilisez l'opérateur ternaire : condition ? valeurA : valeurB).
3. Affichez avec un template literal : Devis pour Boulangerie Fournil: 2430.00 € HT, 2916.00 € TTC.
4. Affichez avec typeof le type de chaque variable.
5. Testez ce que donne "450" + 6 et "450" \* 6, et expliquez le résultat dans un commentaire.

# JOUR 5

1. Déclarez avec const : le nom du client ("Boulangerie Martin"), le prix journalier HT (450), le nombre de jours (6) et le taux de TVA (0.2).
2. Calculez le montant HT, le montant de TVA et le montant TTC dans trois variables distinctes.
3. Déclarez avec let un booléen clientFidele à true. Si le client est fidèle, une remise de 10 % s'applique sur le HT (utilisez l'opérateur ternaire : condition ? valeurA : valeurB).
4. Affichez avec un template literal : Devis pour Boulangerie Fournil: 2430.00 € HT, 2916.00 € TTC.
5. Affichez avec typeof le type de chaque variable.
6. Testez ce que donne "450" + 6 et "450" \* 6, et expliquez le résultat dans un commentaire.
