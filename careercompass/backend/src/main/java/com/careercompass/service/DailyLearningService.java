package com.careercompass.service;

import com.careercompass.entity.*;
import com.careercompass.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
public class DailyLearningService {

    private final DailyLearningPlanRepository planRepository;
    private final DailyLearningTaskRepository taskRepository;
    private final LearningStreakRepository streakRepository;
    private final WeeklyLearningReportRepository reportRepository;
    private final CareerDataService careerDataService;

    @Transactional
    public DailyLearningPlan generateOrGetDailyPlan(Long studentId, String careerId, String skillName) {
        if (studentId == null) studentId = 1L;
        if (careerId == null || !careerDataService.isValidCareerId(careerId)) {
            careerId = "full-stack-developer";
        }

        Optional<DailyLearningPlan> existing = planRepository.findFirstByStudentIdAndCareerIdOrderByCreatedAtDesc(studentId, careerId);
        if (existing.isPresent()) {
            return existing.get();
        }

        Map<String, Object> details = careerDataService.getCareerDetails(careerId);
        String title = (String) details.get("title");

        DailyLearningPlan plan = DailyLearningPlan.builder()
                .studentId(studentId)
                .careerId(careerId)
                .skillName(skillName != null ? skillName : title + " Core Skills")
                .currentProficiency(40)
                .targetProficiency(80)
                .planDate(LocalDate.now())
                .build();

        planRepository.save(plan);

        List<DailyLearningTask> tasks = createTasksForCareer(plan, careerId, title);
        taskRepository.saveAll(tasks);
        plan.setTasks(tasks);

        return plan;
    }

    @Transactional
    public Map<String, Object> markTaskComplete(Long taskId) {
        DailyLearningTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new IllegalArgumentException("Task not found with ID: " + taskId));

        task.setCompleted(true);
        taskRepository.save(task);

        DailyLearningPlan plan = task.getDailyLearningPlan();
        Long studentId = plan != null ? plan.getStudentId() : 1L;

        // Update streak
        LearningStreak streak = updateStreak(studentId);

        Map<String, Object> result = new HashMap<>();
        result.put("task", task);
        result.put("streak", streak);
        result.put("message", "Task completed! Your daily streak is now " + streak.getCurrentStreak() + " days!");
        return result;
    }

    @Transactional
    public LearningStreak updateStreak(Long studentId) {
        LearningStreak streak = streakRepository.findByStudentId(studentId)
                .orElseGet(() -> LearningStreak.builder()
                        .studentId(studentId)
                        .currentStreak(0)
                        .longestStreak(0)
                        .totalActiveDays(0)
                        .build());

        LocalDate today = LocalDate.now();
        if (streak.getLastActiveDate() == null) {
            streak.setCurrentStreak(1);
            streak.setLongestStreak(1);
            streak.setTotalActiveDays(1);
            streak.setLastActiveDate(today);
        } else if (streak.getLastActiveDate().equals(today.minusDays(1))) {
            streak.setCurrentStreak(streak.getCurrentStreak() + 1);
            if (streak.getCurrentStreak() > streak.getLongestStreak()) {
                streak.setLongestStreak(streak.getCurrentStreak());
            }
            streak.setTotalActiveDays(streak.getTotalActiveDays() + 1);
            streak.setLastActiveDate(today);
        } else if (!streak.getLastActiveDate().equals(today)) {
            streak.setCurrentStreak(1);
            streak.setTotalActiveDays(streak.getTotalActiveDays() + 1);
            streak.setLastActiveDate(today);
        }

        return streakRepository.save(streak);
    }

    public LearningStreak getStreak(Long studentId) {
        return streakRepository.findByStudentId(studentId)
                .orElseGet(() -> LearningStreak.builder()
                        .studentId(studentId)
                        .currentStreak(3)
                        .longestStreak(7)
                        .totalActiveDays(12)
                        .lastActiveDate(LocalDate.now())
                        .build());
    }

    public WeeklyLearningReport getWeeklyReport(Long studentId, String careerId) {
        Long finalStudentId = (studentId != null) ? studentId : 1L;
        String finalCareerId = (careerId != null && careerDataService.isValidCareerId(careerId)) ? careerId : "full-stack-developer";

        return reportRepository.findFirstByStudentIdAndCareerIdOrderByCreatedAtDesc(finalStudentId, finalCareerId)
                .orElseGet(() -> {
                    Map<String, Object> details = careerDataService.getCareerDetails(finalCareerId);
                    String title = (String) details.get("title");

                    return WeeklyLearningReport.builder()
                            .studentId(finalStudentId)
                            .careerId(finalCareerId)
                            .weekStartDate(LocalDate.now().minusDays(7))
                            .tasksCompleted(5)
                            .hoursSpent(8)
                            .consistencyPercentage(85)
                            .skillsPracticed(title + " Core Practice, Hands-on exercises, Code reviews")
                            .nextWeekGoals("Complete advanced modules and build portfolio project for " + title)
                            .build();
                });
    }

    private List<DailyLearningTask> createTasksForCareer(DailyLearningPlan plan, String cid, String title) {
        List<DailyLearningTask> tasks = new ArrayList<>();
        LocalDate today = LocalDate.now();

        switch (cid) {
            case "ai-ml-engineer":
                tasks.add(DailyLearningTask.builder().dayNumber(1).title("Day 1: Python Functions & Lambda Practice").practiceActivity("Write functions for matrix multiplication and data filtering.").estimatedMinutes(45).resourceUrl("https://docs.python.org/3/").expectedOutcome("Master Python syntax for ML data manipulation.").completed(false).taskDate(today.minusDays(2)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(2).title("Day 2: NumPy Arrays & Vectorized Math").practiceActivity("Create 2D arrays, compute dot products, and practice broadcasting.").estimatedMinutes(60).resourceUrl("https://numpy.org/doc/").expectedOutcome("Understand matrix operations for neural networks.").completed(false).taskDate(today.minusDays(1)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(3).title("Day 3: Pandas DataFrames & Data Cleaning").practiceActivity("Load CSV datasets, handle missing null values, and apply group-by aggregations.").estimatedMinutes(60).resourceUrl("https://pandas.pydata.org/docs/").expectedOutcome("Clean raw datasets for machine learning models.").completed(false).taskDate(today).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(4).title("Day 4: Data Visualization with Matplotlib & Seaborn").practiceActivity("Plot correlation heatmaps and distribution histograms.").estimatedMinutes(45).resourceUrl("https://seaborn.pydata.org/").expectedOutcome("Uncover dataset patterns through exploratory visualization.").completed(false).taskDate(today.plusDays(1)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(5).title("Day 5: Scikit-learn Linear & Logistic Regression").practiceActivity("Train classification models and compute accuracy metrics.").estimatedMinutes(75).resourceUrl("https://scikit-learn.org/stable/").expectedOutcome("Build supervised classification algorithms.").completed(false).taskDate(today.plusDays(2)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(6).title("Day 6: Model Evaluation & Hyperparameter Tuning").practiceActivity("Calculate Precision, Recall, ROC-AUC score, and GridSearch.").estimatedMinutes(60).resourceUrl("https://scikit-learn.org/stable/").expectedOutcome("Prevent model overfitting and optimize hyperparameters.").completed(false).taskDate(today.plusDays(3)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(7).title("Day 7: Mini ML Project: Customer Churn Prediction").practiceActivity("Build and evaluate end-to-end churn prediction model.").estimatedMinutes(90).resourceUrl("https://github.com/").expectedOutcome("Completed machine learning portfolio project.").completed(false).taskDate(today.plusDays(4)).dailyLearningPlan(plan).build());
                break;

            case "data-scientist":
                tasks.add(DailyLearningTask.builder().dayNumber(1).title("Day 1: Advanced SQL Joins & Subqueries").practiceActivity("Write INNER, LEFT, and FULL OUTER joins across customer tables.").estimatedMinutes(45).resourceUrl("https://dev.mysql.com/doc/").expectedOutcome("Extract multi-table datasets for business analysis.").completed(false).taskDate(today.minusDays(2)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(2).title("Day 2: SQL Window Functions (RANK, OVER)").practiceActivity("Calculate running totals and customer transaction ranks.").estimatedMinutes(60).resourceUrl("https://dev.mysql.com/doc/").expectedOutcome("Master complex analytical SQL queries.").completed(false).taskDate(today.minusDays(1)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(3).title("Day 3: Pandas Aggregations & Pivot Tables").practiceActivity("Aggregate sales transactions by region and product category.").estimatedMinutes(60).resourceUrl("https://pandas.pydata.org/docs/").expectedOutcome("Reshape complex tabular data for executive reporting.").completed(false).taskDate(today).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(4).title("Day 4: Hypothesis Testing & A/B Testing").practiceActivity("Calculate p-values, t-tests, and chi-square statistics.").estimatedMinutes(60).resourceUrl("https://scipy.org/").expectedOutcome("Validate statistical significance of product metrics.").completed(false).taskDate(today.plusDays(1)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(5).title("Day 5: Power BI / Tableau Dashboard Setup").practiceActivity("Import clean datasets and design executive KPI cards.").estimatedMinutes(75).resourceUrl("https://powerbi.microsoft.com/").expectedOutcome("Build interactive business intelligence dashboards.").completed(false).taskDate(today.plusDays(2)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(6).title("Day 6: Customer Segmentation with K-Means").practiceActivity("Cluster customers based on purchasing frequency.").estimatedMinutes(60).resourceUrl("https://scikit-learn.org/").expectedOutcome("Generate actionable customer personas for marketing.").completed(false).taskDate(today.plusDays(3)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(7).title("Day 7: E-commerce Sales Analytics Portfolio").practiceActivity("Publish GitHub notebook and Power BI dashboard writeup.").estimatedMinutes(90).resourceUrl("https://github.com/").expectedOutcome("Complete Data Science portfolio case study.").completed(false).taskDate(today.plusDays(4)).dailyLearningPlan(plan).build());
                break;

            case "cybersecurity-analyst":
                tasks.add(DailyLearningTask.builder().dayNumber(1).title("Day 1: Linux Permissions & SSH Management").practiceActivity("Configure chmod, chown, sudoers, and SSH keys.").estimatedMinutes(45).resourceUrl("https://www.linux.org/").expectedOutcome("Harden Linux server administration credentials.").completed(false).taskDate(today.minusDays(2)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(2).title("Day 2: TCP/IP Subnetting & Network Protocols").practiceActivity("Analyze IPv4 subnet masks, CIDR notation, and ARP traffic.").estimatedMinutes(60).resourceUrl("https://www.wireshark.org/").expectedOutcome("Understand network layer communications.").completed(false).taskDate(today.minusDays(1)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(3).title("Day 3: Packet Inspection with Wireshark").practiceActivity("Capture HTTP/DNS traffic and inspect unencrypted headers.").estimatedMinutes(60).resourceUrl("https://www.wireshark.org/").expectedOutcome("Detect abnormal packet payloads and port scans.").completed(false).taskDate(today).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(4).title("Day 4: Network Scanning with Nmap").practiceActivity("Scan target lab machines for open ports and service versions.").estimatedMinutes(45).resourceUrl("https://nmap.org/").expectedOutcome("Identify vulnerable network service entry points.").completed(false).taskDate(today.plusDays(1)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(5).title("Day 5: OWASP Top 10 Web Vulnerabilities").practiceActivity("Analyze SQL injection and Reflected XSS attack payloads.").estimatedMinutes(75).resourceUrl("https://owasp.org/").expectedOutcome("Identify web application security flaws.").completed(false).taskDate(today.plusDays(2)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(6).title("Day 6: Splunk SIEM Log Ingestion").practiceActivity("Ingest Windows Syslog files and configure security alerts.").estimatedMinutes(60).resourceUrl("https://www.splunk.com/").expectedOutcome("Monitor real-time security events in SOC environment.").completed(false).taskDate(today.plusDays(3)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(7).title("Day 7: Virtual SOC Incident Response Playbook").practiceActivity("Document containment steps for a simulated malware outbreak.").estimatedMinutes(90).resourceUrl("https://nist.gov/").expectedOutcome("Complete SOC Analyst incident response documentation.").completed(false).taskDate(today.plusDays(4)).dailyLearningPlan(plan).build());
                break;

            default: // full-stack-developer, cloud-engineer, java-backend-developer, ui-ux-designer, devops-engineer
                tasks.add(DailyLearningTask.builder().dayNumber(1).title("Day 1: Core Syntax & Language Fundamentals").practiceActivity("Write core methods, control structures, and class models.").estimatedMinutes(45).resourceUrl("https://docs.oracle.com/").expectedOutcome("Master foundational syntax.").completed(false).taskDate(today.minusDays(2)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(2).title("Day 2: Data Modeling & SQL Schema Design").practiceActivity("Design relational database tables and foreign key constraints.").estimatedMinutes(60).resourceUrl("https://dev.mysql.com/doc/").expectedOutcome("Structure clean normalized databases.").completed(false).taskDate(today.minusDays(1)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(3).title("Day 3: Building REST Controller Endpoints").practiceActivity("Implement GET, POST, PUT, DELETE REST API methods.").estimatedMinutes(60).resourceUrl("https://spring.io/projects/spring-boot").expectedOutcome("Create robust backend endpoints.").completed(false).taskDate(today).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(4).title("Day 4: Component Architecture & State Management").practiceActivity("Build dynamic user interface components with state hooks.").estimatedMinutes(60).resourceUrl("https://react.dev/").expectedOutcome("Build reactive frontend interfaces.").completed(false).taskDate(today.plusDays(1)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(5).title("Day 5: Full-Stack API Integration").practiceActivity("Connect frontend HTTP client to backend REST endpoints.").estimatedMinutes(75).resourceUrl("https://axios-http.com/").expectedOutcome("Achieve seamless full-stack data flow.").completed(false).taskDate(today.plusDays(2)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(6).title("Day 6: Authentication & Security Tokens").practiceActivity("Implement JWT token validation and route guards.").estimatedMinutes(60).resourceUrl("https://jwt.io/").expectedOutcome("Secure endpoints and user sessions.").completed(false).taskDate(today.plusDays(3)).dailyLearningPlan(plan).build());
                tasks.add(DailyLearningTask.builder().dayNumber(7).title("Day 7: Portfolio Application Deployment").practiceActivity("Containerize app with Docker and deploy to live cloud.").estimatedMinutes(90).resourceUrl("https://docs.docker.com/").expectedOutcome("Live deployed full-stack application.").completed(false).taskDate(today.plusDays(4)).dailyLearningPlan(plan).build());
                break;
        }

        return tasks;
    }
}
