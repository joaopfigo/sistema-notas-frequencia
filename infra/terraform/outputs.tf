output "arquivo_gerado" {
  description = "Arquivo criado pelo Terraform para representar a infraestrutura."
  value       = local_file.documentacao_infra.filename
}
