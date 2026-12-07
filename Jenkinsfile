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
                bat 'node --version'
                bat 'npm --version'
                bat 'docker --version'
                bat 'npm ci'
            }
        }

        stage('Build') {
            steps {
                bat 'npm run lint'
                bat 'npm run build'
                bat "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
            }
        }

        stage('Run') {
            steps {
                bat "docker rm -f ${IMAGE_NAME}-container || true"
                bat "docker run -d --name ${IMAGE_NAME}-container -p 8081:80 ${IMAGE_NAME}:${IMAGE_TAG}"
                bat 'sleep 3'
            }
        }

        stage('Smoke Test') {
            steps {
                bat '''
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
                bat "echo 'Rapport GymFlow ${TAG_NAME}' > rapport-${TAG_NAME}.txt"
                bat "docker images | grep gymflow > docker-images-log.txt"
                bat "docker logs ${IMAGE_NAME}-container > docker-run-log.txt 2>&1 || true"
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
            bat "docker rm -f ${IMAGE_NAME}-container || true"
            bat "docker rmi ${IMAGE_NAME}:${IMAGE_TAG} || true"
            echo "🧹 Cleanup terminé"
        }
        success { echo "🎉 Pipeline GymFlow réussi" }
        failure { echo "💥 Pipeline GymFlow échoué" }
    }
}