pipeline {

    agent any

    stages {

        stage('Checkout') {

            steps {

                checkout scm

            }
        }


        stage('Backend Tests') {

            steps {

                script {

                    if (isUnix()) {

                        sh '''
                            cd backend

                            python -m pip install -r requirements.txt

                            pytest -q
                        '''

                    } else {

                        bat '''
                            cd backend

                            py -m pip install -r requirements.txt

                            py -m pytest -q
                        '''

                    }

                }

            }

        }


        stage('Frontend Build') {

            steps {

                script {

                    if (isUnix()) {

                        sh '''
                            cd frontend

                            npm install

                            npm run build
                        '''

                    } else {

                        bat '''
                            cd frontend

                            npm install

                            npm run build
                        '''

                    }

                }

            }

        }


        stage('Docker Build') {

            steps {

                script {

                    if (isUnix()) {

                        sh 'docker compose build'

                    } else {

                        bat 'docker compose build'

                    }

                }

            }

        }


        stage('Deploy') {

            steps {

                script {

                    if (isUnix()) {

                        sh 'docker compose up -d'

                    } else {

                        bat 'docker compose up -d'

                    }

                }

            }

        }

    }


    post {

        success {

            echo 'Smart Canteen CI/CD Pipeline Completed Successfully!'

        }

        failure {

            echo 'Pipeline Failed. Check Jenkins Console Output.'

        }

    }

}