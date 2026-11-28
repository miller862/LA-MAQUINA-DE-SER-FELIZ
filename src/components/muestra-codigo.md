```py title="normalizar.py" {2,4}
import unicodedata
def normalizar(texto: str) -> str:
    sin_tildes = unicodedata.normalize("NFD", texto)
    return "".join(c for c in sin_tildes if not unicodedata.combining(c)).lower().strip()
```
