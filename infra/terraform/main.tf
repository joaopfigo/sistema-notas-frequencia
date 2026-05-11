terraform {
  required_version = ">= 1.6.0"

  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.5"
    }
  }
}

locals {
  projeto     = "sistema-notas-frequencia"
  ambiente    = var.ambiente
  responsavel = "Joao Pedro Figueiredo do Valle"
}

resource "local_file" "documentacao_infra" {
  filename = "${path.module}/saida/infra-${local.ambiente}.txt"

  content = <<EOT
Projeto: ${local.projeto}
Ambiente: ${local.ambiente}
Responsavel: ${local.responsavel}

Este arquivo foi gerado pelo Terraform para demonstrar infraestrutura como codigo.

Em um ambiente real, esta estrutura poderia representar recursos em nuvem, como:
- grupo de recursos
- servidor de aplicacao
- banco de dados
- rede
- monitoramento
- permissoes
EOT
}
