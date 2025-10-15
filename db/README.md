Pour lancer le container tapez la commande suivante :

```
docker compose up --build
```

Pour reset les données de la db tapez :

```
Remove-Item -Recurse -Force .\db-data
```

Pour lancer le container (apres avoir lancé la première commande) tapez :

```
docker compose up
```

Pour fermer le container tapez :

```
docker compose down
```

Pour utiliser docker dans le terminal tapez : docker exec -it moodly_db psql -U postgres -d moodly_db