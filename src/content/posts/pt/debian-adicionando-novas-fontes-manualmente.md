---
title: Debian adicionando novas fontes manualmente
description: ""
date: "2013-03-21"
year: "2013"
month: "03"
day: "21"
postSlug: debian-adicionando-novas-fontes-manualmente
lang: pt
tags:
  - debian
  - fontes
  - portugues
categories:
  - debian
  - portugues
  - SL
draft: false
sourceFile: portuguese/post/debian-adicionando-novas-fontes-manualmente.md
---

Esses dias precisei algumas fontes que não estão empacotadas para o
Debian e entre as várias maneiras de instalar, a que maneira mais
simples (para mim) foi usar o fc-cache para instalar.

```
$mkdir ~/.fonts
$cp \*.ttf ~/.fonts
$cd ~/.fonts
$fc-cache
```

Ah… Claro, o fc-cache está no pacote fontconfig, então você precisa
desse pacote para usá-lo. ;)
