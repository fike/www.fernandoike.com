---
title: Using vagrant with bridge network
description: ""
date: "2013-09-20"
year: "2013"
month: "09"
day: "20"
postSlug: using-vagrant-with-bridge-network
lang: en
tags:
  - english
  - SL
  - vagrant
  - devops
categories:
  - SL
  - english
  - debian
  - devops
draft: false
sourceFile: english/post/using-vagrant-with-bridge-network.md
---

I needed to use vagrant with bridge network in a project and the
official documentation isn’t clear about it.

Well, it’s simple, you should change the *“Vagrantfile”* in
”**config.vm.network**” parameter. E.g. using bridge on wlan0.

```
config.vm.network :public_network, :bridge => 'wlan0'
```
