pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                sh '''
                    docker run --rm \
                        -u "$(id -u):$(id -g)" \
                        -e npm_config_cache=/tmp/.npm \
                        -v "${WORKSPACE}:/app" \
                        -w /app \
                        node:24-alpine \
                        npm ci
                '''
            }
        }

        stage('Test') {
            steps {
                sh '''
                    docker run --rm \
                        -u "$(id -u):$(id -g)" \
                        -e npm_config_cache=/tmp/.npm \
                        -v "${WORKSPACE}:/app" \
                        -w /app \
                        node:24-alpine \
                        npm test
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api .'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    if docker ps -a --format '{{.Names}}' | grep -qx 'inventory-container'; then
                        docker rm -f inventory-container
                    fi

                    docker run -d \
                        --name inventory-container \
                        --restart unless-stopped \
                        -p 3000:3000 \
                        inventory-api
                '''
            }
        }
    }
}
