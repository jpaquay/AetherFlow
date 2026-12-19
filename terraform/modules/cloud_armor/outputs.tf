output "policy_id" {
  description = "The ID of the Cloud Armor security policy"
  value       = google_compute_security_policy.edge_waf.id
}

output "policy_name" {
  description = "The name of the Cloud Armor security policy"
  value       = google_compute_security_policy.edge_waf.name
}
