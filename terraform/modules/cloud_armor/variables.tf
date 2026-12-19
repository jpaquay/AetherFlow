variable "project_id" {
  type        = string
  description = "Target GCP project ID"
  default     = "YOUR_GCP_PROJECT_ID"
}

variable "policy_name" {
  type        = string
  description = "Cloud Armor security policy name"
  default     = "aether-edge-security"
}

variable "rate_limit_threshold" {
  type        = number
  description = "Max requests per 60 seconds per client IP"
  default     = 1000
}
