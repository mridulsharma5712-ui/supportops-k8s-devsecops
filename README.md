# 🛡️ Automated DevSecOps CI/CD & Kubernetes Deployment Pipeline

[![CI/CD DevSecOps Pipeline](https://github.com/mridulsharma5712-ui/supportops-k8s-devsecops/actions/workflows/devsecops.yml/badge.svg)](https://github.com/mridulsharma5712-ui/supportops-k8s-devsecops/actions/workflows/devsecops.yml)
![Platform](https://img.shields.io/badge/OS-RHEL%209.7-EE0000?logo=redhat&logoColor=white)
![Container](https://img.shields.io/badge/Docker-Hardened%20Non--Root-2496ED?logo=docker&logoColor=white)
![Orchestration](https://img.shields.io/badge/Kubernetes-Minikube-326CE5?logo=kubernetes&logoColor=white)
![Security](https://img.shields.io/badge/Security-Trivy%20Scanned-1904DA?logo=aquasecurity&logoColor=white)

> **An end-to-end containerized IT Operations Dashboard (`SupportOps`) engineered on Red Hat Enterprise Linux (RHEL) 9.7, demonstrating container hardening (`v1.0.0` → `v2.0.0`), Trivy vulnerability remediation, zero-downtime Kubernetes rolling updates, broken-release rollback recovery, and automated GitHub Actions DevSecOps gates.**

---

## 📋 Table of Contents

- [🎯 Project Overview](#-project-overview)
- [🏗️ End-to-End DevSecOps Architecture](#️-end-to-end-devsecops-architecture)
- [🧰 Tech Stack](#-tech-stack)
- [🔄 Version Evolution: `v1.0.0` vs `v2.0.0`](#-version-evolution-v100-vs-v200)
- [🔍 Trivy Security Audit & Remediation](#-trivy-security-audit--remediation)
- [☸️ Kubernetes Architecture, Rollout & Rollback Validation](#️-kubernetes-architecture-rollout--rollback-validation)
- [⚙️ Automated GitHub Actions CI/CD Pipeline](#️-automated-github-actions-cicd-pipeline)
- [📂 Repository Structure](#-repository-structure)
- [🚀 Quick Start (Local Minikube Deployment)](#-quick-start-local-minikube-deployment)
- [📸 Visual Proof & Verification Gallery](#-visual-proof--verification-gallery)
- [👤 Author](#-author)

---

## 🎯 Project Overview

Modern cloud-native deployments require more than just running a container—they demand **least-privilege execution**, **namespace resource governance**, **automated security scanning before release**, and **zero-downtime recovery** when a bad build hits production.

**SupportOps** simulates a complete production lifecycle across two annotated Git release tags:
1. **`v1.0.0` (Baseline Release):** Initial Nginx-based IT Operations dashboard deployed to Kubernetes (`supportops-prod` namespace) with default root container privileges and a Dark Navy UI.
2. **`v2.0.0` (Security-Hardened Release):** Remediated Trivy misconfigurations (`DS-0002` & `DS-0026`) using a dedicated non-root `appuser`, native `HEALTHCHECK` probes, Kubernetes `ConfigMap`/`Secret`/`ResourceQuota` governance, a Deep Teal UI (`#134e4a`) for instant visual release verification, and an automated GitHub Actions Trivy security gate.

---

## 🏗️ End-to-End DevSecOps Architecture

```mermaid
flowchart TD
    Dev["🖥️ Developer Workstation<br/>(RHEL 9.7 on VirtualBox)<br/>Git Tags: v1.0.0 → v2.0.0"]
    Repo["📦 GitHub Repository<br/>supportops-k8s-devsecops<br/>(Dockerfile & K8s Manifests)"]
    CI["⚙️ GitHub Actions CI/CD Gate<br/>(.github/workflows/devsecops.yml)<br/>1. Trivy Config/IaC Scan<br/>2. Hardened Docker Build<br/>3. Trivy Image CVE Scan"]
    K8s["☸️ Minikube Cluster (RHEL 9.7)<br/>Namespace: supportops-prod<br/>• ConfigMap, Secret & ResourceQuota<br/>• RollingUpdate & Instant Rollback"]
    User["🌐 Browser / End User<br/>Deep Teal UI (v2.0.0)"]

    Dev -->|"git push (main & tags)"| Repo
    Repo -->|"triggers pipeline"| CI
    Dev -->|"minikube docker-env & kubectl apply"| K8s
    K8s -->|"exposes NodePort"| User
```

## 🧰 Tech Stack

| Layer | Technology / Tool | Role in Project |
| :--- | :--- | :--- |
| **Host Environment** | Red Hat Enterprise Linux (RHEL) 9.7 | Enterprise Linux workstation & cluster host |
| **Frontend Application** | HTML5, CSS3, Vanilla JavaScript | Interactive IT Support & Incident Operations UI |
| **Web Server & Runtime** | Nginx (Alpine Linux base) | Lightweight static asset serving on unprivileged runtime |
| **Containerization** | Docker (`29.x`) | Multi-layer image packaging with non-root user & `HEALTHCHECK` |
| **Container Security** | Aqua Security **Trivy** | Static IaC/Dockerfile misconfiguration & container CVE scanning |
| **Orchestration** | Kubernetes (**Minikube**) | Multi-replica pod scheduling, quotas, config/secrets, rolling updates & rollback |
| **CI/CD Automation** | GitHub Actions | Automated `push` & `pull_request` security scanning and build validation |
| **Version Control** | Git & GitHub (Annotated Tags) | Semantic release tracking (`v1.0.0` baseline vs `v2.0.0` hardened) |

---

## 🔄 Version Evolution: `v1.0.0` vs `v2.0.0`

Use the repository's **Tags (`v1.0.0` vs `v2.0.0`)** or **Commit History** to inspect the exact line-by-line code diff between the baseline and hardened releases:

| Feature / Security Control | `v1.0.0` (Baseline Release) | `v2.0.0` (Security-Hardened Release) |
| :--- | :--- | :--- |
| **Container Execution User** | ❌ Ran as privileged `root` user | ✅ Dedicated non-root `appuser:appgroup` with scoped permissions |
| **Container Health Probe** | ❌ No native container health check | ✅ `HEALTHCHECK` probing `http://localhost:80/` every `30s` |
| **Trivy Misconfig Audit** | ⚠️ Flagged `DS-0002` (High) & `DS-0026` (Low) | ✅ **0 High / 0 Critical** findings across Dockerfile & K8s YAML |
| **Dashboard Theme & Badge** | 🔵 Dark Navy Sidebar (`#0f172a`) — `v1.0.0` | 🟢 Deep Teal Sidebar (`#134e4a`) — `v2.0.0 (Security Patched)` |
| **Kubernetes Governance** | Namespace, Deployment & Service | Full suite: `Namespace`, `ResourceQuota`, `ConfigMap`, `Secret`, `Deployment`, `Service` |
| **CI/CD Security Gate** | Manual local CLI scans | Automated GitHub Actions workflow (`devsecops.yml`) |

---

## 🔍 Trivy Security Audit & Remediation

Before promoting `v1.0.0` to production, Trivy configuration and image scans were executed on RHEL 9.7 (`trivy config .` and `trivy image`):

| Trivy Rule ID | Severity | Vulnerability / Misconfiguration in `v1.0.0` | Remediation Applied in `v2.0.0` |
| :--- | :--- | :--- | :--- |
| **`DS-0002`** | 🔴 **HIGH** | Container process ran as `root`, risking privilege escalation on container breakout | Created system user/group `appuser` (`adduser -S`) and switched execution via `USER appuser` after setting ownership on `/var/cache/nginx`, `/var/log/nginx`, and `/run/nginx.pid` |
| **`DS-0026`** | 🟡 **LOW** | Missing `HEALTHCHECK` instruction in `Dockerfile`, preventing Docker/orchestrators from detecting hung Nginx workers | Added `HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD wget -q --spider http://localhost:80/ \|\| exit 1` |
| **`KSV-0001`** | 🟠 **MEDIUM** | Container in `deployment.yaml` allowed privilege escalation (`allowPrivilegeEscalation` not restricted) | Hardened pod/container `securityContext` with `allowPrivilegeEscalation: false` and non-root execution constraints |
| **Manifest Hardening** | 🔵 **INFO** | Unbounded namespace resource consumption & inline config | Enforced `ResourceQuota`, externalized `ConfigMap` & `Secret`, and zero-downtime `RollingUpdate` constraints |

---

## ☸️ Kubernetes Architecture, Rollout & Rollback Validation

All cluster operations were executed inside an isolated namespace (`supportops-prod`) using six declarative manifests in `kubernetes/`:

- **`namespace.yaml` & `resourcequota.yaml`:** Isolates workloads inside `supportops-prod` and enforces hard CPU/Memory/Pod quotas to prevent noisy-neighbor resource exhaustion.
- **`configmap.yaml` & `secret.yaml`:** Decouples environment configuration and sensitive credentials from the container image.
- **`deployment.yaml` & `service.yaml`:** Manages multi-replica pods with self-healing reconciliation, `RollingUpdate` strategy, and external NodePort access.

**Validated Operational Scenarios:**

- **Self-Healing & Horizontal Scaling:** Manually deleted running pods (`kubectl delete pod`) to verify ReplicaSet controller immediately spawned replacement pods, and scaled replicas dynamically under simulated internal HTTP load.
- **Zero-Downtime Rolling Update (`v1.0.0` → `v2.0.0`):** Executed `kubectl set image` and verified uninterrupted HTTP `200 OK` responses while transitioning from Dark Navy (`v1.0.0`) to Deep Teal (`v2.0.0`).
- **Fault Injection & Instant Rollback (`v3-broken` → `v2.0.0`):** Deployed a broken image tag (`ErrImageNeverPull`) to confirm Kubernetes isolated faulty pods without terminating healthy `v2.0.0` replicas, then ran `kubectl rollout undo` to restore clean `v2.0.0` state.

---

## ⚙️ Automated GitHub Actions CI/CD Pipeline

Every `git push` and `pull_request` to `main` triggers `.github/workflows/devsecops.yml`, enforcing automated shift-left security:

1. **Checkout Source Code:** Clones the repository commit onto an `ubuntu-latest` runner.
2. **Trivy IaC & Dockerfile Scan:** Scans `Dockerfile` and `kubernetes/` manifests (`scan-type: 'config'`), failing the build if any `HIGH` or `CRITICAL` misconfiguration exists.
3. **Hardened Container Build:** Builds the `supportops-web:ci` Docker image using Docker Buildx.
4. **Trivy Container Image Vulnerability Scan:** Scans OS packages and layers inside the built image (`severity: 'HIGH,CRITICAL'`, `exit-code: '1'`), blocking vulnerable images from passing CI.

---


## 📁 Repository Structure

```text
supportops-k8s-devsecops/
├── .github/
│   └── workflows/
│       └── devsecops.yml        # Automated Trivy config + image CI/CD pipeline
├── kubernetes/
│   ├── configmap.yaml           # Externalized application environment configuration
│   ├── deployment.yaml          # ReplicaSet, resource limits & RollingUpdate strategy
│   ├── namespace.yaml           # Isolated 'supportops-prod' namespace definition
│   ├── resourcequota.yaml       # Namespace-level CPU, memory & object quotas
│   ├── secret.yaml              # Base64-encoded runtime secrets for SupportOps pods
│   └── service.yaml             # NodePort service exposing the SupportOps UI
├── screenshots/                 # Visual proof gallery (Trivy, UI, K8s rollout & CI/CD)
├── .gitignore                   # Excludes local backup directories, logs & temp artifacts
├── Dockerfile                   # Hardened non-root Nginx image with HEALTHCHECK
├── index.html                   # SupportOps IT Operations Dashboard markup
├── script.js                    # Incident metrics, ticket filtering & interactive UI logic
├── style.css                    # Deep Teal (v2.0.0) responsive dashboard styling
└── README.md                    # Project architecture, security audit & deployment guide
```

## 🚀 Quick Start (Local Minikube Deployment)

**1. Clone the repository**
* `git clone https://github.com/mridulsharma5712-ui/supportops-k8s-devsecops.git`
* `cd supportops-k8s-devsecops`

**2. Point local Docker CLI to Minikube's container daemon**
* `eval $(minikube docker-env)`

**3. Build the hardened v2.0.0 container image**
* `docker build -t supportops-web:v2 .`

**4. Run local Trivy security verification**
* `trivy config .`
* `trivy image --severity HIGH,CRITICAL supportops-web:v2`

**5. Deploy all manifests to Kubernetes (`supportops-prod` namespace)**
* `kubectl apply -f kubernetes/`
* `kubectl rollout status deployment/supportops-deployment -n supportops-prod`

**6. Access the live SupportOps dashboard**
* `minikube service supportops-service -n supportops-prod`

## 📸 Visual Proof & Verification Gallery

### 1. Trivy Container Image CVE Audit (`v1.0.0` — 80 OS Vulnerabilities)
![Trivy Image v1 CVEs](screenshots/01-trivy-image-v1-cves.png)

### 2. Trivy Dockerfile Misconfiguration Audit (`v1.0.0` — `DS-0002` & `DS-0026`)
![Trivy Dockerfile v1](screenshots/02-trivy-dockerfile-v1.png)

### 3. Trivy Kubernetes Manifest Audit (`deployment.yaml`)
![Trivy Kubernetes Audit](screenshots/03-trivy-k8s-manifest-audit.png)

### 4. Trivy Hardened Verification (`v2.0.0` Dockerfile — 0 Misconfigurations)
![Trivy v2 Hardened Pass](screenshots/04-trivy-v2-hardened-pass.png)

### 5. SupportOps UI Baseline (`v1.0.0` — Dark Navy Theme)
![SupportOps UI v1 Navy](screenshots/05-ui-v1-navy.png)

### 6. SupportOps UI Security-Patched Release (`v2.0.0` — Deep Teal Theme)
![SupportOps UI v2 Teal](screenshots/06-ui-v2-teal.png)

### 7. Zero-Downtime Kubernetes Rolling Update (`v1.0.0` → `v2.0.0`)
![Kubernetes Rolling Update](screenshots/07-k8s-rolling-update.png)

### 8. Fault Isolation & Failure Simulation
![Fault Isolation Simulation](screenshots/08a-k8s-errimageneverpull.png)

### 9. Instant Rollback & Service Recovery
![Instant Rollback Recovery](screenshots/08b-k8s-rollback-recovery.png)

### 10. Automated GitHub Actions DevSecOps CI/CD Pipeline
![GitHub Actions CI/CD](screenshots/09-github-actions-ci.png)

---

## 👤 Author

**Mridul Sharma**  
Final-Year MCA Student | Aspiring DevOps & Cloud Infrastructure Engineer  
GitHub: [@mridulsharma5712-ui](https://github.com/mridulsharma5712-ui)
