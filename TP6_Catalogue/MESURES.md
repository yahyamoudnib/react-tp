# Mesures TP6

## Filtrage
- Sans useMemo : le filtrage se relance à chaque clic sur "Mode compact".
- Avec useMemo : le filtrage ne se relance plus (compact n'est pas dans les dépendances).

## ProductRow
- Sans React.memo/useCallback : toutes les lignes se re-rendent à chaque clic sur ★.
- Avec React.memo + useCallback : une seule ligne se re-rend.