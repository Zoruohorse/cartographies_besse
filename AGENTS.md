# Maintenance de la cartographie Bessé-sur-Braye

## Référentiel et publication
- Conserver les fonctionnalités, les deux vues et les cinq onglets. Un seul référentiel JSON et des identifiants stables ; ne pas recopier des assertions dans plusieurs fichiers sans référence commune.
- Lire intégralement chaque ligne exploitable du nouveau corpus, distinguer événement, article, reprise et collecte ; ne pas prendre les dates de collecte pour des dates de publication. Produire un journal de décisions par ligne, incluant les doublons, omissions et points à vérifier.
- Vérifier les décisions structurantes sur les actes accessibles ou les déclarations de l'autorité compétente. Distinguer annonce, demande, contrat, autorisation, construction, disponibilité et exploitation effective. Si un acte est inaccessible, signaler ce qui est connu et les limites.
- Ne pas inventer d'acteurs, citations, prises de position, dates, coalitions, causalités, relations ou URL. Un lien de couverture, partenariat technique, rôle institutionnel ou appartenance doit être documenté et n'implique pas adhésion politique. Éviter la transposition des oppositions d'autres dossiers.
- Toute position documentée renvoie à des preuves et URLs. Conserver les divergences attribuées. Une donnée absente ne prouve pas une absence de position. Qualifier les certitudes uniquement par l'évidence disponible.
- Ne pas confondre MW de capacité, puissance IT, puissance appelée, MVA, GWh, calendriers, ou dépenses annoncées et réalisées. Distinguer puissance informatique, puissance de raccordement et puissance thermique des groupes de secours ; séparer prélèvements, rejets et consommation nette.
- La date de première apparition est une date de source qualifiée ; si inconnue, exclure de l'histogramme sans supprimer la fiche. Distinguer direct, contexte, médias exclus.
- Dépôt public : ne jamais publier le fichier Excel brut, le texte intégral des articles, informations personnelles non nécessaires, données internes ou sensibles. Publier métadonnées, liens publics et synthèses factuelles originales uniquement.

## Tests et Git
- Avant toute mise à jour lire README, derniers audits et données existantes ; conserver l'historique documentaire et des dates.
- Exécuter `npm run validate`, contrôler l'affichage des deux vues ; ne pas prétendre avoir testé un navigateur si seuls les tests simulés ont été exécutés.
- Créer une branche et une PR pour chaque évolution, ne pas forcer ni écraser un changement concurrent. Vérifier la branche principale avant écriture ; fusionner après validation et absence de conflit. Documenter les sources, le bilan et limites. Pas de secrets dans le dépôt.
