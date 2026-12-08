---
title: Cedilha com teclado americano
description: ""
date: "2013-04-09"
year: "2013"
month: "04"
day: "09"
postSlug: cedilha-com-teclado-americano
lang: pt
tags:
  - teclado
  - debian
  - portugues
  - gnome
categories:
  - debian
  - portugues
  - SL
draft: false
sourceFile: portuguese/post/cedilha-com-teclado-americano.md
---

Troquei a localização do idioma do meu [Gnome](https://www.gnome.org)
para inglês e ao reiniciar a sessão o **ç** não funcionou mais.
Aparentemente isso acontece porque o mapa americano (EUA) do teclado
**us\_intl** está com **ć** ao invés de **ç**.

Se usar Gnome ([GTK](https://www.gtk.org)) ou [KDE](https://www.kde.org)
([QT](https://qt-project.org)) é relativamente fácil resolver. Se tiver
problema com outras bibliotecas gráficas terá que mudar o mapa do
teclado no [XOrg](https://x.org).

Pode simplesmente acrescentar as linhas abaixo em /etc/environment.

```
GTK_IM_MODULE=cedilla
QT_IM_MODULE=cedilla
```
