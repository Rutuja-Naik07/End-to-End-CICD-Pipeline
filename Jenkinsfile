// ============================================================
//  FAKT HE 3 CHANGE KAR (repo name / image name):
// ============================================================
def GIT_REPO     = 'https://github.com/Rutuja-Naik07/Jenkins-Code-Pipeline.git'
def GIT_BRANCH   = 'main'
def DOCKER_IMAGE = 'rutujanaik/jenkins-demo-app'
// ============================================================
//  Jenkins credentials IDs (Manage Jenkins > Credentials):
//    dockerhub-creds  -> Docker Hub username/password
//    kubeconfig       -> Kubernetes config file (Secret file)
//  SonarQube server name: SonarQube (Manage Jenkins > System)
// ============================================================

pipeline {
    agent any

    tools {
        maven 'Maven'
        jdk 'JDK17'
    }

    environment {
        IMAGE_TAG = "${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: GIT_BRANCH, url: GIT_REPO
            }
        }

        stage('Compile') {
            steps {
                sh 'mvn clean compile'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('SonarQube') {
                    sh 'mvn sonar:sonar -Dsonar.projectKey=jenkins-demo-app -Dsonar.projectName=jenkins-demo-app'
                }
            }
        }

        stage('Build & Test') {
            steps {
                sh 'mvn package'
            }
        }

        stage('Docker Build') {
            steps {
                sh "docker build -t ${DOCKER_IMAGE}:${IMAGE_TAG} -t ${DOCKER_IMAGE}:latest ."
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
                    sh 'echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin'
                    sh "docker push ${DOCKER_IMAGE}:${IMAGE_TAG}"
                    sh "docker push ${DOCKER_IMAGE}:latest"
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                withCredentials([file(credentialsId: 'kubeconfig', variable: 'KUBECONFIG_FILE')]) {
                    sh '''
                        export KUBECONFIG=$KUBECONFIG_FILE
                        sed -i "s|image: .*|image: ''' + DOCKER_IMAGE + ''':''' + '${BUILD_NUMBER}' + '''|" k8s/deployment.yaml
                        kubectl apply -f k8s/deployment.yaml
                        kubectl rollout status deployment/jenkins-demo-app --timeout=180s
                        kubectl get pods,svc
                    '''
                }
            }
        }
    }

    post {
        success {
            echo "✅ SUCCESS — UI bagh: http://<NODE-IP>:30080/"
        }
        failure {
            echo '❌ FAILED — varcha stage log check kar'
        }
    }
}
