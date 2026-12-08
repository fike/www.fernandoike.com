---
title: Git apagando um branch remoto
description: ""
date: "2012-12-12"
year: "2012"
month: "12"
day: "12"
postSlug: git-apagando-um-branch-remoto
lang: pt
tags:
  - portugues
  - git
  - branch
categories:
  - portugues
  - git
  - SL
draft: false
sourceFile: portuguese/post/git-apagando-um-branch-remoto.md
---

![](/images/220px-Toshiba_Remote_Control_CT-9863.jpg)

Nota rápida sobre Git e branch remoto. Estava precisando apagar um
branch que trabalhei algum (muito) tempo atrás do repositório remoto e
não estava lembrando como fazer: Bate-cabeça aqui, bate-cabeça ali e eis
que fui consultar o [manual do
Git](https://git-scm.com/book/en/Git-Branching-Remote-Branches).

    #git push origin :branch

O ”**origin**” é o apelido do repositório remoto e o ”**:branch**” é
nome do branch a ser apagado.

Simples, fácil de esquecer e difícil de achar novamente no manual. :P
