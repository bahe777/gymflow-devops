pipeline {
    agent any

    environment {
        IMAGE_NAME = "gymflow"
        IMAGE_TAG  = "${env.BRANCH_NAME ?: 'latest'}"
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo "✅ Checkout de ${env.BRANCH_NAME ?: env.TAG_NAME}"
            }
        }

        stage('Setup') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'docker --version'
                sh 'npm ci'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run lint'
                sh 'npm run build'
                sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
            }
        }

        stage('Run') {
            steps {
                sh "docker rm -f ${IMAGE_NAME}-container || true"
                sh "docker run -d --name ${IMAGE_NAME}-container -p 8081:80 ${IMAGE_NAME}:${IMAGE_TAG}"
                sh 'sleep 3'
            }
        }

        stage('Smoke Test') {
            steps {
                sh '''
                    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8081)
                    echo "Code HTTP reçu : $HTTP_CODE"
                    if [ "$HTTP_CODE" -eq 200 ]; then
                        echo "✅ SMOKE TEST: PASSED"
                        exit 0
                    else
                        echo "❌ SMOKE TEST: FAILED (HTTP $HTTP_CODE)"
                        exit 1
                    fi
                '''
            }
        }

        stage('Archive Artifacts') {
            when { buildingTag() }
            steps {
                sh "echo 'Rapport GymFlow ${TAG_NAME}' > rapport-${TAG_NAME}.txt"
                sh "docker images | grep gymflow > docker-images-log.txt"
                sh "docker logs ${IMAGE_NAME}-container > docker-run-log.txt 2>&1 || true"
                archiveArtifacts artifacts: 'dist/**, rapport-*.txt, docker-images-log.txt, docker-run-log.txt', fingerprint: true
            }
        }

        stage('Parallel Runtimes') {
            when { branch 'dev' }
            parallel {
                stage('Build Node 18') {
                    steps { echo "Build parallèle Node 18"; sleep 2 }
                }
                stage('Build Node 20') {
                    steps { echo "Build parallèle Node 20"; sleep 2 }
                }
            }
        }
    }

    post {
        always {
            sh "docker rm -f ${IMAGE_NAME}-container || true"
            sh "docker rmi ${IMAGE_NAME}:${IMAGE_TAG} || true"
            echo "🧹 Cleanup terminé"
        }
        success { echo "🎉 Pipeline GymFlow réussi" }
        failure { echo "💥 Pipeline GymFlow échoué" }
    }
}