
/* ============================================================
   LearnAndBuildWithRutuja — script.js
   (On GitHub Pages this whole block lives in script.js)
   ============================================================ */
"use strict";
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------------- LESSON DATA ----------------
   cat: devops | aws | azure | gcp
   steps: [title, explanation]   cmds: [command, meaning]   qa: [question, answer] */
const TOPICS = [
/* ===== DEVOPS TOOLS ===== */
{id:"linux",cat:"devops",tile:"LX",title:"Linux & Bash Scripting",level:"Beginner",time:"3–4 days",
 desc:"The operating system every server runs. File system, permissions, processes, services and shell scripts that automate daily work.",
 concepts:["File system /etc /var /home","Permissions chmod/chown","Processes ps/top/kill","systemd services","SSH & keys","Bash variables & loops","Cron jobs","grep/awk/sed"],
 steps:[["Learn the file system","Know where configs (/etc), logs (/var/log) and home folders live. Practice moving around with cd, ls, pwd."],
 ["Master permissions","Read rwx for user/group/others. chmod 755, chmod +x script.sh, chown user:group file."],
 ["Manage processes & services","ps aux, top, kill, and systemctl start/stop/status/enable for services like nginx and jenkins."],
 ["Write Bash scripts","Variables, if/else, for loops, functions, exit codes ($?). Automate backup and health-check scripts."],
 ["Schedule with cron","crontab -e — run scripts every minute/hour/day. Format: minute hour day month weekday command."]],
 cmds:[["ls -la","List all files with permissions"],["chmod +x deploy.sh","Make a script executable"],["systemctl status nginx","Check a service"],["tail -f /var/log/syslog","Watch logs live"],["df -h && free -h","Disk and memory usage"],["ssh -i key.pem ubuntu@IP","Login to a server"]],
 qa:[["What does chmod 755 mean?","Owner: read+write+execute (7). Group and others: read+execute (5). Common for scripts and folders."],
 ["How do you find which process uses port 8080?","ss -tulpn | grep 8080  or  lsof -i :8080 — then kill the PID if needed."]],
 task:"Write a Bash script that checks if nginx is running; if not, starts it and writes the result with date into /tmp/health.log. Schedule it in cron every 5 minutes."},

{id:"git",cat:"devops",tile:"Git",title:"Git & GitHub",level:"Beginner",time:"2–3 days",
 desc:"Version control for every project. Branches, pull requests, merge conflicts and GitHub workflows used by every DevOps team.",
 concepts:["init/clone/add/commit/push","Branches & merging","Pull Requests","Merge conflicts","Rebase vs merge","git stash & reset",".gitignore","Tags & releases"],
 steps:[["Daily flow","git status → git add . → git commit -m → git push. Understand working tree, staging area and repository."],
 ["Branching strategy","feature branch → pull request → review → merge to main. Never push directly to main in a team."],
 ["Fix mistakes","git log, git diff, git restore, git reset --soft HEAD~1, git revert for shared branches."],
 ["Resolve conflicts","Open conflicted file, keep correct code between <<<< ==== >>>>, add and commit."]],
 cmds:[["git clone <repo-url>","Copy a repo to your machine"],["git checkout -b feature/login","Create + switch branch"],["git add . && git commit -m 'msg'","Stage and commit"],["git push origin feature/login","Push branch to GitHub"],["git pull origin main","Get latest main"],["git log --oneline -5","Last 5 commits"]],
 qa:[["Merge vs rebase?","Merge keeps history with a merge commit. Rebase rewrites commits on top of main for a clean linear history — never rebase shared branches."],
 ["git reset vs git revert?","Reset moves HEAD back (rewrites history, local use). Revert creates a new commit that undoes changes (safe for shared branches)."]],
 task:"Create a GitHub repo, push this learning hub's 3 files, make a feature branch, change the heading colour, open a pull request and merge it."},

{id:"docker",cat:"devops",tile:"DK",title:"Docker & Containers",level:"Beginner",time:"4–5 days",
 desc:"Package any app with its dependencies into an image that runs the same everywhere. Dockerfile, volumes, networks and Docker Compose.",
 concepts:["Image vs container","Dockerfile layers","Volumes & bind mounts","Bridge/host networks","Docker Compose","Registry: Docker Hub/ECR","Multi-stage builds","Image tagging"],
 steps:[["Run containers","docker run, ps, logs, exec, stop, rm. Understand port mapping -p 8080:80."],
 ["Write a Dockerfile","FROM base image, WORKDIR, COPY, RUN install, EXPOSE, CMD. Layer caching: copy dependency files first."],
 ["Persist data","Volumes survive container deletion: docker volume create, -v appdata:/data."],
 ["Compose multi-service apps","One docker-compose.yml for app + database + redis, started with docker compose up -d."],
 ["Push to registry","docker build -t username/app:v1, docker login, docker push — Jenkins and Kubernetes pull from here."]],
 cmds:[["docker build -t myapp:v1 .","Build image from Dockerfile"],["docker run -d -p 8080:80 myapp:v1","Run container in background"],["docker ps -a","All containers"],["docker logs -f <container>","Follow logs"],["docker exec -it <container> bash","Shell inside container"],["docker compose up -d","Start compose stack"]],
 qa:[["Image vs container?","Image is the read-only template (like a class). Container is a running instance of an image (like an object)."],
 ["Why multi-stage builds?","Build stage has compilers/Maven; final stage copies only the jar. Result: small, secure production image."]],
 task:"Write a Dockerfile for a small web app, build it, run it on port 8080, push it to Docker Hub as rutujanaik/myapp:v1."},

{id:"k8s",cat:"devops",tile:"K8s",title:"Kubernetes (K8s)",level:"Intermediate",time:"1–2 weeks",
 desc:"Run containers at scale: Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, scaling and self-healing — on EKS, AKS or GKE.",
 concepts:["Pod / Deployment / ReplicaSet","Service: ClusterIP/NodePort/LB","Ingress","ConfigMap & Secret","Namespace","HPA autoscaling","Rolling update & rollback","kubectl debugging"],
 steps:[["Core objects","Pod = smallest unit. Deployment keeps N replicas alive. Service gives stable access. Apply YAML with kubectl apply -f."],
 ["Expose your app","NodePort (30080) for learning, LoadBalancer/Ingress for production with a domain name."],
 ["Config & secrets","ConfigMap for settings, Secret for passwords — injected as env vars or files, never baked into images."],
 ["Scale & heal","kubectl scale, HPA on CPU, liveness/readiness probes. Delete a pod — Kubernetes recreates it."],
 ["Debug like a pro","kubectl describe pod, logs, get events, exec into pod. This is 80% of real K8s work."]],
 cmds:[["kubectl get pods -A","Pods in all namespaces"],["kubectl apply -f deployment.yaml","Deploy from YAML"],["kubectl describe pod <pod>","Why is pod failing?"],["kubectl logs -f <pod>","Pod logs"],["kubectl rollout status deploy/app","Deployment progress"],["kubectl scale deploy/app --replicas=3","Scale manually"]],
 qa:[["Deployment vs StatefulSet?","Deployment for stateless apps (web). StatefulSet for databases needing stable identity and storage per pod."],
 ["ClusterIP vs NodePort vs LoadBalancer?","ClusterIP: inside cluster only. NodePort: opens a port (30000–32767) on every node. LoadBalancer: cloud LB with public IP."]],
 task:"Deploy your Docker image with 2 replicas + NodePort 30080 service (like your Jenkins project). Delete a pod and watch it come back."},

{id:"jenkins",cat:"devops",tile:"JK",title:"Jenkins CI/CD",level:"Intermediate",time:"4–6 days",
 desc:"The classic automation server. Declarative pipelines in Groovy: checkout, build, test, SonarQube scan, Docker push, Kubernetes deploy.",
 concepts:["Declarative pipeline","Stages & steps","Jenkinsfile in Git","Credentials store","Agents & tools (JDK/Maven)","Webhooks from GitHub","Quality Gate","Post success/failure"],
 steps:[["Install & configure","Jenkins on EC2/VM, install plugins: Git, Pipeline, Docker, SonarQube Scanner, Kubernetes CLI."],
 ["First pipeline","Pipeline job → script from SCM → Jenkinsfile in repo. Stages: Checkout → Build → Test → Package."],
 ["Add quality & Docker","SonarQube analysis + waitForQualityGate, then docker build/push using stored Docker Hub credentials."],
 ["Deploy stage","kubectl apply with kubeconfig credential, rollout status check, post { success / failure } messages."],
 ["Trigger automatically","GitHub webhook on push → Jenkins builds without clicking Build Now."]],
 cmds:[["java -jar jenkins.war","Run Jenkins manually"],["systemctl status jenkins","Jenkins service status"],["kubectl rollout restart deploy/app","Restart deployment"],["docker push rutujanaik/app:$BUILD_NUMBER","Tag image per build"]],
 qa:[["Freestyle vs Pipeline job?","Freestyle is click-configured and hard to version. Pipeline is code (Jenkinsfile) in Git — reviewable, reusable, the industry standard."],
 ["How do you store passwords in Jenkins?","Manage Jenkins → Credentials. Reference by ID with withCredentials — never hard-code secrets in the Jenkinsfile."]],
 task:"Extend your End-to-End-CICD-Pipeline: add a GitHub webhook so every push triggers Build Now automatically."},

{id:"ghactions",cat:"devops",tile:"GHA",title:"GitHub Actions",level:"Beginner",time:"2–3 days",
 desc:"CI/CD built into GitHub. YAML workflows triggered by push/PR — build, test, Docker push and deploy to AWS/Azure/GCP.",
 concepts:["Workflow / job / step","on: push, pull_request","Runners (ubuntu-latest)","Actions marketplace","Secrets & variables","Matrix builds","Artifacts & cache","OIDC to cloud"],
 steps:[["First workflow",".github/workflows/ci.yml — checkout code, setup Java/Node, run build and tests on every push."],
 ["Use marketplace actions","actions/checkout, actions/setup-java, docker/build-push-action — don't reinvent steps."],
 ["Secrets safely","Repo Settings → Secrets. Reference as secrets.DOCKER_PASSWORD. Better: OIDC role for AWS, no keys at all."],
 ["Deploy job","Second job with needs: build — push image and deploy only when tests pass on main."]],
 cmds:[["gh workflow list","List workflows (GitHub CLI)"],["gh run watch","Watch a running workflow"],["gh run view --log-failed","See failed step logs"]],
 qa:[["Jenkins vs GitHub Actions?","Jenkins is self-hosted and flexible; Actions is managed, YAML in repo, free minutes for public repos. Many teams use both."],
 ["What is OIDC in Actions?","GitHub proves identity to AWS/Azure/GCP with a short-lived token — no long-lived access keys stored as secrets."]],
 task:"Add a workflow to your repo that builds the Docker image on every push to main and pushes it to Docker Hub using secrets."},

{id:"terraform",cat:"devops",tile:"TF",title:"Terraform (IaC)",level:"Intermediate",time:"1 week",
 desc:"Infrastructure as Code for AWS, Azure and GCP with one language (HCL). Plan, apply, state, modules and remote backends.",
 concepts:["Providers & resources","Variables & outputs","State file","Remote backend (S3+lock)","Modules","plan / apply / destroy","Workspaces","Import existing infra"],
 steps:[["Core workflow","terraform init → plan (preview) → apply (create) → destroy. Never apply without reading the plan."],
 ["Variables & outputs","variables.tf for inputs, outputs.tf for IPs/URLs. Use .tfvars per environment (dev/prod)."],
 ["Remote state","Store state in S3 with DynamoDB locking (AWS) so a team can work safely. State = source of truth."],
 ["Modules","Reusable blocks: one VPC module, one EKS module — call them for dev, staging, prod."],
 ["Multi-cloud","Same workflow, different provider: aws, azurerm, google. Your skills transfer across all three clouds."]],
 cmds:[["terraform init","Download providers"],["terraform plan","Preview changes"],["terraform apply -auto-approve","Create infrastructure"],["terraform destroy","Delete everything"],["terraform state list","Resources in state"],["terraform fmt && terraform validate","Format + check code"]],
 qa:[["What is Terraform state and why lock it?","State maps code to real resources. Locking stops two people applying at once and corrupting state."],
 ["Terraform vs CloudFormation/ARM?","Terraform is cloud-agnostic (AWS+Azure+GCP). CloudFormation (AWS) and ARM/Bicep (Azure) work only in their own cloud."]],
 task:"Write Terraform to create an EC2 instance + security group (ports 22, 80) in AWS. Plan, apply, open the page, then destroy."},

{id:"ansible",cat:"devops",tile:"AN",title:"Ansible Configuration",level:"Intermediate",time:"3–4 days",
 desc:"Agentless automation over SSH. Playbooks, inventory, roles and handlers to configure servers the same way every time.",
 concepts:["Inventory (hosts file)","Playbooks (YAML)","Modules: apt/copy/service","Variables & facts","Roles","Handlers & notify","Ansible Vault secrets","Idempotency"],
 steps:[["Setup","Install Ansible on control node, SSH key access to managed nodes, create inventory.ini with server IPs."],
 ["First playbook","Tasks: update apt, install nginx, copy index.html, start service. Run: ansible-playbook -i inventory.ini site.yml."],
 ["Variables & templates","Jinja2 templates for config files that change per environment."],
 ["Roles for reuse","Split big playbooks into roles: common, web, db — share across projects and Ansible Galaxy."]],
 cmds:[["ansible all -m ping -i inventory.ini","Test connectivity"],["ansible-playbook -i inventory.ini site.yml","Run playbook"],["ansible-vault encrypt secrets.yml","Encrypt secrets"],["ansible all -a 'uptime' -i inventory.ini","Ad-hoc command"]],
 qa:[["Ansible vs Terraform?","Terraform creates infrastructure (servers, networks). Ansible configures what's inside (packages, users, apps). Used together."],
 ["What is idempotency?","Running the playbook 10 times gives the same result as once — it only changes what is different."]],
 task:"Write a playbook that installs Docker + nginx on an EC2 instance and deploys a custom index.html page."},

{id:"sonar",cat:"devops",tile:"SQ",title:"Maven, SonarQube & Code Quality",level:"Beginner",time:"2–3 days",
 desc:"Build Java apps with Maven and scan code quality/security with SonarQube — bugs, vulnerabilities, coverage and Quality Gates.",
 concepts:["pom.xml & dependencies","Maven lifecycle","Unit tests (JUnit)","Sonar scanner","Bugs / vulnerabilities / smells","Code coverage","Quality Gate","SAST vs DAST"],
 steps:[["Maven lifecycle","clean → compile → test → package → install. mvn clean package creates target/app.jar."],
 ["Run SonarQube","Docker run sonarqube, create project + token, run sonar-scanner from Jenkins or CLI."],
 ["Read the dashboard","Fix bugs and vulnerabilities first, then code smells. Coverage shows % of code tested."],
 ["Quality Gate in CI","Pipeline fails if new code has bugs or coverage drops — quality enforced automatically."]],
 cmds:[["mvn clean package -DskipTests","Build jar without tests"],["mvn test","Run unit tests"],["sonar-scanner -Dsonar.projectKey=app","Scan project"],["docker run -d -p 9000:9000 sonarqube","Run SonarQube"]],
 qa:[["What is a Quality Gate?","Pass/fail rules for new code (e.g. no new bugs, coverage ≥ 80%). Jenkins can abort the pipeline if it fails."],
 ["Why did my Quality Gate show ERROR?","New code broke a rule — often coverage 0% with no tests, or a vulnerability. Check the dashboard conditions, fix or adjust gate for learning projects."]],
 task:"Open your SonarQube dashboard (port 9000), find why the gate failed, and note the 3 conditions it checked."},

{id:"monitoring",cat:"devops",tile:"PM",title:"Prometheus, Grafana & Logging",level:"Intermediate",time:"4–5 days",
 desc:"Observability: metrics, dashboards, alerts and logs. Know your app is down before users tell you — SRE's core skill.",
 concepts:["Metrics vs logs vs traces","Prometheus scrape & PromQL","Grafana dashboards","Alertmanager","Node exporter","ELK / Loki logging","SLI / SLO / error budget","Uptime & latency"],
 steps:[["Collect metrics","Prometheus scrapes /metrics endpoints every 15s. Node exporter for CPU/RAM/disk of servers."],
 ["Query with PromQL","rate(http_requests_total[5m]) — requests per second. Learn sum, avg, by (instance)."],
 ["Build Grafana dashboards","Connect Prometheus data source, panels for CPU, memory, request rate, error rate."],
 ["Alert before users notice","Alertmanager rules: CPU > 85% for 5m, pod restarts, HTTP 5xx spike → Slack/email."]],
 cmds:[["docker run -d -p 9090:9090 prom/prometheus","Run Prometheus"],["docker run -d -p 3000:3000 grafana/grafana","Run Grafana"],["kubectl top pods","Live pod CPU/memory"]],
 qa:[["Metrics vs logs?","Metrics are numbers over time (CPU 70%, 500 req/s) — cheap, alertable. Logs are text events — detailed, for debugging root cause."],
 ["What is an SLO?","Service Level Objective: target like 99.9% availability. Error budget = allowed downtime before freezing releases."]],
 task:"Run Prometheus + Grafana with Docker Compose, add node exporter, and build a CPU/memory dashboard."},

{id:"nginx",cat:"devops",tile:"NX",title:"Nginx, Networking & DNS",level:"Beginner",time:"3 days",
 desc:"Web server, reverse proxy and load balancer. Domains, HTTPS certificates, ports, firewalls — how traffic reaches your app.",
 concepts:["Reverse proxy","Load balancing","Virtual hosts","HTTPS / Let's Encrypt","DNS records A/CNAME","Ports & firewalls","TCP/IP basics","HTTP status codes"],
 steps:[["Serve a site","Install nginx, put files in /var/www/html, server block in sites-available, reload."],
 ["Reverse proxy","Proxy pass domain → app on localhost:8080. Users see port 80/443, app stays hidden."],
 ["Add HTTPS","certbot --nginx with a domain — free Let's Encrypt certificate, auto-renew."],
 ["DNS basics","A record: domain → IP. CNAME: domain → domain. Route 53 / Azure DNS / Cloud DNS manage them."]],
 cmds:[["nginx -t","Test config syntax"],["systemctl reload nginx","Apply config"],["curl -I https://example.com","Check HTTP headers"],["ss -tulpn","Listening ports"],["dig example.com","DNS lookup"]],
 qa:[["Forward proxy vs reverse proxy?","Forward proxy hides clients (office internet). Reverse proxy hides servers (nginx in front of your app) — also does SSL and load balancing."],
 ["502 Bad Gateway meaning?","Nginx is up but the backend app is down or unreachable. Check app process and proxy_pass port."]],
 task:"Put nginx in front of your Kubernetes NodePort app so it opens on port 80 without :30080 in the URL."},

{id:"cicd",cat:"devops",tile:"CI",title:"CI/CD End-to-End Project",level:"Intermediate",time:"1 week",
 desc:"Combine everything: GitHub → Jenkins/Actions → Maven → SonarQube → Docker → Kubernetes → monitoring. The project interviewers love.",
 concepts:["CI vs CD vs deployment","Pipeline stages","Artifact & image versioning","Blue-green / canary","Rollback strategy","Environments dev/stage/prod","GitOps (Argo CD)","DORA metrics"],
 steps:[["Design the flow","Push code → build+test → quality scan → docker image tagged with build number → deploy to K8s → smoke test."],
 ["Version everything","Image tag = build number or git SHA, never only 'latest' — rollback = deploy previous tag."],
 ["Safe releases","Rolling update default; blue-green for instant switch; canary sends 5% traffic first."],
 ["GitOps upgrade","Argo CD watches Git repo of K8s YAML and syncs cluster automatically — Git is the single truth."]],
 cmds:[["kubectl rollout undo deploy/app","Rollback deployment"],["kubectl set image deploy/app app=myapp:v2","Update image"],["argocd app sync myapp","GitOps sync"]],
 qa:[["CI vs CD?","CI: merge + build + test automatically. CD: automatically release/deploy tested code to environments (delivery = manual approve, deployment = fully automatic)."],
 ["How do you rollback a bad deploy?","Redeploy previous image tag or kubectl rollout undo. Keep old images in registry and DB changes backward-compatible."]],
 task:"Draw your current pipeline on paper, label each stage with the tool, and add one improvement: webhook trigger or Argo CD."},

/* ===== AWS ===== */
{id:"aws-core",cat:"aws",tile:"EC2",title:"AWS Core: EC2, VPC & Networking",level:"Beginner",time:"1 week",
 desc:"Virtual servers and private networks on AWS. Instances, AMIs, security groups, subnets, route tables, NAT and internet gateways.",
 concepts:["Regions & Availability Zones","EC2 instance types","AMI & key pairs","Security groups","VPC, subnets public/private","Route tables & IGW/NAT","Elastic IP","User data scripts"],
 steps:[["Launch EC2","Choose AMI (Ubuntu), instance type (t3.micro free tier), key pair, security group (22 SSH, 80 HTTP), launch and SSH in."],
 ["Build a VPC","CIDR 10.0.0.0/16, public subnet + private subnet in 2 AZs, internet gateway, route tables."],
 ["Private subnet internet","NAT gateway lets private servers download updates without being reachable from outside."],
 ["Automate with user data","Bootstrap script installs nginx/Docker at first boot — no manual SSH setup."]],
 cmds:[["aws ec2 describe-instances","List instances"],["aws ec2 start-instances --instance-ids i-123","Start instance"],["aws configure","Set CLI credentials"],["ssh -i key.pem ec2-user@IP","SSH to EC2"]],
 qa:[["Security group vs NACL?","Security group: stateful firewall at instance level, allow rules only. NACL: stateless at subnet level, allow + deny rules."],
 ["Public vs private subnet?","Public has route to internet gateway. Private has no direct internet route — databases and app servers live there."]],
 task:"Create a VPC with 1 public + 1 private subnet, launch EC2 in public, install nginx via user data, open the page."},

{id:"aws-s3",cat:"aws",tile:"S3",title:"AWS S3 & Storage (EBS/EFS)",level:"Beginner",time:"2–3 days",
 desc:"Object storage for files, backups, static websites and data lakes. Buckets, policies, versioning, lifecycle and storage classes.",
 concepts:["Buckets & objects","Storage classes Standard/IA/Glacier","Versioning","Bucket policies & ACLs","Static website hosting","Lifecycle rules","EBS volumes & snapshots","EFS shared file system"],
 steps:[["Create & upload","Bucket name globally unique, upload files, understand objects + metadata + keys (folders are prefixes)."],
 ["Control access","Block public access by default. Bucket policy for public website or CloudFront-only access. Pre-signed URLs for temporary sharing."],
 ["Save money","Lifecycle: Standard → Infrequent Access (30d) → Glacier (90d) → delete. Versioning protects from accidental delete."],
 ["Host a static site","Enable static website hosting, upload index.html — or better, S3 + CloudFront with HTTPS."]],
 cmds:[["aws s3 ls","List buckets"],["aws s3 cp file.txt s3://my-bucket/","Upload file"],["aws s3 sync ./site s3://my-bucket","Sync website folder"],["aws s3 presign s3://my-bucket/file.txt","Temporary download link"]],
 qa:[["S3 vs EBS vs EFS?","S3: object storage over HTTP, unlimited. EBS: disk attached to one EC2. EFS: shared file system many EC2s mount together."],
 ["How durable is S3?","11 nines (99.999999999%) durability — data replicated across AZs automatically."]],
 task:"Host this learning hub on S3 static website hosting, then compare the link with GitHub Pages."},

{id:"aws-iam",cat:"aws",tile:"IAM",title:"AWS IAM & Security",level:"Intermediate",time:"3–4 days",
 desc:"Who can do what in AWS. Users, groups, roles, policies, MFA and the principle of least privilege — asked in every interview.",
 concepts:["Users / groups / roles","Policies JSON Allow/Deny","Least privilege","MFA","Access keys vs roles","EC2 instance roles","AWS Organizations & SCP","CloudTrail audit"],
 steps:[["Secure root account","Enable MFA, never use root daily. Create admin IAM user for yourself."],
 ["Policies","JSON: Effect, Action, Resource. Attach managed policies first, write custom least-privilege later."],
 ["Roles for services","EC2/Lambda get roles — temporary credentials, no access keys in code. This is the correct pattern."],
 ["Audit everything","CloudTrail records every API call: who did what, when. GuardDuty detects threats."]],
 cmds:[["aws iam list-users","List IAM users"],["aws sts get-caller-identity","Who am I?"],["aws iam list-attached-user-policies --user-name rutuja","User policies"]],
 qa:[["User vs role?","User = person/app with long-term credentials. Role = temporary credentials assumed by services or people — preferred everywhere."],
 ["Explicit deny vs allow?","Explicit Deny always wins over any Allow. No allow = implicit deny by default."]],
 task:"Create an IAM user with only S3 read-only access, test that EC2 actions are denied."},

{id:"aws-db",cat:"aws",tile:"RDS",title:"AWS Databases: RDS, Aurora, DynamoDB",level:"Intermediate",time:"3–4 days",
 desc:"Managed databases without server headaches. RDS MySQL/PostgreSQL, Aurora, DynamoDB NoSQL, backups, replicas and Multi-AZ.",
 concepts:["RDS managed DB","Multi-AZ failover","Read replicas","Aurora serverless","DynamoDB NoSQL","Automated backups/PITR","Parameter groups","ElastiCache Redis"],
 steps:[["Launch RDS","MySQL/PostgreSQL in private subnets, security group allows app tier only (port 3306/5432)."],
 ["High availability","Multi-AZ: standby in another AZ, automatic failover. Read replicas scale reads."],
 ["DynamoDB thinking","Key-value, single-digit ms, partition key design is everything. No joins, design for access patterns."],
 ["Backups","Automated snapshots + point-in-time restore. Test restores — untested backup is no backup."]],
 cmds:[["aws rds describe-db-instances","List databases"],["mysql -h <rds-endpoint> -u admin -p","Connect MySQL"],["aws dynamodb list-tables","DynamoDB tables"]],
 qa:[["Multi-AZ vs read replica?","Multi-AZ is for availability (failover, same data). Read replica is for scaling reads (async copy, can lag)."],
 ["RDS vs DynamoDB?","RDS: relational, SQL, joins, fixed schema. DynamoDB: NoSQL key-value, massive scale, flexible schema."]],
 task:"Launch RDS MySQL free tier in private subnet, connect from an EC2 in the same VPC, create a table."},

{id:"aws-lambda",cat:"aws",tile:"λ",title:"AWS Lambda & Serverless",level:"Intermediate",time:"3–4 days",
 desc:"Run code without servers. Lambda functions, API Gateway, triggers from S3/EventBridge, and serverless architecture patterns.",
 concepts:["Function + handler","Triggers: API/S3/EventBridge","API Gateway REST","Cold starts","Layers & env vars","IAM execution role","Step Functions","SAM / Serverless Framework"],
 steps:[["First function","Python/Node handler(event, context), test in console, check CloudWatch logs."],
 ["HTTP API","API Gateway route GET /hello → Lambda → JSON response. Deploy stage, get public URL."],
 ["Event triggers","S3 upload triggers Lambda to resize image / process CSV. EventBridge schedules cron-like jobs."],
 ["Limits & cost","15 min max, pay per request + duration. Free tier 1M requests/month. Great for APIs and automation."]],
 cmds:[["aws lambda list-functions","List functions"],["aws lambda invoke --function-name hello out.json","Invoke function"],["sam deploy --guided","Deploy serverless app"]],
 qa:[["What is a cold start?","First invocation after idle must start a container — extra latency. Mitigate with provisioned concurrency or smaller packages."],
 ["Lambda vs EC2?","Lambda: event-driven, auto-scale to zero, no server management, 15-min limit. EC2: full control, long-running, you patch it."]],
 task:"Build a Lambda + API Gateway endpoint that returns your name and current time as JSON."},

{id:"aws-containers",cat:"aws",tile:"EKS",title:"AWS ECS, EKS & ECR",level:"Advanced",time:"1 week",
 desc:"Containers on AWS: ECR registry, ECS with Fargate (serverless) and EKS managed Kubernetes — choose the right one.",
 concepts:["ECR image registry","ECS task & service","Fargate vs EC2 launch","EKS managed K8s","Task definitions","ALB target groups","IRSA pod IAM roles","Auto scaling services"],
 steps:[["Push to ECR","aws ecr create-repository, docker tag + push with login token. Private, IAM-controlled registry."],
 ["ECS Fargate service","Task definition (image, CPU, memory, port) → service keeps N tasks behind an ALB. No servers to manage."],
 ["EKS cluster","Managed control plane; worker nodes or Fargate. kubectl works exactly like your local K8s."],
 ["Choose wisely","ECS Fargate = simplest AWS-native. EKS = portable Kubernetes, richer ecosystem, more complexity."]],
 cmds:[["aws ecr create-repository --repository-name myapp","Create ECR repo"],["aws ecs list-clusters","ECS clusters"],["aws eks update-kubeconfig --name mycluster","Connect kubectl to EKS"],["kubectl get nodes","EKS worker nodes"]],
 qa:[["ECS vs EKS?","ECS is AWS-proprietary, simpler. EKS is standard Kubernetes — portable skills and tools, steeper learning curve."],
 ["What is Fargate?","Serverless compute for containers: you define CPU/memory per task, AWS runs it — no EC2 patching or scaling."]],
 task:"Deploy your Docker image to ECS Fargate behind an Application Load Balancer and open the ALB URL."},

{id:"aws-ha",cat:"aws",tile:"ALB",title:"AWS ALB, Auto Scaling & Route 53",level:"Intermediate",time:"4–5 days",
 desc:"Highly available architecture: load balancers, auto scaling groups across AZs, health checks and DNS routing policies.",
 concepts:["ALB vs NLB","Target groups & health checks","Launch templates","Auto Scaling Groups","Scaling policies CPU/requests","Route 53 records","Routing: weighted/latency/failover","CloudFront CDN"],
 steps:[["Load balancer","ALB in public subnets, target group points to app port, health check /health every 30s."],
 ["Auto Scaling","ASG min 2, desired 2, max 6 across 2 AZs. Scale out at CPU > 60%, replace unhealthy instances automatically."],
 ["DNS with Route 53","A/alias record domain → ALB. Failover routing to a static S3 page if primary dies."],
 ["CDN","CloudFront caches content near users worldwide, HTTPS with ACM certificate."]],
 cmds:[["aws elbv2 describe-load-balancers","List ALBs"],["aws autoscaling describe-auto-scaling-groups","List ASGs"],["aws route53 list-hosted-zones","DNS zones"]],
 qa:[["ALB vs NLB?","ALB: Layer 7 HTTP, path/host routing, for web apps. NLB: Layer 4 TCP/UDP, ultra-low latency, static IP."],
 ["How does ASG heal failures?","Health checks mark instance unhealthy → ASG terminates it and launches a fresh one from the launch template."]],
 task:"Create ALB + ASG (min 2) serving nginx; terminate one instance and watch a replacement launch."},

{id:"aws-devops",cat:"aws",tile:"CD",title:"AWS DevOps: CloudWatch, CodePipeline, CloudFormation",level:"Intermediate",time:"4–5 days",
 desc:"Monitor, log, alarm and deploy on AWS natively. CloudWatch metrics/logs, CodeBuild/CodeDeploy/CodePipeline, CloudFormation IaC.",
 concepts:["CloudWatch metrics & alarms","Log groups & insights","SNS notifications","CodeCommit/CodeBuild","CodeDeploy blue-green","CodePipeline stages","CloudFormation stacks","Systems Manager"],
 steps:[["Monitoring","CloudWatch dashboards for EC2 CPU, ALB requests, Lambda errors. Alarm → SNS email/Slack."],
 ["Central logs","CloudWatch agent ships app logs; Logs Insights queries search errors across servers."],
 ["Native CI/CD","CodePipeline: source (GitHub) → CodeBuild (buildspec.yml) → CodeDeploy to EC2/ECS."],
 ["CloudFormation","YAML template = stack of resources. Change sets preview, drift detection, rollback on failure."]],
 cmds:[["aws cloudwatch describe-alarms","List alarms"],["aws logs tail /aws/lambda/hello --follow","Tail Lambda logs"],["aws cloudformation deploy --template-file t.yaml --stack-name app","Deploy stack"]],
 qa:[["CloudFormation vs Terraform on AWS?","CloudFormation is AWS-native, state managed by AWS, no extra tooling. Terraform is multi-cloud with richer ecosystem — most DevOps jobs ask Terraform."],
 ["How do you alert on high CPU?","CloudWatch alarm CPUUtilization > 80% for 5 minutes → SNS topic → email/Slack notification."]],
 task:"Create a CloudWatch alarm for EC2 CPU > 70% that emails you, then stress the CPU to trigger it."}
];

/* ===== AZURE ===== */
TOPICS.push(
{id:"azure-core",cat:"azure",tile:"VM",title:"Azure Core: VMs, VNet & Resource Groups",level:"Beginner",time:"1 week",
 desc:"Azure foundations: subscriptions, resource groups, virtual machines, virtual networks, NSGs and Azure CLI.",
 concepts:["Subscription & resource group","Azure VM sizes","VNet & subnets","NSG firewall rules","Public IP & Bastion","Availability Zones/Sets","Managed disks","Azure CLI & Portal"],
 steps:[["Understand hierarchy","Management group → subscription → resource group → resources. Resource group = folder for one app, delete together."],
 ["Create a VM","Ubuntu image, size B2s, SSH key, NSG allows 22/80. Connect: ssh azureuser@public-ip."],
 ["Build a VNet","Address space 10.0.0.0/16, subnets for web/app/db, NSG per subnet, private DB subnet."],
 ["Use Azure CLI","az login, az group create, az vm create — script everything, portal only for learning."]],
 cmds:[["az login","Sign in to Azure"],["az group create -n rg-app -l centralindia","Create resource group"],["az vm list -o table","List VMs"],["az vm start -g rg-app -n myvm","Start a VM"]],
 qa:[["Resource group vs subscription?","Subscription is billing/access boundary. Resource group organises resources of one app inside a subscription."],
 ["NSG vs Azure Firewall?","NSG: basic allow/deny rules on subnet/NIC. Azure Firewall: managed, central, FQDN filtering for enterprise networks."]],
 task:"Create resource group rg-learning in Central India, launch an Ubuntu VM, install nginx, open the page, then delete the group."},

{id:"azure-storage",cat:"azure",tile:"BL",title:"Azure Blob Storage & Files",level:"Beginner",time:"2–3 days",
 desc:"Object storage on Azure: storage accounts, blob containers, access tiers, SAS tokens, Azure Files and static websites.",
 concepts:["Storage account","Blob containers","Hot/Cool/Archive tiers","SAS tokens","Access keys vs Entra ID","Azure Files SMB/NFS","Static website hosting","Lifecycle management"],
 steps:[["Storage account first","Globally unique name, LRS/GRS replication, then containers (like S3 buckets) hold blobs."],
 ["Access tiers","Hot for daily use, Cool for backups, Archive cheapest for rarely-read data (rehydration takes hours)."],
 ["Share safely","SAS token = time-limited URL permission. Never share account keys in code; use managed identity."],
 ["Static website","Enable static website on storage account, upload index.html to $web container."]],
 cmds:[["az storage account create -n mystorage -g rg-app -l centralindia","Create storage account"],["az storage blob upload -f index.html -c '$web' -n index.html","Upload blob"],["az storage container list --account-name mystorage","List containers"]],
 qa:[["Blob vs File vs Queue vs Table storage?","Blob: objects/files. Files: SMB shared drive. Queue: messages. Table: NoSQL key-value. All inside one storage account."],
 ["LRS vs GRS?","LRS copies within one region (3 copies). GRS also copies to a paired region for disaster recovery."]],
 task:"Host this learning hub as an Azure Storage static website and compare its URL with S3 and GitHub Pages."},

{id:"azure-iam",cat:"azure",tile:"ID",title:"Microsoft Entra ID, RBAC & Policy",level:"Intermediate",time:"3–4 days",
 desc:"Identity and governance on Azure: Entra ID (Azure AD), RBAC roles, managed identities, Azure Policy and Key Vault.",
 concepts:["Entra ID users/groups","RBAC: Owner/Contributor/Reader","Custom roles","Managed identity","Conditional Access & MFA","Azure Policy","Key Vault secrets","Management groups"],
 steps:[["RBAC basics","Assign roles at subscription/resource-group/resource scope. Contributor can manage but not grant access; Owner can do all."],
 ["Managed identity","VM/App gets an identity — code accesses Key Vault/SQL with no passwords stored anywhere."],
 ["Key Vault","Store secrets, certificates, keys centrally. Apps fetch at runtime via managed identity."],
 ["Governance","Azure Policy: deny public IPs, allow only Central India region, require tags — enforced automatically."]],
 cmds:[["az role assignment list --assignee user@company.com","User's roles"],["az keyvault secret set --vault-name myvault -n dbpass --value '***'","Store secret"],["az policy assignment list","Active policies"]],
 qa:[["Authentication vs authorization?","Authentication: who are you (Entra ID login, MFA). Authorization: what can you do (RBAC role assignments)."],
 ["System vs user-assigned managed identity?","System-assigned lives and dies with one resource. User-assigned is separate and can be shared by many resources."]],
 task:"Create a custom role that can only start/stop VMs, assign it to a test user, verify other actions are denied."},

{id:"azure-db",cat:"azure",tile:"SQL",title:"Azure SQL, Cosmos DB & Cache",level:"Intermediate",time:"3–4 days",
 desc:"Managed data services: Azure SQL Database, Cosmos DB global NoSQL, Azure Database for PostgreSQL/MySQL and Redis cache.",
 concepts:["Azure SQL Database","DTU vs vCore models","Elastic pools","Cosmos DB partition key","Consistency levels","Geo-replication","Azure Cache for Redis","Automated backups"],
 steps:[["Azure SQL","Create server + database, firewall rule for your IP, connect with SSMS/Azure Data Studio."],
 ["Cosmos DB","Multi-model NoSQL, global distribution, partition key choice decides performance and cost (RU/s)."],
 ["Open-source DBs","Azure Database for PostgreSQL Flexible Server — managed backups, HA, scaling."],
 ["Redis cache","Cache hot data in memory, cut DB load and latency for web apps."]],
 cmds:[["az sql server create -n myserver -g rg-app -l centralindia -u admin","Create SQL server"],["az cosmosdb list -o table","List Cosmos accounts"],["az redis list -o table","Redis caches"]],
 qa:[["Azure SQL vs SQL Server on VM?","Azure SQL is PaaS: patching, backup, HA managed. VM gives full control but you manage everything."],
 ["What is a Cosmos DB RU?","Request Unit = throughput currency. You provision RU/s; queries cost RUs based on size and complexity."]],
 task:"Create Azure SQL free database, connect from your laptop, create a table and insert 5 rows."},

{id:"azure-app",cat:"azure",tile:"FN",title:"Azure App Service & Functions",level:"Beginner",time:"3 days",
 desc:"Host web apps and serverless functions without managing servers. Deployment slots, scaling, triggers and bindings.",
 concepts:["App Service plans","Deployment slots staging/prod","Azure Functions triggers","Consumption vs Premium plan","Application settings","Custom domains & SSL","Easy Auth","Durable Functions"],
 steps:[["Deploy a web app","Create App Service (Linux, Node/Java/Python), deploy from GitHub — every push redeploys."],
 ["Slots for safe release","Deploy to staging slot, test, swap to production instantly. Swap back to rollback."],
 ["Functions serverless","HTTP/timer/queue triggers, pay per execution on Consumption plan, scale to zero."],
 ["Config & secrets","App settings become env vars; reference Key Vault secrets instead of plain values."]],
 cmds:[["az webapp up --name myapp --runtime 'NODE:20-lts'","Deploy web app fast"],["az functionapp list -o table","List function apps"],["az webapp deployment slot swap -g rg-app -n myapp --slot staging","Swap slots"]],
 qa:[["App Service vs Functions?","App Service: always-on web apps/APIs. Functions: event-driven snippets, scale to zero, per-execution billing."],
 ["What is a deployment slot swap?","Staging and production exchange places after warm-up — zero-downtime release and instant rollback."]],
 task:"Deploy a small Node/Python API to App Service with a staging slot, then swap it to production."},

{id:"azure-aks",cat:"azure",tile:"AKS",title:"AKS & Azure Container Apps",level:"Advanced",time:"1 week",
 desc:"Kubernetes on Azure: AKS clusters, Azure Container Registry, Container Apps serverless containers and ingress with AGIC.",
 concepts:["AKS node pools","ACR registry","Container Apps & revisions","Ingress / AGIC","Workload identity","Azure CNI networking","Cluster autoscaler","Helm on AKS"],
 steps:[["Create AKS","az aks create with 2 nodes, get credentials, kubectl works like any Kubernetes."],
 ["Push images to ACR","az acr build or docker push; AKS pulls with managed identity — no imagePullSecrets."],
 ["Container Apps alternative","Serverless containers with revisions and traffic splitting — simpler than AKS for microservices."],
 ["Scale & observe","Cluster autoscaler adds nodes, HPA scales pods, Container Insights sends logs to Log Analytics."]],
 cmds:[["az aks create -g rg-app -n myaks --node-count 2 --generate-ssh-keys","Create AKS cluster"],["az aks get-credentials -g rg-app -n myaks","Connect kubectl"],["az acr create -g rg-app -n myregistry --sku Basic","Create registry"],["kubectl get nodes","AKS nodes"]],
 qa:[["AKS vs Container Apps?","AKS: full Kubernetes control. Container Apps: serverless, opinionated, less ops — great for HTTP microservices."],
 ["How does AKS pull from ACR securely?","Attach ACR to AKS (az aks update --attach-acr) — managed identity gets AcrPull role, no passwords."]],
 task:"Create AKS + ACR, push your app image, deploy with LoadBalancer service, open the external IP."},

{id:"azure-devops",cat:"azure",tile:"ADO",title:"Azure DevOps, Bicep & Monitor",level:"Intermediate",time:"4–5 days",
 desc:"Boards, Repos, Pipelines and Artifacts in Azure DevOps; Bicep/ARM infrastructure as code; Azure Monitor and Log Analytics.",
 concepts:["Azure Pipelines YAML","Service connections","Bicep vs ARM templates","Azure Monitor metrics","Log Analytics KQL","Application Insights","Alerts & action groups","Cost Management"],
 steps:[["Pipeline YAML","azure-pipelines.yml: trigger on main, build, test, publish artifact, deploy stage with approval."],
 ["Bicep IaC","Cleaner syntax over ARM JSON. az deployment group create -f main.bicep — what-if preview first."],
 ["Monitor everything","Azure Monitor metrics + Log Analytics; query logs with KQL: AzureDiagnostics | where Level == 'Error'."],
 ["Alerts & cost","Metric alerts → action group email/Teams. Budgets alert before the bill surprises you."]],
 cmds:[["az deployment group create -g rg-app -f main.bicep","Deploy Bicep"],["az deployment group what-if -g rg-app -f main.bicep","Preview changes"],["az monitor metrics list --resource <id> --metric 'Percentage CPU'","CPU metric"]],
 qa:[["Bicep vs Terraform on Azure?","Bicep is Azure-native, state managed by Azure. Terraform is multi-cloud — preferred when you work across AWS/Azure/GCP."],
 ["What is KQL?","Kusto Query Language for Log Analytics — pipe-based queries to search and aggregate logs/metrics."]],
 task:"Write a Bicep file that creates a storage account + App Service, deploy with what-if first."},

/* ===== GCP ===== */
{id:"gcp-core",cat:"gcp",tile:"GCE",title:"GCP Core: Compute Engine & VPC",level:"Beginner",time:"1 week",
 desc:"Google Cloud foundations: projects, Compute Engine VMs, VPC networks, firewall rules, regions/zones and gcloud CLI.",
 concepts:["Projects & billing","Compute Engine machine types","VPC global network","Subnets are regional","Firewall rules & tags","Preemptible/Spot VMs","Instance templates & MIG","gcloud CLI & Cloud Shell"],
 steps:[["Project first","Everything lives in a project. Enable APIs, set billing, use folders for organisation."],
 ["Create a VM","e2-micro free tier, Ubuntu, allow HTTP tag, SSH from browser or gcloud compute ssh."],
 ["Global VPC","One VPC spans all regions; subnets are regional. Firewall rules use network tags."],
 ["Managed instance groups","Template + MIG = auto-healing, auto-scaling fleet behind a load balancer."]],
 cmds:[["gcloud auth login","Sign in"],["gcloud compute instances list","List VMs"],["gcloud compute ssh myvm --zone=asia-south1-a","SSH to VM"],["gcloud config set project my-project","Set default project"]],
 qa:[["How is GCP VPC different from AWS?","GCP VPC is global (subnets regional). AWS VPC is regional (subnets per AZ)."],
 ["Spot VM use case?","Cheap spare capacity that Google can reclaim anytime — batch jobs, CI runners, fault-tolerant work."]],
 task:"Create an e2-micro VM in asia-south1 (Mumbai), install nginx, open the external IP page."},

{id:"gcp-storage",cat:"gcp",tile:"GCS",title:"Cloud Storage & Persistent Disk",level:"Beginner",time:"2–3 days",
 desc:"Google Cloud Storage buckets, storage classes, signed URLs, lifecycle rules and static website hosting.",
 concepts:["Buckets & objects","Standard/Nearline/Coldline/Archive","Uniform bucket-level access","Signed URLs","Lifecycle rules","Object versioning","Persistent Disk & snapshots","Filestore NFS"],
 steps:[["Create bucket","Globally unique name, location (asia-south1 or multi-region), storage class by access frequency."],
 ["Access control","Uniform access + IAM roles (Storage Object Viewer). Signed URL for temporary sharing."],
 ["Lifecycle","Auto-move objects to Nearline after 30d, Archive after 365d, delete old versions."],
 ["Static website","Upload index.html, make public or front with Cloud CDN + load balancer for HTTPS."]],
 cmds:[["gsutil ls","List buckets"],["gsutil cp index.html gs://my-bucket/","Upload object"],["gcloud storage buckets list","Buckets via gcloud"],["gsutil signurl -d 1h key.json gs://my-bucket/file.txt","Signed URL"]],
 qa:[["Nearline vs Coldline vs Archive?","Access frequency: Nearline monthly, Coldline quarterly, Archive yearly — cheaper storage, higher retrieval cost."],
 ["GCS vs Persistent Disk?","GCS is object storage via HTTP. Persistent Disk is block storage attached to VMs, with snapshots."]],
 task:"Create a bucket, upload this hub's files, enable website hosting, open the URL."},

{id:"gcp-iam",cat:"gcp",tile:"IAM",title:"GCP IAM & Service Accounts",level:"Intermediate",time:"3–4 days",
 desc:"Who can do what in Google Cloud: principals, roles (basic/predefined/custom), service accounts and organisation policies.",
 concepts:["Principals: user/group/service account","Basic vs predefined roles","Custom roles","Service account keys (avoid)","Workload Identity","IAM policy bindings","Organisation policy","Cloud Audit Logs"],
 steps:[["Role model","Grant roles, not permissions directly. Prefer predefined roles (roles/storage.objectViewer) over basic Editor/Owner."],
 ["Service accounts","Identity for apps/VMs. Attach to VM/GKE pod — no key files. Keys are a security risk; avoid downloading."],
 ["Least privilege","Grant at resource level where possible, review with IAM recommender, remove unused access."],
 ["Audit","Cloud Audit Logs record admin activity and data access — who did what, when."]],
 cmds:[["gcloud projects get-iam-policy my-project","Project IAM policy"],["gcloud iam service-accounts list","Service accounts"],["gcloud auth list","Active accounts"]],
 qa:[["Why avoid service account keys?","Key files never expire and leak easily. Use attached service accounts / Workload Identity with short-lived tokens."],
 ["Primitive vs predefined roles?","Primitive (Viewer/Editor/Owner) are broad and risky. Predefined roles are service-specific and least-privilege friendly."]],
 task:"Create a service account with only Storage Object Viewer on one bucket; test it cannot delete objects."},

{id:"gcp-db",cat:"gcp",tile:"SQL",title:"Cloud SQL, Firestore & BigQuery",level:"Intermediate",time:"3–4 days",
 desc:"Managed MySQL/PostgreSQL, Firestore NoSQL documents, BigQuery analytics warehouse and Memorystore Redis.",
 concepts:["Cloud SQL HA & replicas","Private IP connectivity","Firestore documents/collections","BigQuery datasets & SQL","Partitioning & clustering","Cloud Spanner global SQL","Memorystore Redis","Automated backups"],
 steps:[["Cloud SQL","PostgreSQL/MySQL instance, private IP in VPC, connect via Cloud SQL Auth Proxy securely."],
 ["Firestore","Document NoSQL for mobile/web apps, real-time listeners, scales automatically."],
 ["BigQuery","Serverless warehouse: load CSV, run SQL over GBs in seconds, pay per query scanned."],
 ["Choose right DB","Relational → Cloud SQL/Spanner. Documents → Firestore. Analytics → BigQuery. Cache → Memorystore."]],
 cmds:[["gcloud sql instances list","Cloud SQL instances"],["bq query --use_legacy_sql=false 'SELECT 1'","BigQuery query"],["gcloud firestore databases list","Firestore databases"]],
 qa:[["Cloud SQL vs Spanner?","Cloud SQL is regional managed MySQL/Postgres. Spanner is globally distributed, strongly consistent, expensive — for global scale."],
 ["Why partition BigQuery tables?","Queries scan only needed partitions (e.g. by date) — faster and much cheaper."]],
 task:"Load a public BigQuery dataset and run 3 SQL queries; note bytes processed for each."},

{id:"gcp-serverless",cat:"gcp",tile:"RUN",title:"Cloud Run & Cloud Functions",level:"Beginner",time:"3 days",
 desc:"Serverless containers with Cloud Run and event functions with Cloud Functions — deploy from source or image in minutes.",
 concepts:["Cloud Run services & revisions","Traffic splitting canary","Scale to zero","Cloud Functions triggers","Eventarc events","Artifact Registry","Concurrency & CPU settings","Custom domains"],
 steps:[["Deploy to Cloud Run","gcloud run deploy --image or --source . — get HTTPS URL, scales 0→1000 automatically."],
 ["Revisions & canary","Each deploy = revision. Send 10% traffic to new revision, then 100% when healthy."],
 ["Functions for events","Storage upload / Pub/Sub message triggers a function. Gen2 runs on Cloud Run underneath."],
 ["Images in Artifact Registry","Private Docker registry per region, IAM controlled, vulnerability scanning."]],
 cmds:[["gcloud run deploy myapp --image gcr.io/my-project/myapp --region asia-south1","Deploy Cloud Run"],["gcloud functions list","List functions"],["gcloud run services list","Cloud Run services"]],
 qa:[["Cloud Run vs GKE?","Cloud Run: serverless containers, zero cluster ops, scale to zero. GKE: full Kubernetes when you need control/custom networking."],
 ["Cloud Run vs Cloud Functions?","Run takes any container/language. Functions is single-function source with triggers — simpler for small event handlers."]],
 task:"Deploy a hello-world container to Cloud Run in asia-south1 and open its HTTPS URL."},

{id:"gcp-gke",cat:"gcp",tile:"GKE",title:"GKE — Google Kubernetes Engine",level:"Advanced",time:"1 week",
 desc:"The original managed Kubernetes. GKE Standard vs Autopilot, node pools, Workload Identity and Anthos concepts.",
 concepts:["GKE Standard vs Autopilot","Node pools & auto-upgrade","Workload Identity","VPC-native clusters","Ingress / Gateway API","Horizontal Pod Autoscaler","Binary Authorization","Config Sync GitOps"],
 steps:[["Create cluster","Autopilot = Google manages nodes, pay per pod. Standard = you manage node pools. Start with Autopilot."],
 ["Deploy app","kubectl apply deployment+service, or gcloud run-style: kubectl create deployment."],
 ["Workload Identity","Pods get GCP service account permissions without key files — secure access to GCS/SQL."],
 ["Operate","Auto-repair, auto-upgrade, surge upgrades. Monitor with Cloud Monitoring GKE dashboards."]],
 cmds:[["gcloud container clusters create-auto mycluster --region asia-south1","Create Autopilot cluster"],["gcloud container clusters get-credentials mycluster --region asia-south1","Connect kubectl"],["kubectl get pods -A","All pods"]],
 qa:[["Autopilot vs Standard?","Autopilot: Google manages nodes/security, pay for pod resources. Standard: full node control, needed for special hardware/daemons."],
 ["What is Workload Identity?","Maps Kubernetes service account → GCP service account, giving pods short-lived GCP credentials, no keys."]],
 task:"Create a GKE Autopilot cluster, deploy nginx with LoadBalancer, open external IP, delete cluster to save cost."},

{id:"gcp-devops",cat:"gcp",tile:"CB",title:"Cloud Build, Monitoring & Terraform on GCP",level:"Intermediate",time:"4–5 days",
 desc:"Native CI/CD with Cloud Build, Artifact Registry, Cloud Monitoring/Logging, alerting and IaC best practices on GCP.",
 concepts:["cloudbuild.yaml steps","Build triggers GitHub","Artifact Registry","Cloud Deploy pipelines","Cloud Monitoring dashboards","Log-based metrics & alerts","Error Reporting","SLO monitoring"],
 steps:[["Cloud Build","cloudbuild.yaml defines steps (docker build, push, kubectl apply). Trigger on GitHub push."],
 ["Cloud Deploy","Managed CD: promote release dev → staging → prod GKE/Cloud Run with approvals."],
 ["Monitoring & logging","Cloud Monitoring metrics, Logging explorer queries, alert policies to email/Slack/PagerDuty."],
 ["IaC","Terraform google provider or Deployment Manager; store state in GCS bucket with versioning."]],
 cmds:[["gcloud builds submit --tag asia-south1-docker.pkg.dev/my-project/repo/app","Build + push image"],["gcloud logging read 'severity>=ERROR' --limit 10","Read error logs"],["gcloud monitoring dashboards list","Dashboards"]],
 qa:[["Cloud Build vs Jenkins?","Cloud Build is serverless, YAML steps, deep GCP integration. Jenkins is self-hosted, plugin-rich, cloud-agnostic."],
 ["How do you alert on error logs?","Create log-based metric counting severity>=ERROR, then alert policy on that metric → notification channel."]],
 task:"Create a Cloud Build trigger on your GitHub repo that builds and pushes a Docker image on every push to main."}
);

/* ---------------- ROADMAP ---------------- */
const ROADMAP = [
 {phase:"Phase 1",title:"Foundations",weeks:"Week 1–2",filter:"devops",text:"Linux, Bash, Git & GitHub, networking basics. Everything else stands on this."},
 {phase:"Phase 2",title:"Containers",weeks:"Week 3",filter:"devops",text:"Docker images, Dockerfile, Compose, push to Docker Hub / ECR / ACR."},
 {phase:"Phase 3",title:"CI/CD",weeks:"Week 4",filter:"devops",text:"Jenkins + GitHub Actions, Maven, SonarQube quality gates, webhooks."},
 {phase:"Phase 4",title:"Kubernetes",weeks:"Week 5–6",filter:"devops",text:"Pods, Deployments, Services, Ingress, Helm, debugging with kubectl."},
 {phase:"Phase 5",title:"AWS Deep Dive",weeks:"Week 7–8",filter:"aws",text:"EC2, VPC, S3, IAM, RDS, Lambda, EKS, ALB + Auto Scaling, CloudWatch."},
 {phase:"Phase 6",title:"Azure + GCP",weeks:"Week 9–10",filter:"azure",text:"Map AWS skills to Azure (AKS, Entra ID, Bicep) and GCP (GKE, Cloud Run, BigQuery)."},
 {phase:"Phase 7",title:"IaC + Config",weeks:"Week 11",filter:"devops",text:"Terraform for all 3 clouds, Ansible for server configuration, remote state."},
 {phase:"Phase 8",title:"SRE + Projects",weeks:"Week 12",filter:"gcp",text:"Prometheus/Grafana, alerts, end-to-end project, interview quiz practice."}
];

/* ---------------- CLOUD COMPARISON ---------------- */
const COMPARE = [
 ["Virtual machines","EC2","Azure Virtual Machines","Compute Engine"],
 ["Object storage","S3","Blob Storage","Cloud Storage"],
 ["Managed Kubernetes","EKS","AKS","GKE"],
 ["Serverless functions","Lambda","Azure Functions","Cloud Functions"],
 ["Serverless containers","ECS Fargate / App Runner","Container Apps","Cloud Run"],
 ["Relational database","RDS / Aurora","Azure SQL / PostgreSQL Flexible","Cloud SQL / Spanner"],
 ["NoSQL database","DynamoDB","Cosmos DB","Firestore / Bigtable"],
 ["Data warehouse","Redshift","Synapse Analytics","BigQuery"],
 ["Identity & access","IAM","Microsoft Entra ID + RBAC","Cloud IAM"],
 ["Virtual network","VPC (regional)","VNet","VPC (global)"],
 ["Load balancer","ALB / NLB","Azure Load Balancer / App Gateway","Cloud Load Balancing"],
 ["DNS","Route 53","Azure DNS","Cloud DNS"],
 ["CDN","CloudFront","Azure Front Door / CDN","Cloud CDN"],
 ["Monitoring & logs","CloudWatch","Azure Monitor / Log Analytics","Cloud Monitoring / Logging"],
 ["CI/CD native","CodePipeline + CodeBuild","Azure DevOps Pipelines","Cloud Build + Cloud Deploy"],
 ["Infrastructure as Code","CloudFormation / CDK","ARM / Bicep","Deployment Manager"],
 ["Container registry","ECR","Azure Container Registry","Artifact Registry"],
 ["Secrets manager","Secrets Manager","Key Vault","Secret Manager"],
 ["Message queue","SQS","Service Bus / Storage Queue","Pub/Sub"],
 ["CLI","aws","az","gcloud"]
];

/* ---------------- QUIZ ---------------- */
const QUIZ = [
 {cat:"DevOps",q:"A Docker container exits immediately after starting. First command to debug?",
  opts:["docker ps","docker logs <container>","docker images","docker volume ls"],a:1,
  why:"docker logs shows the app's stdout/stderr — usually a crash, missing env var or wrong CMD. docker ps -a confirms the exit code."},
 {cat:"Kubernetes",q:"Your pod shows CrashLoopBackOff. What does it mean?",
  opts:["Node is out of disk","Container starts, crashes, K8s keeps restarting it with delay","Image is still downloading","Service has no endpoints"],a:1,
  why:"The container keeps crashing. Check kubectl logs <pod> --previous and kubectl describe pod for the error."},
 {cat:"AWS",q:"Which AWS service gives temporary credentials to an EC2 instance to access S3?",
  opts:["Access keys in code","IAM role attached to EC2","Root account","S3 bucket policy only"],a:1,
  why:"IAM instance role provides auto-rotated temporary credentials. Never hard-code access keys in code or on servers."},
 {cat:"AWS",q:"Private subnet servers need internet for updates but must not be reachable from outside. Use?",
  opts:["Internet Gateway","NAT Gateway","Elastic IP","Route 53"],a:1,
  why:"NAT Gateway allows outbound-only internet from private subnets. IGW would make them publicly reachable."},
 {cat:"Azure",q:"In Azure, what is the correct way for an App Service to read a Key Vault secret?",
  opts:["Store vault password in code","Managed identity + Key Vault reference","Public access on vault","Share admin account"],a:1,
  why:"Managed identity authenticates the app to Entra ID; Key Vault reference injects the secret as an app setting — no passwords stored."},
 {cat:"Azure",q:"AKS needs to pull images from Azure Container Registry. Best practice?",
  opts:["docker login in every pod","Attach ACR to AKS (AcrPull via managed identity)","Make registry public","Store admin password in YAML"],a:1,
  why:"az aks update --attach-acr grants the cluster's managed identity AcrPull — secure, no imagePullSecrets."},
 {cat:"GCP",q:"Which GCP service runs containers serverlessly and scales to zero?",
  opts:["Compute Engine","Cloud Run","GKE Standard","App Engine Flexible only"],a:1,
  why:"Cloud Run deploys any container, gives HTTPS URL, scales 0→1000, pay per request. Perfect for APIs and web apps."},
 {cat:"GCP",q:"GKE Autopilot vs Standard — key difference?",
  opts:["Autopilot has no Kubernetes","Autopilot: Google manages nodes, pay per pod","Standard is serverless","Autopilot only for Windows"],a:1,
  why:"Autopilot manages nodes, scaling and security; you pay for pod CPU/memory. Standard gives node-level control."},
 {cat:"Terraform",q:"Why store Terraform state remotely (e.g. S3 + DynamoDB lock)?",
  opts:["Faster apply","Team collaboration + locking prevents corruption","State is not needed","For billing"],a:1,
  why:"Remote state lets the team share one truth; locking stops two applies running together and corrupting state."},
 {cat:"CI/CD",q:"Best Docker image tag strategy for production deploys?",
  opts:["Always latest","Build number / git SHA per release","Random names","Date only"],a:1,
  why:"Immutable tags (build number or commit SHA) make rollback exact: redeploy the previous tag. 'latest' is unpredictable."},
 {cat:"Monitoring",q:"CPU is 95% and users report slowness. Which pair helps most?",
  opts:["Only logs","Prometheus metrics + Grafana dashboard, then logs for root cause","Restart everything blindly","Check DNS only"],a:1,
  why:"Metrics show when/what spiked; dashboards correlate CPU, memory, request rate. Logs then explain why."},
 {cat:"DevOps",q:"Git: you committed to main by mistake, not pushed yet. Safest fix?",
  opts:["git push --force","git reset --soft HEAD~1, then branch and commit","Delete the repo","git pull"],a:1,
  why:"Soft reset undoes the commit but keeps changes staged. Create a feature branch and commit there. Never force-push shared main."}
];

/* ---------------- CHEAT SHEET ---------------- */
const CHEATS = [
 {title:"Git",cmds:["git status","git checkout -b feature/x","git add . && git commit -m 'msg'","git push origin main","git pull --rebase origin main"]},
 {title:"Docker",cmds:["docker build -t app:v1 .","docker run -d -p 8080:80 app:v1","docker ps -a","docker logs -f app","docker compose up -d"]},
 {title:"Kubernetes",cmds:["kubectl get pods -A","kubectl apply -f k8s/","kubectl describe pod <pod>","kubectl logs -f <pod>","kubectl rollout undo deploy/app"]},
 {title:"Terraform",cmds:["terraform init","terraform plan","terraform apply","terraform destroy","terraform state list"]},
 {title:"AWS CLI",cmds:["aws sts get-caller-identity","aws ec2 describe-instances","aws s3 ls","aws s3 sync ./site s3://bucket","aws eks update-kubeconfig --name c"]},
 {title:"Azure CLI",cmds:["az login","az group list -o table","az vm list -o table","az aks get-credentials -g rg -n aks","az webapp list -o table"]},
 {title:"GCP CLI",cmds:["gcloud auth login","gcloud compute instances list","gcloud container clusters list","gcloud run deploy app --source .","gsutil ls"]},
 {title:"Linux",cmds:["systemctl status nginx","tail -f /var/log/syslog","df -h && free -h","ss -tulpn","chmod +x script.sh"]},
 {title:"Ansible + Jenkins",cmds:["ansible all -m ping -i hosts","ansible-playbook -i hosts site.yml","systemctl restart jenkins","mvn clean package","sonar-scanner -Dsonar.projectKey=app"]}
];

/* ---------------- PIPELINE SIMULATOR ---------------- */
const STAGES = [
 {tile:"Git",name:"Checkout",sub:"GitHub",log:"git clone https://github.com/Rutuja-Naik07/End-to-End-CICD-Pipeline.git\nChecked out branch main ✓"},
 {tile:"MVN",name:"Build",sub:"Maven",log:"mvn -B clean package -DskipTests\nBUILD SUCCESS — target/app.jar created ✓"},
 {tile:"SQ",name:"SonarQube",sub:"Quality scan",log:"sonar-scanner -Dsonar.projectKey=jenkins-cicd\nAnalysis successful — Quality Gate checked ✓"},
 {tile:"DK",name:"Docker",sub:"Build + push",log:"docker build -t rutujanaik/jenkins-demo-app:$BUILD_NUMBER .\ndocker push rutujanaik/jenkins-demo-app ✓"},
 {tile:"K8s",name:"Kubernetes",sub:"Deploy",log:"kubectl apply -f deployment.yaml -f service.yaml\ndeployment.apps/jenkins-demo-app configured ✓"},
 {tile:"☁",name:"Live",sub:"NodePort 30080",log:"kubectl rollout status deploy/jenkins-demo-app\nApp live → http://<NODE-IP>:30080/ 🎉"}
];

/* ---------------- TERMINAL ---------------- */
const TERM = {
 "help":"Available commands:\n  git status            docker ps            kubectl get pods\n  terraform plan        aws s3 ls            az vm list\n  gcloud compute instances list              helm list\n  whoami                clear                roadmap\nTip: use ↑ arrow for previous command.",
 "whoami":"rutuja — DevOps Engineer, Pune. AWS · Azure · GCP · Kubernetes · Jenkins · Terraform",
 "roadmap":"Phase 1 Linux+Git → 2 Docker → 3 CI/CD → 4 Kubernetes → 5 AWS → 6 Azure+GCP → 7 Terraform/Ansible → 8 SRE + Projects",
 "git status":"On branch main\nYour branch is up to date with 'origin/main'.\nnothing to commit, working tree clean",
 "docker ps":"CONTAINER ID   IMAGE                        STATUS         PORTS\n9f2a1c4b8e01   rutujanaik/jenkins-demo-app  Up 2 hours     0.0.0.0:8080->8080/tcp\na41d77c2f930   sonarqube:latest             Up 2 hours     0.0.0.0:9000->9000/tcp",
 "kubectl get pods":"NAME                                READY   STATUS    RESTARTS   AGE\njenkins-demo-app-7d9c8f6b5-x2k4p    1/1     Running   0          2h\njenkins-demo-app-7d9c8f6b5-m9q7z    1/1     Running   0          2h",
 "kubectl get svc":"NAME               TYPE       CLUSTER-IP     PORT(S)          AGE\njenkins-demo-app   NodePort   10.96.14.22    80:30080/TCP     2h",
 "terraform plan":"Plan: 3 to add, 0 to change, 0 to destroy.\n  + aws_instance.web\n  + aws_security_group.web_sg\n  + aws_s3_bucket.assets",
 "aws s3 ls":"2026-12-18 10:24:11 rutuja-learning-hub\n2026-12-19 09:02:47 rutuja-terraform-state",
 "aws ec2 describe-instances":"i-0a1b2c3d4e5f  t3.micro  running  ap-south-1a  jenkins-server",
 "az vm list":"Name       ResourceGroup    Location      PowerState\n---------  ---------------  ------------  ----------\nvm-web-01  rg-learning      centralindia  VM running",
 "gcloud compute instances list":"NAME       ZONE           MACHINE_TYPE  STATUS\nvm-web-01  asia-south1-a  e2-micro      RUNNING",
 "helm list":"NAME    NAMESPACE  REVISION  STATUS    CHART\nmyapp   default    3         deployed  myapp-1.2.0",
 "docker images":"REPOSITORY                     TAG       SIZE\nrutujanaik/jenkins-demo-app    latest    212MB\nnginx                          alpine    43MB",
 "kubectl get nodes":"NAME           STATUS   ROLES           AGE   VERSION\nnode-1         Ready    control-plane   12d   v1.30.2\nnode-2         Ready    <none>          12d   v1.30.2"
};
const TRY_CMDS = ["help","git status","docker ps","kubectl get pods","terraform plan","aws s3 ls","az vm list","gcloud compute instances list"];

/* ---------------- STATE ---------------- */
const state = { filter:"all", query:"", done:new Set(), quizIdx:0, quizScore:0, quizAnswered:false };
const CAT_LABEL = {devops:"DevOps Tools", aws:"AWS", azure:"Azure", gcp:"GCP"};

let toastTimer = null;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
function copyText(text, msg){
  const done = () => toast(msg || ("Copied: " + text));
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else fallbackCopy(text, done);
}
function fallbackCopy(text, done){
  const ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); } catch(e){}
  ta.remove(); done();
}

/* ---------------- TOPICS GRID ---------------- */
function topicMatches(t){
  if (state.filter !== "all" && t.cat !== state.filter) return false;
  if (!state.query) return true;
  const hay = (t.title + " " + t.desc + " " + t.concepts.join(" ") + " " + CAT_LABEL[t.cat]).toLowerCase();
  return state.query.toLowerCase().split(/\s+/).every(w => hay.includes(w));
}
function renderTopics(){
  const grid = $("#topicGrid");
  const list = TOPICS.filter(topicMatches);
  if (!list.length){
    grid.innerHTML = '<div class="empty"><b>No topic found</b> for “' + esc(state.query) +
      '”.<br>Try: docker, kubernetes, s3, aks, gke, terraform…</div>';
    return;
  }
  grid.innerHTML = list.map(t => {
    const done = state.done.has(t.id);
    return '<article class="card">' +
      '<div class="card-top"><div class="tile ' + t.cat + '">' + esc(t.tile) + '</div>' +
      '<div><div class="cat-tag ' + t.cat + '">' + CAT_LABEL[t.cat] + '</div>' +
      '<h3>' + esc(t.title) + '</h3></div></div>' +
      '<p>' + esc(t.desc) + '</p>' +
      '<div class="card-meta"><span>◷ ' + esc(t.time) + '</span><span>◆ ' + esc(t.level) + '</span>' +
      '<span>' + t.concepts.length + ' concepts · ' + t.cmds.length + ' commands</span></div>' +
      '<div class="card-actions">' +
      '<button class="btn small" type="button" data-learn="' + t.id + '">Learn →</button>' +
      '<button class="done-btn' + (done ? " is-done" : "") + '" type="button" data-done="' + t.id + '" aria-pressed="' + done + '">' +
      (done ? "✓ Done" : "Mark done") + '</button></div></article>';
  }).join("");
}
function updateProgress(){
  const total = TOPICS.length, done = state.done.size;
  const pct = Math.round(done / total * 100);
  $("#progressPct").textContent = pct + "%";
  $("#progressRing").style.setProperty("--p", pct);
  $("#progressBar").style.width = pct + "%";
  $("#progressText").textContent = done + " of " + total + " topics done";
  $("#progressMsg").textContent =
    done === 0 ? "Start with Linux & Git — every DevOps journey begins there." :
    pct < 34 ? "Good start! Finish the DevOps tools track, then pick a cloud." :
    pct < 67 ? "Strong progress — now go deep in AWS, then map skills to Azure + GCP." :
    pct < 100 ? "Almost job-ready. Finish with SRE, projects and quiz practice." :
    "All topics done — you are interview-ready. Keep building projects! 🎉";
}
function toggleDone(id){
  if (state.done.has(id)) state.done.delete(id); else state.done.add(id);
  renderTopics(); updateProgress();
}

/* ---------------- LESSON MODAL ---------------- */
function openLesson(id){
  const t = TOPICS.find(x => x.id === id);
  if (!t) return;
  const done = state.done.has(t.id);
  $("#sheet").innerHTML =
    '<div class="sheet-head"><div class="tile ' + t.cat + '">' + esc(t.tile) + '</div>' +
    '<div><div class="cat-tag ' + t.cat + '">' + CAT_LABEL[t.cat] + ' · ' + esc(t.level) + ' · ' + esc(t.time) + '</div>' +
    '<h2 id="sheetTitle">' + esc(t.title) + '</h2><p>' + esc(t.desc) + '</p></div>' +
    '<button class="close-btn" type="button" id="sheetClose" aria-label="Close lesson">✕</button></div>' +

    '<h3>Key concepts to master</h3><div class="concepts">' +
    t.concepts.map(c => "<span>" + esc(c) + "</span>").join("") + "</div>" +

    '<h3>End-to-end learning steps</h3><ol class="lesson-steps">' +
    t.steps.map(s => "<li><b>" + esc(s[0]) + ".</b> " + esc(s[1]) + "</li>").join("") + "</ol>" +

    '<h3>Commands you must know <span style="color:var(--faint);font-size:13px">(tap copy)</span></h3>' +
    '<table class="cmd-table"><tbody>' +
    t.cmds.map(c => "<tr><td><code>" + esc(c[0]) + '</code></td><td>' + esc(c[1]) +
      ' <button class="copy-btn" type="button" data-copy="' + esc(c[0]) + '">Copy</button></td></tr>').join("") +
    "</tbody></table>" +

    '<h3>Interview questions</h3><div class="qa">' +
    t.qa.map(q => "<p><b>Q: " + esc(q[0]) + "</b><br>A: " + esc(q[1]) + "</p>").join("") + "</div>" +

    '<h3>Hands-on practice task</h3><div class="task-box"><b>Do it yourself:</b> ' + esc(t.task) + "</div>" +

    '<div class="sheet-actions">' +
    '<button class="btn" type="button" id="sheetDone">' + (done ? "✓ Completed — tap to undo" : "Mark this topic done") + "</button>" +
    '<button class="btn ghost" type="button" id="sheetNext">Next topic →</button></div>';

  $("#overlay").classList.add("open");
  document.body.style.overflow = "hidden";
  $("#sheet").scrollTop = 0;
  $("#sheetClose").addEventListener("click", closeLesson);
  $("#sheetDone").addEventListener("click", () => { toggleDone(t.id); openLesson(t.id); });
  $("#sheetNext").addEventListener("click", () => {
    const i = TOPICS.indexOf(t);
    openLesson(TOPICS[(i + 1) % TOPICS.length].id);
  });
  $$("[data-copy]", $("#sheet")).forEach(b =>
    b.addEventListener("click", () => copyText(b.getAttribute("data-copy"))));
}
function closeLesson(){
  $("#overlay").classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------------- ROADMAP / COMPARE / CHEAT ---------------- */
function renderRoadmap(){
  $("#roadmapList").innerHTML = ROADMAP.map(r =>
    '<button class="phase" type="button" data-phase-filter="' + r.filter + '">' +
    '<div class="phase-num">' + esc(r.phase).toUpperCase() + '</div><h3>' + esc(r.title) + "</h3>" +
    "<p>" + esc(r.text) + '</p><span class="weeks">' + esc(r.weeks) + "</span></button>").join("");
  $$("[data-phase-filter]").forEach(b => b.addEventListener("click", () => {
    setFilter(b.getAttribute("data-phase-filter"));
    document.getElementById("topics").scrollIntoView({behavior:"smooth"});
  }));
}
function renderCompare(){
  $("#compareBody").innerHTML = COMPARE.map(r =>
    "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td><td>" + esc(r[3]) + "</td></tr>").join("");
  $$("#compareBody tr").forEach(tr => tr.addEventListener("click", () => {
    $$("#compareBody tr").forEach(x => x.classList.remove("sel"));
    tr.classList.add("sel");
  }));
}
function renderCheats(){
  $("#cheatGrid").innerHTML = CHEATS.map(g =>
    '<div class="cheat"><h4>' + esc(g.title) + "</h4>" +
    g.cmds.map(c => '<div class="code-row"><code>' + esc(c) + '</code>' +
      '<button class="copy-btn" type="button" data-copy="' + esc(c) + '">Copy</button></div>').join("") +
    "</div>").join("");
  $$("#cheatGrid [data-copy]").forEach(b =>
    b.addEventListener("click", () => copyText(b.getAttribute("data-copy"))));
}
function setFilter(f){
  state.filter = f;
  $$(".filter-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-filter") === f));
  renderTopics();
}

/* ---------------- PIPELINE SIMULATOR ---------------- */
let pipeTimers = [];
function renderPipeline(){
  $("#pipeFlow").innerHTML = STAGES.map((s, i) =>
    '<div class="stage" id="stage-' + i + '"><div class="stage-node">' + esc(s.tile) + "</div>" +
    "<b>" + esc(s.name) + "</b><span>" + esc(s.sub) + "</span></div>").join("");
}
function resetPipeline(){
  pipeTimers.forEach(clearTimeout); pipeTimers = [];
  STAGES.forEach((s, i) => { const el = $("#stage-" + i); if (el) el.className = "stage"; });
  $("#pipeLog").textContent = "$ ready — press “Run pipeline” to start the build…";
  $("#pipeStatus").textContent = "Idle";
  $("#runPipeBtn").disabled = false;
}
function runPipeline(){
  resetPipeline();
  $("#runPipeBtn").disabled = true;
  const log = $("#pipeLog");
  log.textContent = "Pipeline started by Rutuja Naik — build #5";
  STAGES.forEach((s, i) => {
    pipeTimers.push(setTimeout(() => {
      $("#stage-" + i).classList.add("running");
      $("#pipeStatus").textContent = "Running: " + s.name + "…";
      log.textContent += "\n\n[Stage " + (i + 1) + "/" + STAGES.length + "] " + s.name;
    }, i * 1100));
    pipeTimers.push(setTimeout(() => {
      const el = $("#stage-" + i);
      el.classList.remove("running"); el.classList.add("done");
      log.textContent += "\n" + s.log;
      log.scrollTop = log.scrollHeight;
      if (i === STAGES.length - 1){
        $("#pipeStatus").textContent = "✓ SUCCESS — app is live";
        $("#runPipeBtn").disabled = false;
        toast("Pipeline SUCCESS — app live on NodePort 30080 🎉");
      }
    }, i * 1100 + 900));
  });
}

/* ---------------- TERMINAL ---------------- */
const termHistory = []; let termHistIdx = -1;
function termPrint(text, cls){
  const out = $("#termOut");
  const div = document.createElement("div");
  if (cls) div.className = cls;
  div.textContent = text;
  out.appendChild(div);
  out.scrollTop = out.scrollHeight;
}
function runTerm(raw){
  const cmd = raw.trim().replace(/\s+/g, " ");
  termPrint("$ " + cmd, "cmdline");
  if (!cmd) return;
  termHistory.unshift(cmd); termHistIdx = -1;
  const key = cmd.toLowerCase();
  if (key === "clear"){ $("#termOut").innerHTML = ""; return; }
  if (TERM[key]){ termPrint(TERM[key]); return; }
  const partial = Object.keys(TERM).find(k => key.startsWith(k.split(" ")[0]) && k.includes(key.split(" ")[1] || "\u0000"));
  termPrint("command not in practice set: " + cmd + "\nTry 'help' to see supported commands." +
    (partial ? "\nDid you mean: " + partial + " ?" : ""), "dim");
}
function initTerminal(){
  termPrint("LearnAndBuildWithRutuja practice terminal — type 'help' and press Enter.", "dim");
  termPrint("Sample output only, safe to experiment. Real commands work the same on your servers.", "dim");
  $("#tryRow").innerHTML = TRY_CMDS.map(c =>
    '<button class="try-chip" type="button" data-try="' + esc(c) + '">' + esc(c) + "</button>").join("");
  $$("[data-try]").forEach(b => b.addEventListener("click", () => runTerm(b.getAttribute("data-try"))));
  $("#termForm").addEventListener("submit", e => {
    e.preventDefault();
    const input = $("#termInput");
    runTerm(input.value); input.value = "";
  });
  $("#termInput").addEventListener("keydown", e => {
    if (e.key === "ArrowUp"){
      e.preventDefault();
      if (termHistIdx < termHistory.length - 1){ termHistIdx++; e.target.value = termHistory[termHistIdx]; }
    } else if (e.key === "ArrowDown"){
      e.preventDefault();
      if (termHistIdx > 0){ termHistIdx--; e.target.value = termHistory[termHistIdx]; }
      else { termHistIdx = -1; e.target.value = ""; }
    }
  });
}

/* ---------------- QUIZ ---------------- */
function renderQuiz(){
  const item = QUIZ[state.quizIdx];
  state.quizAnswered = false;
  $("#quizMeta").textContent = item.cat + " · Question " + (state.quizIdx + 1) + " of " + QUIZ.length;
  $("#quizScore").textContent = state.quizScore;
  $("#quizTotal").textContent = QUIZ.length;
  $("#quizBar").style.width = (state.quizIdx / QUIZ.length * 100) + "%";
  $("#quizQ").textContent = item.q;
  $("#quizFeed").className = "quiz-feed"; $("#quizFeed").innerHTML = "";
  $("#quizNext").style.display = "none";
  $("#quizOpts").innerHTML = item.opts.map((o, i) =>
    '<button class="opt" type="button" data-opt="' + i + '">' +
    String.fromCharCode(65 + i) + ". " + esc(o) + "</button>").join("");
  $$("#quizOpts .opt").forEach(b => b.addEventListener("click", () => answerQuiz(parseInt(b.getAttribute("data-opt"), 10))));
}
function answerQuiz(choice){
  if (state.quizAnswered) return;
  state.quizAnswered = true;
  const item = QUIZ[state.quizIdx];
  const correct = choice === item.a;
  if (correct) state.quizScore++;
  $$("#quizOpts .opt").forEach((b, i) => {
    b.disabled = true;
    if (i === item.a) b.classList.add("correct");
    else if (i === choice) b.classList.add("wrong");
  });
  $("#quizScore").textContent = state.quizScore;
  const feed = $("#quizFeed");
  feed.innerHTML = "<b>" + (correct ? "✓ Correct!" : "✗ Not quite.") + "</b> " + esc(item.why);
  feed.classList.add("show");
  const next = $("#quizNext");
  next.style.display = "";
  next.textContent = state.quizIdx === QUIZ.length - 1 ? "See final score →" : "Next question →";
}
function nextQuiz(){
  if (state.quizIdx < QUIZ.length - 1){ state.quizIdx++; renderQuiz(); return; }
  $("#quizBar").style.width = "100%";
  $("#quizMeta").textContent = "Quiz complete";
  const pct = Math.round(state.quizScore / QUIZ.length * 100);
  $("#quizQ").textContent = "Final score: " + state.quizScore + " / " + QUIZ.length + " (" + pct + "%) — " +
    (pct >= 80 ? "interview-ready! 🎉" : pct >= 50 ? "good base — revise the topics you missed." : "keep learning — open the topics above and retry.");
  $("#quizOpts").innerHTML = "";
  $("#quizFeed").className = "quiz-feed";
  $("#quizNext").style.display = "none";
}
function restartQuiz(){
  state.quizIdx = 0; state.quizScore = 0; renderQuiz();
}

/* ---------------- GITHUB PAGES: 3-FILE DOWNLOAD ----------------
   This page ships as one file for preview, but the buttons below split it
   into the exact GitHub Pages format: index.html + style.css + script.js */
function saveFile(name, content, type){
  const blob = new Blob([content], {type: type || "text/plain;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
function buildStyleCss(){
  const el = document.getElementById("app-style");
  if (!el) return null;
  return "/* LearnAndBuildWithRutuja — style.css\n" +
    "   Put this file in the ROOT of your GitHub repo, next to index.html */\n" +
    el.textContent.trim() + "\n";
}
function buildScriptJs(){
  const el = document.getElementById("app-script");
  if (!el) return null;
  return "/* LearnAndBuildWithRutuja — script.js\n" +
    "   Put this file in the ROOT of your GitHub repo, next to index.html */\n" +
    el.textContent.trim() + "\n";
}
function buildIndexHtml(){
  const styleEl = document.getElementById("app-style");
  const scriptEl = document.getElementById("app-script");
  if (!styleEl || !scriptEl) return null;
  const clone = document.documentElement.cloneNode(true);
  clone.setAttribute("data-theme", "dark");
  clone.removeAttribute("style");
  const cStyle = clone.querySelector("#app-style");
  const link = document.createElement("link");
  link.setAttribute("rel", "stylesheet");
  link.setAttribute("href", "style.css");
  cStyle.parentNode.replaceChild(link, cStyle);
  const cScript = clone.querySelector("#app-script");
  if (cScript) cScript.remove();
  const ext = document.createElement("script");
  ext.setAttribute("src", "script.js");
  clone.querySelector("body").appendChild(ext);
  /* reset runtime-rendered areas so script.js renders them fresh */
  ["#topicGrid","#roadmapList","#compareBody","#cheatGrid","#pipeFlow","#tryRow","#quizOpts","#termOut","#sheet"]
    .forEach(sel => { const n = clone.querySelector(sel); if (n) n.innerHTML = ""; });
  const setText = (sel, txt) => { const n = clone.querySelector(sel); if (n) n.textContent = txt; };
  setText("#progressPct", "0%");
  setText("#progressText", "0 of " + TOPICS.length + " topics done");
  setText("#progressMsg", "Start with Linux & Git — every DevOps journey begins there.");
  setText("#pipeLog", "$ ready — press “Run pipeline” to start the build…");
  setText("#pipeStatus", "Idle");
  setText("#quizQ", ""); setText("#quizScore", "0");
  setText("#linkPreview", "https://Rutuja-Naik07.github.io/learn-and-build-with-rutuja/");
  ["#progressBar","#quizBar"].forEach(sel => { const n = clone.querySelector(sel); if (n) n.removeAttribute("style"); });
  const ring = clone.querySelector("#progressRing"); if (ring) ring.removeAttribute("style");
  const overlay = clone.querySelector("#overlay"); if (overlay) overlay.classList.remove("open");
  const toastEl = clone.querySelector("#toast");
  if (toastEl){ toastEl.classList.remove("show"); toastEl.textContent = ""; }
  const search = clone.querySelector("#searchInput"); if (search) search.removeAttribute("value");
  const repo = clone.querySelector("#repoName"); if (repo) repo.setAttribute("value", "learn-and-build-with-rutuja");
  const runBtn = clone.querySelector("#runPipeBtn"); if (runBtn) runBtn.removeAttribute("disabled");
  const body = clone.querySelector("body"); if (body) body.removeAttribute("style");
  return "<!doctype html>\n<!-- LearnAndBuildWithRutuja — index.html\n" +
    "     GitHub Pages: keep index.html + style.css + script.js in repo ROOT,\n" +
    "     Settings > Pages > Deploy from a branch > main / (root) > Save -->\n" +
    clone.outerHTML + "\n";
}
function buildReadme(){
  return "# LearnAndBuildWithRutuja\n\n" +
  "Interactive end-to-end learning hub for **DevOps tools, AWS, Azure and GCP** — " +
  "built by **Rutuja Naik** (DevOps Engineer, Pune).\n\n" +
  "## Live site\n\n" +
  "https://Rutuja-Naik07.github.io/learn-and-build-with-rutuja/\n\n" +
  "## What is inside\n\n" +
  "- **34 learning topics** — DevOps tools (Linux, Git, Docker, Kubernetes, Jenkins, GitHub Actions, " +
  "Terraform, Ansible, SonarQube, Prometheus/Grafana, Nginx, CI/CD) and AWS, Azure, GCP services end to end\n" +
  "- Every topic: key concepts, step-by-step learning path, copy-ready commands, interview Q&A, hands-on task\n" +
  "- **CI/CD pipeline simulator** — GitHub -> Maven -> SonarQube -> Docker -> Kubernetes\n" +
  "- **12-week roadmap**, AWS vs Azure vs GCP comparison table\n" +
  "- **Practice terminal** with real DevOps/cloud commands\n" +
  "- **Interview quiz** with explanations + command cheat sheet\n" +
  "- Search, filters, progress tracking, dark/light theme, mobile responsive\n\n" +
  "## Project structure\n\n" +
  "```\nindex.html   Page structure (hero, topics, roadmap, terminal, quiz)\n" +
  "style.css    All design — dark/light theme, cards, responsive layout\n" +
  "script.js    All interactivity — lessons data, search, pipeline, terminal, quiz\n" +
  "README.md    This file\n```\n\n" +
  "## Run locally\n\nOpen `index.html` in any browser. No build step, no server needed.\n\n" +
  "## Publish on GitHub Pages\n\n" +
  "1. Create a public GitHub repo (e.g. `learn-and-build-with-rutuja`).\n" +
  "2. Upload `index.html`, `style.css`, `script.js` (and this `README.md`) to the repo **root**.\n" +
  "3. Repo **Settings -> Pages**.\n" +
  "4. Source: **Deploy from a branch** -> Branch: `main` -> Folder: `/ (root)`.\n" +
  "5. Click **Save** and wait 1-2 minutes.\n" +
  "6. Live link: `https://Rutuja-Naik07.github.io/learn-and-build-with-rutuja/`\n\n" +
  "Every push to `main` updates the live site automatically.\n\n" +
  "## Author\n\n**Rutuja Naik** — DevOps Engineer, Pune\n" +
  "GitHub: https://github.com/Rutuja-Naik07\n\n" +
  "Learn it. Build it. Deploy it.\n";
}
function downloadPart(part){
  const builders = {
    index:  ["index.html", buildIndexHtml, "text/html;charset=utf-8"],
    style:  ["style.css",  buildStyleCss,  "text/css;charset=utf-8"],
    script: ["script.js",  buildScriptJs,  "text/javascript;charset=utf-8"],
    readme: ["README.md",  buildReadme,    "text/markdown;charset=utf-8"]
  };
  const item = builders[part];
  if (!item) return;
  const content = item[1]();
  if (!content){
    toast("You are already on the 3-file GitHub Pages version — files are in your repo ✓");
    return;
  }
  saveFile(item[0], content, item[2]);
  toast("Downloaded " + item[0] + " — upload it to your repo root");
}
function repoLink(){
  const name = ($("#repoName").value || "learn-and-build-with-rutuja").trim()
    .replace(/\s+/g, "-").replace(/[^a-zA-Z0-9._-]/g, "") || "learn-and-build-with-rutuja";
  return "https://Rutuja-Naik07.github.io/" + name + "/";
}

/* ---------------- INIT ---------------- */
function init(){
  $("#statTopics").textContent = TOPICS.length;
  $("#statQuiz").textContent = QUIZ.length;
  renderTopics(); updateProgress();
  renderRoadmap(); renderCompare(); renderCheats();
  renderPipeline(); initTerminal(); renderQuiz();

  $$(".filter-btn").forEach(b =>
    b.addEventListener("click", () => setFilter(b.getAttribute("data-filter"))));

  $("#topicGrid").addEventListener("click", e => {
    const learn = e.target.closest("[data-learn]");
    const done = e.target.closest("[data-done]");
    if (learn) openLesson(learn.getAttribute("data-learn"));
    else if (done) toggleDone(done.getAttribute("data-done"));
  });

  const searchInput = $("#searchInput");
  searchInput.addEventListener("input", () => { state.query = searchInput.value.trim(); renderTopics(); });
  $("#searchForm").addEventListener("submit", e => {
    e.preventDefault();
    state.query = searchInput.value.trim(); renderTopics();
    document.getElementById("topics").scrollIntoView({behavior:"smooth"});
  });

  $("#overlay").addEventListener("click", e => { if (e.target.id === "overlay") closeLesson(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLesson(); });

  $("#runPipeBtn").addEventListener("click", runPipeline);
  $("#resetPipeBtn").addEventListener("click", resetPipeline);
  $("#quizNext").addEventListener("click", nextQuiz);
  $("#quizRestart").addEventListener("click", restartQuiz);

  $$("[data-download]").forEach(b =>
    b.addEventListener("click", () => downloadPart(b.getAttribute("data-download"))));
  $("#downloadAll").addEventListener("click", () => {
    downloadPart("index");
    setTimeout(() => downloadPart("style"), 450);
    setTimeout(() => downloadPart("script"), 900);
    setTimeout(() => downloadPart("readme"), 1350);
    toast("Downloading index.html + style.css + script.js + README.md…");
  });
  $("#repoName").addEventListener("input", () => { $("#linkPreview").textContent = repoLink(); });
  $("#copyLinkBtn").addEventListener("click", () => copyText(repoLink(), "GitHub Pages link copied ✓"));

  $("#themeBtn").addEventListener("click", () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
    html.setAttribute("data-theme", next);
    $("#themeBtn").textContent = next === "light" ? "☾" : "☀";
    toast(next === "light" ? "Light theme" : "Dark theme");
  });
}
document.addEventListener("DOMContentLoaded", init);
