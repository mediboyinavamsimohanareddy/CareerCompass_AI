package com.careercompass.service;

import com.careercompass.dto.ResourceDTO;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class DocumentationSearchService {

    public List<ResourceDTO> searchOfficialDocumentation(String topic) {
        List<ResourceDTO> results = new ArrayList<>();
        if (topic == null || topic.trim().isEmpty()) {
            return results;
        }

        String t = topic.toLowerCase();

        if (t.contains("java") || t.contains("oops") || t.contains("oop")) {
            results.add(ResourceDTO.builder()
                    .title("Oracle Java Official Documentation")
                    .type("WEBSITE")
                    .publisher("Oracle Java Docs")
                    .url("https://dev.java/learn/")
                    .description("Official tutorials covering Java OOP, classes, inheritance, polymorphism, interfaces, and packages.")
                    .difficultyLevel("Official Reference")
                    .whyItSuits("Authoritative documentation for Java and Object-Oriented Programming.")
                    .isVerified(true)
                    .build());
        }

        if (t.contains("python")) {
            results.add(ResourceDTO.builder()
                    .title("Python 3 Official Documentation")
                    .type("WEBSITE")
                    .publisher("Python Software Foundation")
                    .url("https://docs.python.org/3/")
                    .description("Official standard library reference, language tutorial, and API documentation.")
                    .difficultyLevel("Official Reference")
                    .whyItSuits("Primary authority for Python language features.")
                    .isVerified(true)
                    .build());
        }

        if (t.contains("spring") || t.contains("boot")) {
            results.add(ResourceDTO.builder()
                    .title("Spring Boot 3 Reference Documentation")
                    .type("WEBSITE")
                    .publisher("Spring.io")
                    .url("https://docs.spring.io/spring-boot/docs/current/reference/htmlsingle/")
                    .description("Official reference guide for Spring Boot starters, REST controllers, JPA, and security.")
                    .difficultyLevel("Official Reference")
                    .whyItSuits("Essential reference guide for enterprise Spring developers.")
                    .isVerified(true)
                    .build());
        }

        if (t.contains("react")) {
            results.add(ResourceDTO.builder()
                    .title("React Official Documentation")
                    .type("WEBSITE")
                    .publisher("React.dev")
                    .url("https://react.dev/")
                    .description("Interactive tutorials and API reference for modern React functional components and hooks.")
                    .difficultyLevel("Official Reference")
                    .whyItSuits("Official interactive guide for React web development.")
                    .isVerified(true)
                    .build());
        }

        if (t.contains("machine learning") || t.contains("scikit") || t.contains("ml")) {
            results.add(ResourceDTO.builder()
                    .title("Scikit-learn Machine Learning in Python")
                    .type("WEBSITE")
                    .publisher("Scikit-Learn.org")
                    .url("https://scikit-learn.org/stable/")
                    .description("Official documentation for Python machine learning algorithms, classification, and data preprocessing.")
                    .difficultyLevel("Official Reference")
                    .whyItSuits("Industry-standard ML toolkit documentation.")
                    .isVerified(true)
                    .build());
        }

        if (t.contains("sql") || t.contains("mysql") || t.contains("dbms")) {
            results.add(ResourceDTO.builder()
                    .title("MySQL 8.0 Reference Manual")
                    .type("WEBSITE")
                    .publisher("Oracle MySQL")
                    .url("https://dev.mysql.com/doc/refman/8.0/en/")
                    .description("Official reference manual for SQL queries, window functions, indexes, and database architecture.")
                    .difficultyLevel("Official Reference")
                    .whyItSuits("Official documentation for relational databases.")
                    .isVerified(true)
                    .build());
        }

        if (t.contains("data analyst") || t.contains("power bi") || t.contains("tableau")) {
            results.add(ResourceDTO.builder()
                    .title("Microsoft Power BI Documentation")
                    .type("WEBSITE")
                    .publisher("Microsoft Docs")
                    .url("https://learn.microsoft.com/en-us/power-bi/")
                    .description("Official documentation for building interactive business intelligence dashboards and DAX metrics.")
                    .difficultyLevel("Official Reference")
                    .whyItSuits("Essential reference for data analysts and business intelligence.")
                    .isVerified(true)
                    .build());
        }

        if (t.contains("docker") || t.contains("container")) {
            results.add(ResourceDTO.builder()
                    .title("Docker Official Documentation")
                    .type("WEBSITE")
                    .publisher("Docker Inc.")
                    .url("https://docs.docker.com/")
                    .description("Official guide for containerization, Dockerfiles, and Docker Compose multi-container stacks.")
                    .difficultyLevel("Official Reference")
                    .whyItSuits("Primary authority on containerization.")
                    .isVerified(true)
                    .build());
        }

        return results;
    }
}
