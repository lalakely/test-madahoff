# Projet test HTML

Site statique sans dépendance ni construction, pour tester l'hébergement MADA.H.

- Essai local : `python3 -m http.server 18473`, puis http://localhost:18473 (le contrôle HTTPS échoue en local, c'est normal).
- Dans l'espace client : nouveau projet, type site statique, source Git, branche `main`.
- Redéploiement : changer `version.json`, envoyer la modification, redéployer ; la page doit afficher la nouvelle version.
