# Build stage — dependencies are cached separately from source so code edits rebuild fast.
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /build

COPY pom.xml .
RUN mvn -B dependency:go-offline

COPY src ./src
RUN mvn -B clean package -DskipTests

# Runtime stage
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

RUN addgroup -S enfos && adduser -S enfos -G enfos
COPY --from=build /build/target/reporting-api-1.0.0.jar app.jar
USER enfos

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
