# `etsy-package/` 🛒

Minimal Etsy-release bundle for **Maqueen Lab** — ZIP builder, buyer-facing printables, license, listing copy.

> 📘 **The full guide is in [USERGUIDE.md](USERGUIDE.md)** — file-by-file reference, build workflow, Etsy publish steps, rules of thumb.

> 🌐 **Live demo:** <https://abourdim.github.io/maqueen-lab/>

## Quick build

```bash
node etsy-package/build-package.js
```

Outputs `etsy-package/MaqueenLab-vX.Y.Z.zip`. `seller-only/` is **never** copied into the ZIP.
