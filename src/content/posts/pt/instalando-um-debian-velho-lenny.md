---
title: Instalando um Debian velho lenny
description: ""
date: "2012-12-27"
year: "2012"
month: "12"
day: "27"
postSlug: instalando-um-debian-velho-lenny
lang: pt
tags:
  - portugues
  - debian
  - lenny
  - oldstable
categories:
  - debian
  - SL
  - portugues
draft: false
sourceFile: portuguese/post/instalando-um-debian-velho-lenny.md
---

![](/images/debian-lenny.jpg)

Não pergunte porque eu tive usar uma versão bem antiga do
[Debian](https://www.debian.org)! Tem coisas que você apenas precisa
saber que existem… ;)

Se por alguma razão muito pouco comum você precisa instalar uma versão
antiga do Debian, como eu que tive que instalar um
[Lenny](https://www.debian.org/releases/lenny) (versão 5.0.x e lançado em
2009) para um serviço muito específico do trabalho. Caso não saiba, o
Lenny deixou de ser “suportado” oficialmente esse ano de 2012,
entenda-se “suportado” como atualizar os pacotes da versão em caso de
uma falha de segurança, bug crítico, etc.

Voltando a instalação, para baixar a instalador do Lenny, você pode
baixar uma cópia
[aqui](https://www.debian.org/releases/lenny/debian-installer/). A
instalação não tem muito segredo, apenas ter o cuidado no momento de
adicionar o repositório que usará para baixar os pacotes. No source.list
terá uma linha parecida com abaixo:

    deb https://archive.debian.org/debian/ lenny main

Remova a linha que contém o repositório de segurança, afinal para o
Lenny não tem mais suporte.

    deb https://security.debian.org/ lenny/updates main

Ainda curioso porque tive que instalar o Lenny;? Quem sabe num gnubeer
qualquer eu conto. :P
