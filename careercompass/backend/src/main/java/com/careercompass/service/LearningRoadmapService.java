package com.careercompass.service;

import com.careercompass.dto.RoadmapGenerateRequestDTO;
import com.careercompass.dto.RoadmapResponseDTO;
import com.careercompass.entity.LearningRoadmap;
import com.careercompass.entity.RoadmapTask;
import com.careercompass.repository.LearningRoadmapRepository;
import com.careercompass.repository.RoadmapTaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class LearningRoadmapService {

    private final LearningRoadmapRepository roadmapRepository;
    private final RoadmapTaskRepository taskRepository;
    private final CareerDataService careerDataService;

    @Transactional
    public RoadmapResponseDTO generateRoadmap(RoadmapGenerateRequestDTO request) {
        Long studentId = request.getStudentId() != null ? request.getStudentId() : 1L;
        String careerId = request.getCareerId();

        if (careerId == null || careerId.trim().isEmpty()) {
            if (request.getTargetCareer() != null) {
                careerId = request.getTargetCareer().toLowerCase().replace(" ", "-").replace("/", "-");
            } else {
                careerId = "full-stack-developer";
            }
        }

        if (!careerDataService.isValidCareerId(careerId)) {
            careerId = "full-stack-developer";
        }

        return getRoadmapByStudentIdAndCareerId(studentId, careerId);
    }

    @Transactional
    public RoadmapResponseDTO getRoadmapByStudentIdAndCareerId(Long studentId, String careerId) {
        Long finalStudentId = (studentId != null) ? studentId : 1L;
        String finalCareerId = (careerId != null && careerDataService.isValidCareerId(careerId)) ? careerId.toLowerCase().trim() : "full-stack-developer";

        // Find or create in MySQL database specifically by studentId AND targetCareer
        LearningRoadmap roadmap = roadmapRepository.findFirstByStudentIdAndTargetCareerOrderByCreatedAtDesc(finalStudentId, finalCareerId)
                .orElseGet(() -> createNewRoadmapInDatabase(finalStudentId, finalCareerId));

        return buildResponseDTO(roadmap, finalCareerId);
    }

    @Transactional
    public RoadmapResponseDTO resetRoadmapProgress(Long studentId, String careerId) {
        Long finalStudentId = (studentId != null) ? studentId : 1L;
        String finalCareerId = (careerId != null && careerDataService.isValidCareerId(careerId)) ? careerId.toLowerCase().trim() : "full-stack-developer";

        LearningRoadmap roadmap = roadmapRepository.findFirstByStudentIdAndTargetCareerOrderByCreatedAtDesc(finalStudentId, finalCareerId)
                .orElseGet(() -> createNewRoadmapInDatabase(finalStudentId, finalCareerId));

        if (roadmap.getTasks() != null) {
            for (RoadmapTask t : roadmap.getTasks()) {
                t.setCompleted(false);
            }
            taskRepository.saveAll(roadmap.getTasks());
        }

        roadmap.setCompletionPercentage(0);
        roadmapRepository.save(roadmap);

        return buildResponseDTO(roadmap, finalCareerId);
    }

    @Transactional
    public RoadmapResponseDTO updateTaskProgress(Long taskId, Boolean completed) {
        RoadmapTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new IllegalArgumentException("Task not found with ID: " + taskId));

        task.setCompleted(completed);
        taskRepository.save(task);

        LearningRoadmap roadmap = task.getLearningRoadmap();
        if (roadmap != null && roadmap.getTasks() != null && !roadmap.getTasks().isEmpty()) {
            long done = roadmap.getTasks().stream().filter(t -> Boolean.TRUE.equals(t.getCompleted())).count();
            int pct = (int) Math.round((done * 100.0) / roadmap.getTasks().size());
            roadmap.setCompletionPercentage(pct);
            roadmapRepository.save(roadmap);
            return buildResponseDTO(roadmap, roadmap.getTargetCareer());
        }

        return getRoadmapByStudentIdAndCareerId(1L, "full-stack-developer");
    }

    private LearningRoadmap createNewRoadmapInDatabase(Long studentId, String careerId) {
        Map<String, Object> details = careerDataService.getCareerDetails(careerId);
        String title = (String) details.get("title");

        LearningRoadmap roadmap = LearningRoadmap.builder()
                .studentId(studentId)
                .targetCareer(careerId)
                .durationWeeks(12)
                .weeklyHours(10)
                .completionPercentage(0)
                .build();

        roadmapRepository.save(roadmap);

        // Get template roadmap tasks from CareerDataService
        RoadmapResponseDTO template = careerDataService.getCareerRoadmap(careerId, studentId, 12);
        List<RoadmapTask> dbTasks = new ArrayList<>();

        if (template.getPhases() != null) {
            for (RoadmapResponseDTO.RoadmapPhaseDTO phase : template.getPhases()) {
                if (phase.getTasks() != null) {
                    for (RoadmapResponseDTO.RoadmapTaskDTO tDto : phase.getTasks()) {
                        RoadmapTask task = RoadmapTask.builder()
                                .weekNumber(tDto.getWeekNumber())
                                .phaseTitle(phase.getPhaseTitle())
                                .title(tDto.getTitle())
                                .description(tDto.getDescription())
                                .milestone(phase.getMilestone())
                                .completed(false) // MANDATORY: Starts as uncompleted 0%
                                .learningRoadmap(roadmap)
                                .build();
                        dbTasks.add(task);
                    }
                }
            }
        }

        taskRepository.saveAll(dbTasks);
        roadmap.setTasks(dbTasks);
        return roadmap;
    }

    private RoadmapResponseDTO buildResponseDTO(LearningRoadmap roadmap, String careerId) {
        RoadmapResponseDTO template = careerDataService.getCareerRoadmap(careerId, roadmap.getStudentId(), 12);
        List<RoadmapTask> dbTasks = roadmap.getTasks() != null ? roadmap.getTasks() : new ArrayList<>();

        List<RoadmapResponseDTO.RoadmapPhaseDTO> responsePhases = new ArrayList<>();

        if (template.getPhases() != null) {
            int phaseIdx = 0;
            boolean previousPhaseCompleted = true;

            for (RoadmapResponseDTO.RoadmapPhaseDTO tPhase : template.getPhases()) {
                phaseIdx++;
                final int currentPhaseNum = phaseIdx;

                List<RoadmapTask> phaseTasks = dbTasks.stream()
                        .filter(t -> t.getWeekNumber() != null && t.getWeekNumber() >= (currentPhaseNum - 1) * 3 + 1 && t.getWeekNumber() <= currentPhaseNum * 3)
                        .toList();

                if (phaseTasks.isEmpty()) {
                    phaseTasks = dbTasks.stream().filter(t -> tPhase.getPhaseTitle().equalsIgnoreCase(t.getPhaseTitle())).toList();
                }

                long doneCount = phaseTasks.stream().filter(t -> Boolean.TRUE.equals(t.getCompleted())).count();
                int totalCount = phaseTasks.size();

                boolean phaseDone = totalCount > 0 && doneCount == totalCount;
                boolean isLocked = currentPhaseNum > 1 && !previousPhaseCompleted;

                String status = "Not Started";
                if (phaseDone) {
                    status = "Completed";
                } else if (isLocked) {
                    status = "Locked";
                } else if (doneCount > 0) {
                    status = "In progress";
                }

                List<RoadmapResponseDTO.RoadmapTaskDTO> taskDTOs = phaseTasks.stream().map(t ->
                        new RoadmapResponseDTO.RoadmapTaskDTO(t.getId(), t.getWeekNumber(), t.getTitle(), t.getDescription(), Boolean.TRUE.equals(t.getCompleted()))
                ).toList();

                responsePhases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(currentPhaseNum)
                        .phaseTitle(tPhase.getPhaseTitle())
                        .weeksText(tPhase.getWeeksText())
                        .status(status)
                        .isLocked(isLocked)
                        .progressSummary(doneCount + " of " + totalCount + " tasks done")
                        .milestone(tPhase.getMilestone())
                        .skillsCovered(tPhase.getSkillsCovered())
                        .tasks(taskDTOs)
                        .build());

                previousPhaseCompleted = phaseDone;
            }
        }

        long totalDone = dbTasks.stream().filter(t -> Boolean.TRUE.equals(t.getCompleted())).count();
        int totalTasks = dbTasks.size();
        int overallPct = totalTasks > 0 ? (int) Math.round((totalDone * 100.0) / totalTasks) : 0;

        Map<String, Object> details = careerDataService.getCareerDetails(careerId);
        String title = (String) details.get("title");

        return RoadmapResponseDTO.builder()
                .id(roadmap.getId())
                .studentId(roadmap.getStudentId())
                .targetCareer(title)
                .durationWeeks(12)
                .weeklyHours(10)
                .completionPercentage(overallPct)
                .phases(responsePhases)
                .demoMode(false)
                .build();
    }
}
