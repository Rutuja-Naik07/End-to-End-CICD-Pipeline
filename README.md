# Jenkins Code Pipeline — Pipeline Playground UI

Full ready-to-run code. UI = interactive DevOps learning website
(GitHub → Jenkins → Maven → SonarQube → Docker → Kubernetes).

## Kay kay aahe zip madhe
- `Jenkinsfile` — Groovy pipeline (7 stages)
- `pom.xml` — Maven / Spring Boot 3, Java 17
- `src/main/java/com/rutuja/demo/DemoAppApplication.java` — app + `/health`
- `src/main/resources/static/index.html` — navin creative UI
- `Dockerfile`
- `k8s/deployment.yaml` — Deployment (2 replicas) + NodePort **30080**

## Use kasa karaycha
1. Zip extract kar, sagla code tuzya GitHub repo madhe push kar.
2. `Jenkinsfile` madhe fakt varche 3 change kar:
   - `GIT_REPO` — tuza repo URL
   - `GIT_BRANCH` — `main`
   - `DOCKER_IMAGE` — `rutujanaik/jenkins-demo-app` (tuza Docker Hub username)
3. Jenkins madhe credentials banav:
   - `dockerhub-creds` (Username + Password)
   - `kubeconfig` (Secret file)
   - SonarQube server name: `SonarQube`
   - Tools: Maven name `Maven`, JDK name `JDK17`
4. Jenkins job → Pipeline script from SCM → repo URL → **Build Now**
5. Build success zala ki UI disel: `http://<NODE-IP>:30080/`

> Note: `k8s/deployment.yaml` madhle image nav Jenkins build veli
> automatically `${DOCKER_IMAGE}:${BUILD_NUMBER}` ne replace hote.
