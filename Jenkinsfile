pipeline {
    agent {
        docker { image 'node:24' } // Node.js 24 official Docker image
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/bevinsamraj/WebApp-Automation-Pipeline'
            }
        }

        stage('Build') {
            steps {
                sh 'npm install' // Install dependencies
            }
        }

        stage('Run App') {
            steps {
                sh 'node app.js &' // Run app in background
            }
        }
    }
}
