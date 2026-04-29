# /backend/Dockerfile

# ==========================================
# STAGE 1: Build the Java Application
# ==========================================
FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app

# Copy the pom.xml first to download dependencies (caches them to save time later)
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Copy your actual Java code and build the .jar file (skipping tests to speed it up)
COPY src ./src
RUN mvn clean package -DskipTests

# ==========================================
# STAGE 2: Run the Java Application
# ==========================================
FROM eclipse-temurin:21-jdk-alpine
WORKDIR /app

# Steal the finished .jar file from STAGE 1 and discard the heavy Maven tools
COPY --from=build /app/target/*.jar app.jar

# Expose the Spring Boot port
EXPOSE 8080

# Command to boot up Spring Boot
ENTRYPOINT ["java", "-jar", "app.jar"]