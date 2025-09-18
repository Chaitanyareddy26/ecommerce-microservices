# 🛒 E-Commerce Microservices Platform

A full-stack e-commerce platform built with **React, TypeScript, Spring Boot, Kafka, and AWS (optional)**.  
It demonstrates a realistic **microservices architecture** with event streaming, containerization, and cloud CI.

## Structure
```
ecommerce-microservices/
├─ frontend/                # React + TypeScript app (Vite)
├─ backend/
│  ├─ product-service/      # Spring Boot service (products API)
│  ├─ order-service/        # Spring Boot service (orders + Kafka producer)
│  ├─ inventory-service/    # (stub) Kafka consumer
│  └─ notification-service/ # (stub) Kafka consumer
├─ kafka/                   # Docker compose for Kafka/Zookeeper
└─ .github/workflows/ci.yml # Simple CI
```

## Quickstart
1) Start Kafka (optional at first):  
```bash
cd kafka && docker compose up -d
```

2) Run product-service (port 8081):  
```bash
cd backend/product-service
./mvnw spring-boot:run
```

3) Run order-service (port 8082):  
```bash
cd backend/order-service
./mvnw spring-boot:run
```

4) Run frontend (Vite dev server on 5173):  
```bash
cd frontend
npm install
npm run dev
```

## Notes
- The backend has minimal controllers to keep it small and push-ready.
- Kafka usage is demonstrated in `order-service` (producer). Consumers are stubs.
- Add AWS/Terraform/K8s later if desired.
