# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Spring Boot 4.0.5 application using Java 17. The project is currently minimal with only the basic Spring Boot application structure.

## Technology Stack

- **Java**: 17
- **Spring Boot**: 4.0.5
- **Build Tool**: Maven (with Maven wrapper included)
- **Database**: MySQL (via `mysql-connector-j`)
- **Code Generation**: Lombok

## Development Commands

### Build and Run
```bash
# Build the project
./mvnw clean package

# Run the application (development mode with DevTools enabled)
./mvnw spring-boot:run

# Run tests
./mvnw test

# Run a specific test class
./mvnw test -Dtest=WarApplicationTests

# Compile only
./mvnw compile
```

### Maven Wrapper
The project includes Maven wrapper (`mvnw` and `mvnw.cmd`), so Maven doesn't need to be installed separately.

## Architecture Notes

- Main application class: `com.yves.war.WarApplication`
- Currently minimal structure - no controllers, services, or repositories implemented yet
- Lombok annotation processor is configured for both compile and test-compile phases
- Uses Spring Boot DevTools for hot reloading during development