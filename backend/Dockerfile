# Etapa 1: compila o jar com o Maven Wrapper do projeto
FROM amazoncorretto:21-alpine AS build
WORKDIR /app
COPY .mvn .mvn
COPY mvnw pom.xml ./
RUN ./mvnw -q -B dependency:go-offline
COPY src src
# Os testes rodam na máquina de desenvolvimento; aqui não há banco para o teste de contexto.
RUN ./mvnw -q -B package -DskipTests

# Etapa 2: só o necessário para rodar
FROM amazoncorretto:21-alpine
WORKDIR /app
RUN addgroup -S app && adduser -S app -G app
USER app
COPY --from=build /app/target/*.jar app.jar
# Usa até 75% da memória do container para o heap
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75"
# O Vercel informa a porta em $PORT (server.port=${PORT:8080})
CMD ["java", "-jar", "app.jar"]
