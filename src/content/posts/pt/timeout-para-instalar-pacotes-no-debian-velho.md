---
title: Timeout para instalar pacotes no Debian velho
description: ""
date: "2012-12-28"
year: "2012"
month: "12"
day: "28"
postSlug: timeout-para-instalar-pacotes-no-debian-velho
lang: pt
tags:
  - portugues
  - SL
  - debian
  - lenny
categories:
  - SL
  - debian
  - portugues
draft: false
sourceFile: portuguese/post/timeout-para-instalar-pacotes-no-debian-velho.md
---

![](/images/debian-lenny.jpg)

Lembra de um outro
[post](https://www.fernandoike.com/2012/12/27/instalando-um-debian-velho-lenny/)
sobre a instalação do [Debian](https://www.debian.org) de um versão
antiga?

Então, continuando a saga…

Um dos repositórios que estou usando não tem uma taxa de transferência
muito alta. então alguns pacotes tem apresentado o erro abaixo:

    ...Operation timed out after 120000 milliseconds with 26312704 out of 62820482 bytes received...

Isso é fácil de resolver, basta acrescentar um parâmetro na configuração
do apt.conf para forçar o tempo de expiração de baixar arquivos para
maior que o padrão (120 segundos).

    #echo "Acquire::http::Timeout "600";" >> etc/apt/apt.conf.d/02timeout
