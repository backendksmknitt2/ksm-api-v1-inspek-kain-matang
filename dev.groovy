def CABANG = [
    [
        name: "batujajar-development",
        ip: "192.168.40.200",
        credentialId: "833045ed-dfbe-4d79-88bf-163d07e268e7",
        appPath: "micro-service/api/api-ksm-v1-pengisian-oli"
    ]
]

pipeline {
    agent any
    stages {
        stage('checkout git') {
            steps {
                git branch: 'development',
                    credentialsId: '229f2e25-9ba8-417c-b190-88648461070a',
                    url: 'https://github.com/knittotextile/ksm-api-v1-pengisian-oli'
            }
        }
        stage('copy secret env file') {
            steps {
                script {
                  withCredentials([
                    file(
                      credentialsId: 'transfer-stock-secret-dev',
                      variable: 'mySecretEnvFile')
                  ]) {
                    // def read = readJSON file: 'config/env/data.json'
                    // def readContent = readFile 'config/env/.env'
                    // echo "${mySecretEnvFile}"
                    def readSecret = readFile(mySecretEnvFile)
                    def readEnv = readFile "config/env/.env"
                    // def readSecret = readFile 'config/env/test_secret.env'
                    writeFile file: 'config/env/.env', text: readEnv+"\r\n${readSecret}"
                    
                    // echo "Result :: ${readEnv}"
                    // sh 'ls -a $WORKSPACE/config/env'
                  }
                }
            }
        }
        // stage('Install npm dependencies') {
        //     steps {
        //         sh 'npm install --silent --ignore-scripts'
        //     }
        // }
        // stage('Build') {
            
        //     steps {
        //         sh 'npm run build'
        //     }
        // }
        stage('Compress') {
            steps {
                tar(
                    file: "${JOB_NAME}.tar.gz",
                    compress: true,
                    overwrite: true,
                    exclude: '.git',
                )
            }
        }
        stage('Deploy') {
            steps {
                script {
                    for (cabang in CABANG) {
                        withCredentials([sshUserPrivateKey(
                            credentialsId: cabang.credentialId,
                            keyFileVariable: "SSH_KEY",
                            usernameVariable: "SSH_USER",
                        )]) {
                            def remote = [: ]

                            remote.name = cabang.ip
                            remote.host = cabang.ip
                            remote.allowAnyHosts = true
                            remote.user = SSH_USER
                            remote.identityFile = SSH_KEY
                            remote.pty = true

                            stage("$cabang.name | remove existing compressed file") {
                                sshRemove remote: remote, path: "${JOB_NAME}.tar.gz", failOnError: false
                            }
                            stage("$cabang.name | copy compressed file") {
                                sshPut remote: remote, from: "${JOB_NAME}.tar.gz", into: '.'
                            }
                            stage("$cabang.name | ensure app folder exists") {
                                sshCommand remote: remote, command: "mkdir -p $cabang.appPath"
                            }
                            stage("$cabang.name | ensure ownership") {
                                sshCommand remote: remote, command: "sudo chown -R $SSH_USER $cabang.appPath", sudo: true
                            }
                            stage("$cabang.name | ensure permission") {
                                sshCommand remote: remote, command: "sudo chmod -R 777 $cabang.appPath", sudo: true
                            }
                            stage("$cabang.name | extract") {
                                sshCommand remote: remote, command: "tar --overwrite -xzf ${JOB_NAME}.tar.gz -C $cabang.appPath"
                                sshRemove remote: remote, path: "${JOB_NAME}.tar.gz", failOnError: false
                            }
                            stage("$cabang.name | restart app") {
                                //sshCommand remote: remote, command: "export NODE_ENV=dev && cd $cabang.appPath && pm2 restart ecosystem.config.js"
                                sshCommand remote: remote, command: "export NODE_ENV=dev && cd $cabang.appPath && docker compose -f ./docker/docker-compose.yml -p 'ksm-api-v1' up -d --build"
                            }
                        }
                    }
                }
            }
        }
    }
}