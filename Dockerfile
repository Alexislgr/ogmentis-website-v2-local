# Étape 1: Choisir une image de base
# On utilise une image officielle Nginx légère basée sur Alpine Linux
FROM nginx:stable-alpine

# Étape 2: Définir le répertoire de travail dans le conteneur
# C'est le répertoire par défaut où Nginx sert les fichiers statiques
WORKDIR /usr/share/nginx/html

# Étape 3: Copier les fichiers de votre site web
# Copie tout le contenu du répertoire local (où se trouve le Dockerfile)
# vers le répertoire de travail dans le conteneur (/usr/share/nginx/html)
# ASSUREZ-VOUS que votre fichier 404.html est bien présent à la racine de vos fichiers copiés.
COPY . .

# Étape 4: Copier la configuration Nginx personnalisée
# Copie votre fichier de configuration local (nginx.conf ou autre nom)
# vers le répertoire de configuration d'Nginx dans le conteneur.
# Le nommer default.conf remplace la configuration par défaut.
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Si votre fichier local s'appelle autrement, ajustez la ligne :
# COPY mon-fichier-config.conf /etc/nginx/conf.d/default.conf

# Étape 5: Exposer le port
# Indique que le conteneur écoutera sur le port 80 (port HTTP par défaut de Nginx)
EXPOSE 80

# Étape 6: Commande par défaut (inchangée, fournie par l'image de base)
# L'image nginx de base a déjà une commande pour démarrer Nginx en avant-plan.
# CMD ["nginx", "-g", "daemon off;"]