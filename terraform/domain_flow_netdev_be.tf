/**
 * Cloud Run Custom Domain & Global External HTTPS Load Balancer
 * Target Domain: flow.netdev.be
 * Target Project: YOUR_GCP_PROJECT_ID | Region: europe-west1
 * Attaches Cloud Armor Edge WAF and provisions Google-managed TLS 1.3 certificate.
 */

# 1. Reserved Global Anycast IPv4 Address
resource "google_compute_global_address" "flow_netdev_ip" {
  name        = "flow-netdev-be-ip"
  project     = var.project_id
  description = "Static Anycast IP address for flow.netdev.be"
}

# 2. Google-Managed SSL Certificate (TLS 1.3)
resource "google_compute_managed_ssl_certificate" "flow_netdev_cert" {
  name        = "flow-netdev-be-cert"
  project     = var.project_id
  description = "Managed SSL Certificate auto-renewed by Google Trust Services"

  managed {
    domains = ["flow.netdev.be"]
  }
}

# 3. Serverless Network Endpoint Group (NEG) pointing to Cloud Run
resource "google_compute_region_network_endpoint_group" "serverless_neg" {
  name                  = "aether-designer-neg"
  project               = var.project_id
  region                = var.region
  network_endpoint_type = "SERVERLESS"

  cloud_run {
    service = "aether-designer"
  }
}

# 4. Cloud Armor Security Policy Module
module "cloud_armor" {
  source     = "./modules/cloud_armor"
  project_id = var.project_id
}

# 5. Backend Service with Cloud Armor WAF Policy Attached
resource "google_compute_backend_service" "flow_backend" {
  name            = "flow-netdev-be-backend"
  project         = var.project_id
  protocol        = "HTTPS"
  port_name       = "http"
  timeout_sec     = 30
  enable_cdn      = false
  security_policy = module.cloud_armor.policy_id

  custom_response_headers = [
    "Strict-Transport-Security: max-age=31536000; includeSubDomains; preload",
    "X-Content-Type-Options: nosniff",
    "X-Frame-Options: DENY",
    "Referrer-Policy: strict-origin-when-cross-origin"
  ]

  log_config {
    enable      = true
    sample_rate = 1.0
  }

  backend {
    group = google_compute_region_network_endpoint_group.serverless_neg.id
  }

  lifecycle {
    ignore_changes = [iap]
  }
}

# 5b. Restricted TLS 1.2+ SSL Policy (Disables TLS 1.0/1.1 & weak ciphers)
resource "google_compute_ssl_policy" "flow_modern_tls" {
  name            = "flow-netdev-be-tls-policy"
  project         = var.project_id
  profile         = "RESTRICTED"
  min_tls_version = "TLS_1_2"
}

# 6. URL Map for HTTPS Ingress
resource "google_compute_url_map" "flow_https_url_map" {
  name            = "flow-netdev-be-https-map"
  project         = var.project_id
  default_service = google_compute_backend_service.flow_backend.id
}

# 7. Target HTTPS Proxy with Managed SSL Cert & Restricted TLS Policy
resource "google_compute_target_https_proxy" "flow_https_proxy" {
  name             = "flow-netdev-be-https-proxy"
  project          = var.project_id
  url_map          = google_compute_url_map.flow_https_url_map.id
  ssl_certificates = [google_compute_managed_ssl_certificate.flow_netdev_cert.id]
  ssl_policy       = google_compute_ssl_policy.flow_modern_tls.id
}

# 7. Global Forwarding Rule for HTTPS (Port 443)
resource "google_compute_global_forwarding_rule" "flow_https_forwarding_rule" {
  name       = "flow-netdev-be-https-rule"
  project    = var.project_id
  target     = google_compute_target_https_proxy.flow_https_proxy.id
  port_range = "443"
  ip_address = google_compute_global_address.flow_netdev_ip.address
}

# 8. HTTP-to-HTTPS Automatic Redirect
resource "google_compute_url_map" "flow_http_redirect_map" {
  name    = "flow-netdev-be-http-redirect-map"
  project = var.project_id

  default_url_redirect {
    https_redirect         = true
    redirect_response_code = "MOVED_PERMANENTLY_DEFAULT"
    strip_query            = false
  }
}

resource "google_compute_target_http_proxy" "flow_http_proxy" {
  name    = "flow-netdev-be-http-proxy"
  project = var.project_id
  url_map = google_compute_url_map.flow_http_redirect_map.id
}

resource "google_compute_global_forwarding_rule" "flow_http_forwarding_rule" {
  name       = "flow-netdev-be-http-rule"
  project    = var.project_id
  target     = google_compute_target_http_proxy.flow_http_proxy.id
  port_range = "80"
  ip_address = google_compute_global_address.flow_netdev_ip.address
}

# --- Outputs for DNS Record Configuration ---
output "flow_netdev_be_ip" {
  description = "Configure DNS A record: flow.netdev.be -> this IP address"
  value       = google_compute_global_address.flow_netdev_ip.address
}

output "flow_netdev_be_url" {
  description = "Production URL for Aether Designer"
  value       = "https://flow.netdev.be"
}
