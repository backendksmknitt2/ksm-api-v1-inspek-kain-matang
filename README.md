
# KSM Boilerplate Using Nestjs

Boilerplate / Starter Pack For Building REST API Service Using Typescript



## Features

- Database. Support TypeORM , Sequelize, Mongoose And Other ORM Libraries.
- Migration DB
- Docker Ready
- CLEAN Architecture
- Authentication - JWT Support
- Dot Env Configuration
- Message Broker Support (Kafka / RabbitMQ)
- Linter Support
- Cache Manager / Redis Support
- NodeJS V18.x or Later


## Documentation
This is an example of implementation of Clean Architecture in Go (Golang) projects.

Rule of Clean Architecture by Uncle Bob

- Independent of Frameworks. The architecture does not depend on the existence of some library of feature laden software. This allows you to use such frameworks as tools, rather than having to cram your system into their limited constraints.
- Testable. The business rules can be tested without the UI, Database, Web Server, or any other external element.
- Independent of UI. The UI can change easily, without changing the rest of the system. A Web UI could be replaced with a console UI, for example, without changing the business rules.
- Independent of Database. You can swap out Oracle or SQL Server, for Mongo, BigTable, CouchDB, or something else. Your business rules are not bound to the database.
- Independent of any external agency. In fact your business rules simply don’t know anything at all about the outside world.

This project has 4 Domain layer :

Models Layer
Repository Layer
Usecase Layer
Delivery Layer

![alt text](https://github.com/bxcodec/go-clean-arch/raw/master/clean-arch.png)


![alt text](https://camo.githubusercontent.com/742ec58435545e056e1959ca03318d0fa60a6b0025cd199bf1e089c11b38274d/68747470733a2f2f66756c6c737461636b726f79686f6d652e66696c65732e776f726470726573732e636f6d2f323031392f30332f636c65616e6172636869746563747572652e6a7067)



## Installation

```bash
  # clone this repo
  git clone git@github.com:knittotextile/ksm-api-v1-boilerplate.git
  # checkout to branch nestjs
  git checkout nestjs
  # edit .env file in config folder
  # install depedencies
  npm install
  # run server
  npm run start:dev
```
    
## File Structure

 ```bash
 ├───.husky
│   └───_
├───config              # Configuration Environment
│   └───env
├───docker              # Docker Configuration
│   └───certs
├───logs                # Log output file
├───src                 # Main folder
│   ├───common          # Only for common helper, constants, and entities / models
│   │   ├───constants
│   │   ├───entities
│   │   └───helper
│   ├───config          # Global variable for All Apps Configuration
│   ├───core            # Core Logic here
│   │   ├───auth
│   │   ├───compression
│   │   ├───crypto
│   │   ├───db
│   │   ├───hashing
│   │   ├───logger
│   │   ├───middleware
│   │   └───pagination
│   ├───feature          # Only for feature / modules
│   │   └───users        # Name of feature / module
│   │       ├───constants # local variables only
│   │       ├───dto       # Data Transfer Object Only
│   │       ├───entities  # Only for local entities
│   │       ├───repository # Database logic and method here
│   │       │   └───db
│   │       └───services   # Bussiness logic here
│   ├───shared             # Shared / Third Party Libraries goes here
│   │   ├───mailer
│   │   │   ├───email-templates
│   │   │   └───mailer-interfaces
│   │   └───message-broker
│   └───swagger
├───test                   # Unit Testing only
│   ├───e2e
│   ├───mock
│   └───unit
│       ├───authentication
│       ├───components
│       ├───config
│       └───core
│           └───guards
│               └───module
└───wiki
    ├───docs
    │   ├───contribution
    │   ├───environment
    │   ├───miscellaneous
    │   ├───modules
    │   └───trainings
    ├───images
    └───roadmaps
```
