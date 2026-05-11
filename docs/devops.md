# Organização DevOps do projeto

Este projeto foi organizado para demonstrar uma abordagem DevOps aplicada a um sistema de notas e frequência.

## Objetivo

Mostrar como um projeto versionado no GitHub pode evoluir para um fluxo com automação, validação contínua e infraestrutura como código.

## Práticas aplicadas

- Versionamento com Git e GitHub
- Organização por branch
- Pipeline com GitHub Actions
- Build e validação automática do backend
- Validação de infraestrutura como código com Terraform
- Feedback automático a cada push ou pull request

## Pipeline

A pipeline executa duas validações principais:

1. Build do backend Java/Spring Boot.
2. Validação dos arquivos Terraform.

## Terraform

O Terraform foi usado para representar infraestrutura como código.

Neste exemplo acadêmico, foi usado o provider local para evitar dependência de conta cloud real. Em um cenário de mercado, a mesma estrutura poderia ser adaptada para Azure, AWS ou outro provedor.

## Ganho DevOps

Com esse fluxo, o projeto deixa de depender apenas de validações manuais. Cada alteração enviada ao repositório passa por verificações automáticas, reduzindo erros e aumentando a rastreabilidade.
