# My Shop • pilote centralisé TECH-PLACE

## Mise à jour du registre multi-entreprises existant

1. Testez d’abord sur un environnement isolé. Sauvegardez les classeurs, le script et ses propriétés en privé. Terminez les saisies, puis fermez les onglets clients.
2. Gardez le même classeur central et le même projet Apps Script. Remplacez Code.gs, Plateforme.gs, Index.html et Console.html. Conservez les propriétés et le déclencheur veille_. Aucun import ni installation supplémentaire.
3. Dans Déployer → Gérer les déploiements, modifiez le déploiement actif et sélectionnez une nouvelle version. Vérifiez l’URL /exec dans config.js. Republiez ensemble les fichiers publics indiqués à l’étape 7 ci-dessous. Rechargez le classeur et le site. Retirez les déploiements obsolètes après vérification.
4. Vérifiez la reprise des comptes, l’enregistrement, les exports et l’historique. Les anciennes dates et clés commerciales sont ignorées. Les suspensions manuelles restent applicables. Relisez les anciennes annonces et effacez celles devenues obsolètes.
5. Dans Pilotage TECH-PLACE → Ventes, enregistrez le prix réellement reçu une seule fois par entreprise. La création publique d’un espace reste ouverte après vérification de l’e-mail. Le registre ne contrôle pas l’accès. Organisez la vente séparément. Ne ressaisissez pas les montants déjà comptabilisés.

Ne publiez jamais cette archive complète sur GitHub.

## Première installation ou passage depuis un classeur individuel

1. Gardez une copie privée de l’ancienne installation, de son script et du classeur. Exportez le JSON depuis Sauvegardes. Notez l’adresse exacte de l’administrateur et le nom de la structure.
2. Depuis un compte Google dédié à TECH-PLACE, avec validation en deux étapes, créez un classeur privé VIDE. Ne le partagez avec aucun client. Réglez le fuseau horaire du classeur et du projet sur Africa/Niamey.
3. Dans Extensions → Apps Script, utilisez V8. Remplacez Code.gs et créez Plateforme.gs. Ajoutez les fichiers HTML Index et Console. Copiez les quatre fichiers correspondants du dossier apps-script. Gardez les majuscules. Supprimez tout ancien code de démonstration du projet neuf.
4. Exécutez installerMyShop_ depuis l’éditeur ou rechargez le classeur puis My Shop → Installer My Shop. Autorisez l’accès à Sheets, aux déclencheurs et à l’envoi de courrier. Vérifiez les onglets Activité, Paiements, Assistance, Dépenses et le déclencheur veille_ toutes les 15 minutes. Le compte qui installe devient l’opérateur. Le contact de support n’est pas un identifiant de connexion privilégié.
5. Depuis le classeur, ouvrez My Shop → Pilotage TECH-PLACE. L’onglet Ventes enregistre les achats uniques en FCFA. Les annonces sont visibles par toutes les entreprises.
6. Déployez le script comme Application Web exécutée par le propriétaire. L’accès « Tout le monde » est nécessaire pour l’inscription publique sans compte Google. Faites cette opération d’abord sur un projet de recette sans données réelles. Copiez le lien HTTPS terminé par /exec. Le portail ne nécessite pas de partager les classeurs. Lors des mises à jour suivantes, publiez une nouvelle version du même déploiement.
7. Renseignez window.TP_API dans config.js avec cette URL. Publiez uniquement index.html, config.js, sw.js, manifest.webmanifest, .nojekyll et icons/ à la racine du site GitHub Pages. Utilisez une origine dédiée. Gardez le répertoire apps-script et le reste de l’archive privés. Ne modifiez pas les scripts intégrés du HTML sans recalculer les empreintes CSP. Changez le numéro du cache dans sw.js à chaque publication.
8. Testez les deux parcours depuis le même lien sur deux appareils. Pour une nouvelle entreprise, fournissez un numéro international unique et vérifiez le code envoyé par e-mail. Conservez immédiatement l’identifiant affiché sur l’accueil. Un espace de données se crée dans le Drive du déployeur. Les onglets métier sont créés au premier enregistrement. L’assistance utilise tech.place.niger@gmail.com. Les courriels automatiques partent du compte du déploiement.

## Reprise du classeur individuel

- Sur la nouvelle instance, inscrivez la structure avec le même nom et la même adresse de direction que sur la copie. N’ajoutez encore aucun collaborateur. Conservez l’identifiant attribué et vérifiez que vous pouvez vous reconnecter.
- Testez la copie via Contrôles → Vérifier un fichier. Corrigez les écarts à la source. Verrouillez la session. Dans Connexion, indiquez le nom et l’identifiant puis dépliez « Restaurer une sauvegarde ». Sélectionnez le JSON de 16 Mo maximum. Renseignez le mot de passe administrateur actuel et le nouveau. Le mot de passe de copie sert uniquement pour une ancienne copie chiffrée.
- Renseignez les mobiles absents des anciens collaborateurs, avec indicatif. Vérifiez le bilan. Une confirmation remplace les données de l’espace sélectionné. Après restauration, réinitialisez les accès dans Utilisateurs. Les mots de passe de l’ancienne installation et les activations biométriques ne sont pas importés.
- Comparez nombre de factures, clients, soldes, totaux, articles et échéances avec l’ancienne installation. Si les résultats divergent, gardez l’ancienne installation en service et interrompez la bascule. Évitez les saisies simultanées sur les deux versions. Archivez les anciens déploiements uniquement après recette. Conservez des copies privées datées et testez leur restauration.

## Recette avant lancement

- Vérifier deux adresses réelles, les doublons, la reprise d’onglet, les droits de chaque profil et la clé facultative sur les appareils cibles.
- Contrôler le refus d’une référence en double et d’un second achat par entreprise. Tester la suspension manuelle et la réactivation. Vérifier les PDF, exports et impressions.
- Vérifier l’e-mail de récupération, les paliers de connexion, les aides et les déclencheurs. Surveiller les exécutions Apps Script et les quotas du compte. Le portail initial ne charge pas les données métier avant authentification. Après connexion, le cache est séparé par entreprise, les versions sont contrôlées toutes les 40 secondes sur les onglets actifs et les modules inchangés ne sont pas rechargés.
- Les paiements sont manuels. Vérifiez chaque transaction indépendamment. Ne validez jamais sur simple déclaration. Les opérations sensibles nécessitent des sauvegardes. En cas de réponse interrompue, contrôlez l’historique avant toute nouvelle tentative.

## Limites à prendre en compte

Le tableau de pilotage ne propose aucune consultation des données métier. Le propriétaire technique du Drive et les personnes capables de modifier le script peuvent toutefois lire les classeurs. Il n’y a pas de chiffrement de bout en bout. Séparez les fonctions commerciales et techniques avant un déploiement élargi. Une exigence de confidentialité absolue vis-à-vis de l’hébergeur demanderait une architecture différente.

La vérification du téléphone porte sur le format et l’unicité. Aucun SMS n’est envoyé. Des identités différentes peuvent appartenir à la même personne. Les profils prédéfinis sont associés à des fonctions libres. Il n’existe pas d’éditeur de permissions individuelles. L’accès par clé locale nécessite HTTPS et WebAuthn PRF. Le système peut demander un code ou le visage au lieu de l’empreinte.

Cette version est prévue pour un pilote. Les limites de stockage des propriétés du script, l’envoi de courriers et les écritures sérialisées sont partagés entre les entreprises. La lecture du registre et la surveillance périodique coûtent davantage avec le volume. Les écritures réparties entre feuilles et propriétés ne sont pas transactionnelles. Avant diffusion publique, prévoir tests de charge, contrôle indépendant des permissions, protection contre les inscriptions automatisées, plan de reprise, vérification juridique et procédures de suppression et de restitution des données. Ne supprimez pas les propriétés du projet, y compris MS_KEY, ni les onglets techniques. Le JSON métier ne restaure pas le registre central. Sauvegardez séparément ce registre et les propriétés du script dans un environnement protégé.

Références techniques : https://developers.google.com/apps-script/guides/web et https://developers.google.com/apps-script/guides/services/quotas
