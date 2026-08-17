pipeline {

    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out Smart Canteen project...'
                checkout scm
            }
        }

        stage('Backend Dependencies') {
            steps {
                bat '''
                    cd backend
                    python -m pip install -r requirements.txt
                '''
            }
        }

        stage('Backend Tests') {
            steps {
                bat '''
                    cd backend
                    python -m pytest -q
                '''
            }
        }

        stage('Frontend Dependencies') {
            steps {
                bat '''
                    cd frontend
                    npm install
                '''
            }
        }

        stage('Frontend Build') {
            steps {
                bat '''
                    cd frontend
                    npm run build
                '''
            }
        }

        stage('CI/CD Success') {
            steps {
                echo '========================================'
                echo 'SMART CANTEEN CI/CD PIPELINE SUCCESS'
                echo 'Backend tests passed'
                echo 'Frontend build completed'
                echo '========================================'
            }
        }
    }

    post {

        success {
            echo 'Smart Canteen pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}