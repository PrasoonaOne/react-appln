pipeline {
    agent any

    tools {
        nodejs 'Node20'
    }

    stages {

        stage('Clone') {
            steps {
                git 'https://github.com/PrasoonaOne/react-appln.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build React App') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t react-app .'
            }
        }

        stage('Stop Old Container') {
            steps {
                sh 'docker stop react-container || true'
                sh 'docker rm react-container || true'
            }
        }

        stage('Run New Container') {
            steps {
                sh 'docker run -d -p 3000:3000 --name react-container react-app'
            }
        }
    }
}