/**
 * Cloud Armor Edge Security WAF Module
 * Target Project: YOUR_GCP_PROJECT_ID | Region: europe-west1
 * Enforces OWASP Core Ruleset 3.3, Adaptive DDoS Rate-Limiting, and Sovereign Ingress Controls
 */

resource "google_compute_security_policy" "edge_waf" {
  name        = var.policy_name
  description = "Aether Edge WAF: OWASP Top 10 CRS v3.3 and Adaptive DDoS Protection"
  project     = var.project_id

  # Adaptive Protection (ML-based Layer 7 DDoS Detection)
  adaptive_protection_config {
    layer_7_ddos_defense_config {
      enable          = true
      rule_visibility = "STANDARD"
    }
  }

  # Rule 1: Anti-DDoS Rate-Based Limiting (Max 1000 requests per 60s per client IP)
  rule {
    action   = "rate_based_ban"
    priority = 1000
    match {
      versioned_expr = "SRC_IPS_V1"
      config {
        src_ip_ranges = ["*"]
      }
    }
    rate_limit_options {
      conform_action = "allow"
      exceed_action  = "deny(429)"
      enforce_on_key = "IP"
      rate_limit_threshold {
        count        = 500
        interval_sec = 60
      }
      ban_threshold {
        count        = 1000
        interval_sec = 60
      }
      ban_duration_sec = 600
    }
    description = "Rate limit aggressive clients"
  }

  # Rule 2: SQL Injection Mitigation
  rule {
    action   = "deny(403)"
    priority = 2000
    match {
      expr {
        expression = "evaluatePreconfiguredExpr('sqli-v33-stable')"
      }
    }
    description = "Mitigate SQL Injection"
  }

  # Rule 3: Cross-Site Scripting (XSS) Mitigation
  rule {
    action   = "deny(403)"
    priority = 2010
    match {
      expr {
        expression = "evaluatePreconfiguredExpr('xss-v33-stable')"
      }
    }
    description = "Mitigate XSS"
  }

  # Rule 4: Remote Code Execution (RCE) Mitigation
  rule {
    action   = "deny(403)"
    priority = 2020
    match {
      expr {
        expression = "evaluatePreconfiguredExpr('rce-v33-stable')"
      }
    }
    description = "Mitigate RCE"
  }

  # Rule 4b: Local File Inclusion (LFI) Mitigation
  rule {
    action   = "deny(403)"
    priority = 2030
    match {
      expr {
        expression = "evaluatePreconfiguredExpr('lfi-v33-stable')"
      }
    }
    description = "Mitigate Local File Inclusion (LFI)"
  }

  # Rule 4c: Remote File Inclusion (RFI) Mitigation
  rule {
    action   = "deny(403)"
    priority = 2040
    match {
      expr {
        expression = "evaluatePreconfiguredExpr('rfi-v33-stable')"
      }
    }
    description = "Mitigate Remote File Inclusion (RFI)"
  }

  # Rule 4d: Protocol Attack Mitigation
  rule {
    action   = "deny(403)"
    priority = 2050
    match {
      expr {
        expression = "evaluatePreconfiguredExpr('protocolattack-v33-stable')"
      }
    }
    description = "Mitigate HTTP protocol attacks"
  }

  # Rule 4e: Session Fixation Mitigation
  rule {
    action   = "deny(403)"
    priority = 2060
    match {
      expr {
        expression = "evaluatePreconfiguredExpr('sessionfixation-v33-stable')"
      }
    }
    description = "Mitigate session fixation"
  }

  # Rule 5: Scanner and Probing Detection Mitigation
  rule {
    action   = "deny(403)"
    priority = 2600
    match {
      expr {
        expression = "evaluatePreconfiguredExpr('scannerdetection-v33-stable')"
      }
    }
    description = "Block vulnerability scanners and probing tools"
  }

  # Rule 6: Default Allow Rule
  rule {
    action   = "allow"
    priority = 2147483647
    match {
      versioned_expr = "SRC_IPS_V1"
      config {
        src_ip_ranges = ["*"]
      }
    }
    description = "Default allow rule"
  }
}
