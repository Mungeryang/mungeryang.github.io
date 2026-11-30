---
layout: blog
title: 大数据技术学习笔记
date: "2024-08-11 22:44:33"
tags:
- big data
- 数仓
- 分布式计算
- 存储
categories: 
- [数据科学与数据开发]
permalink: "/2024/08/11/大数据技术学习笔记/"
---

## 大数据技术路线总揽





## MapReduce编程思想





## 论文精读

### Google files system

GFS直接以Linux为基础存储层，并且设计模式为单master模式。

另外一方面，GFS 还是采用了 Checkpoints、操作日志（Operation Logs）、影子Master（Shadow Master）等一系列的工程手段，来尽可能地保障整个系统的“可恢复（Recoverable）”，以及读层面的“可用性（Availability）”。
