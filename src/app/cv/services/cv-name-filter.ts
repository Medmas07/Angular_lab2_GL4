// Le CV affiche « firstname name » : LoopBack doit chercher dans les deux champs.
// Cette fonction pure est partagée par les versions RxJS et Signals pour garder
// exactement le même filtre serveur, y compris l'opérateur like demandé au TP.
export function cvNameFilter(query: string): string {
  const like = `%${query}%`;
  return JSON.stringify({
    where: {
      or: [
        { name: { like } },
        { firstname: { like } },
      ],
    },
  });
}
