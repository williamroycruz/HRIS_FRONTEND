import ContentNavigation from "@/components/ContentNavigation.vue";

import CharacterInvestigation from "@/components/rsp/CharacterInvestigation.vue";

import TalentPoolForScreening from "@/components/rsp/TalentPoolForScreening.vue";
import TalentPoolPipeline from "@/components/rsp/TalentPoolPipeline.vue";

import MainDatabase from "@/components/rsp/MainDatabase.vue";
import PositionProfile from "@/components/rsp/PositionProfile.vue";
import PositionTemplates from "@/components/rsp/PositionTemplates.vue";
import ItemNumbers from "@/components/rsp/ItemNumbers.vue";
import PSIPOP from "@/components/rsp/PSIPOP.vue";

import JobPostingPlantilla from "@/components/rsp/JobPostingPlantilla.vue";
import Credentials from "@/components/rsp/Credentials.vue";
import Regulars from "@/components/rsp/Regulars.vue";

import ExaminationResults from "@/components/rsp/ExaminationResults.vue";
import ExaminationVenue from "@/components/rsp/ExaminationVenue.vue";
import ExaminationReport from "@/components/rsp/ExaminationReport.vue";
import ExaminationSchedule from "@/components/rsp/ExaminationSchedule.vue";
import ExaminationLetters from "@/components/rsp/ExaminationLetters.vue";
import ExaminationMonitoring from "@/components/rsp/ExaminationMonitoring.vue";

import AppointmentCreation from "@/components/rsp/AppointmentCreation.vue";
import Letter from "@/components/rsp/Letter.vue";
import Report from "@/components/rsp/Report.vue";
import ScheduleApplicant from "@/components/rsp/ScheduleApplicant.vue";
import ScheduleHRMPSB from "@/components/rsp/ScheduleHRMPSB.vue";

import ListOfAppointed from "@/components/rsp/ListOfAppointed.vue";
import ListOfPackages from "@/components/rsp/ListOfPackages.vue";
import ListOfQualifications from "@/components/rsp/ListOfQualifications.vue";
import ListOfJobDescriptions from "@/components/rsp/ListOfJobDescriptions.vue";

import {
  icon1,
  iconDB,
  iconDatabase,
  iconMainDatabase,
  iconPositionProfile,
  iconPSIPOP,
  iconTalentPooling,
  iconPlantilla,
  iconJobPostingPlantilla,
  iconCredentials,
  iconRegulars,
  iconExamination,
  iconExaminationSchedule,
  iconExaminationResults,
  iconExaminationReport,
  iconExaminationLetters,
  iconExaminationMonitoring,
  iconPanelInterview,
  iconScheduleHRMPSB,
  iconScheduleApplicant,
  iconPanelInterviewReport,
  iconPanelInterviewLetter,
  iconAppointmentCreation,
  iconPlacement,
  iconListOfAppointed,
  iconCharacterInvestigation,
} from "@/images";
import path from "path";
import InterviewVenue from "@/components/rsp/InterviewVenue.vue";
import InterviewSchedule from "@/components/rsp/InterviewSchedule.vue";

const rsp = [
  {
    path: "rsp",
    name: "RSP",
    component: ContentNavigation,
    children: [
      {
        module_id: 102,
        path: "database",
        name: "Database",
        module_icon: iconDatabase,
        component: ContentNavigation,
        children: [
          {
            module_id: 103,
            path: "main",
            name: "Main",
            module_icon: iconMainDatabase,
            component: MainDatabase,
          },
          {
            module_id: 100,
            path: "position_profile",
            name: "Position Profile",
            module_icon: iconPositionProfile,
            component: PositionProfile,
          },
          // {
          //     module_id: 149,
          //     path:'item_numbers',
          //     name: 'Item Numbers',
          //     module_icon: iconDB,
          //     component: ItemNumbers
          // },
          {
            module_id: 55,
            path: "psipop",
            name: "PSIPOP",
            module_icon: iconPSIPOP,
            component: PSIPOP,
          },
          {
            module_id: 171,
            path: "list_of_packages",
            name: "List of Packages",
            module_icon: icon1,
            component: ListOfPackages,
          },
          {
            module_id: 172,
            path: "list_of_qualifications",
            name: "List of Qualifications",
            module_icon: icon1,
            component: ListOfQualifications,
          },
          {
            module_id: 173,
            path: "list_of_job_descriptions",
            name: "List of Descriptions",
            module_icon: icon1,
            component: ListOfJobDescriptions,
          },
          {
            module_id: 169,
            path: "position_templates",
            name: "Position Templates",
            module_icon: icon1,
            component: PositionTemplates,
          },
        ],
      },
      {
        module_id: 22,
        path: "talent_pooling",
        name: "Talent Pooling",
        module_icon: iconTalentPooling,
        component: ContentNavigation,
        children: [
          {
            module_id: 117,
            path: "pool_for_screening",
            name: "Pool for Screening",
            module_icon: iconDB,
            component: TalentPoolForScreening,
          },
          {
            module_id: 132,
            path: "talent_pool_pipeline",
            name: "Talent Pool/Pipeline",
            module_icon: iconDB,
            component: TalentPoolPipeline,
          },
        ],
      },
      {
        module_id: 118,
        path: "plantilla",
        name: "Plantilla",
        module_icon: iconPlantilla,
        component: ContentNavigation,
        children: [
          {
            module_id: 125,
            path: "job_posting_plantilla",
            name: "Job Posting (Plantilla)",
            module_icon: iconJobPostingPlantilla,
            component: JobPostingPlantilla,
          },
          {
            module_id: 151,
            path: "credentials",
            name: "Credentials",
            module_icon: iconCredentials,
            component: Credentials,
          },
          {
            module_id: 152,
            path: "regulars",
            name: "Regulars",
            module_icon: iconRegulars,
            component: Regulars,
          },
          {
            module_id: 119,
            path: "examination",
            name: "Examination",
            module_icon: iconExamination,
            component: ContentNavigation,
            children: [
              {
                module_id: 120,
                path: "examination_venue",
                name: "Examination Venue",
                module_icon: icon1,
                component: ExaminationVenue,
              },
              {
                module_id: 75,
                path: "examination_schedule",
                name: "Examination Schedule",
                module_icon: iconExaminationSchedule,
                component: ExaminationSchedule,
              },
              {
                module_id: 121,
                path: "examination_results",
                name: "Examination Results",
                module_icon: iconExaminationResults,
                component: ExaminationResults,
              },
              {
                module_id: 155,
                path: "examination_monitoring",
                name: "Examination Monitoring",
                module_icon: iconExaminationMonitoring,
                component: ExaminationMonitoring,
              },
              {
                module_id: 23,
                path: "examination_report",
                name: "Examination Report",
                module_icon: iconExaminationReport,
                component: ExaminationReport,
              },
              {
                module_id: 154,
                path: "examination_letters",
                name: "Examination Letters",
                module_icon: iconExaminationLetters,
                component: ExaminationLetters,
              },
            ],
          },
          {
            module_id: 122,
            path: "panel_interview",
            name: "Panel Interview",
            module_icon: iconPanelInterview,
            component: ContentNavigation,
            children: [
              {
                module_id: 161,
                path: "interview_venue",
                name: "Interview Venue",
                module_icon: icon1,
                component: InterviewVenue,
              },
              {
                module_id: 162,
                path: "interview_schedule",
                name: "Interview Schedule",
                module_icon: icon1,
                component: InterviewSchedule,
              },
              {
                module_id: 123,
                path: "schedule_applicant",
                name: "Schedule Applicant",
                module_icon: iconScheduleApplicant,
                component: ScheduleApplicant,
              },
              {
                module_id: 129,
                path: "schedule_hrmpsb",
                name: "Schedule HRMPSB",
                module_icon: iconScheduleHRMPSB,
                component: ScheduleHRMPSB,
              },
              {
                module_id: 138,
                path: "report",
                name: "Report",
                module_icon: iconPanelInterviewReport,
                component: Report,
              },
              {
                module_id: 139,
                path: "letter",
                name: "Letter",
                module_icon: iconPanelInterviewLetter,
                component: Letter,
              },
              {
                module_id: 140,
                path: "appointment_creation",
                name: "Appointment Creation",
                module_icon: iconAppointmentCreation,
                component: AppointmentCreation,
              },
            ],
          },
          {
            module_id: 135,
            path: "placement",
            name: "Placement",
            module_icon: iconPlacement,
            component: ContentNavigation,
            children: [
              {
                module_id: 136,
                path: "list_of_appointed",
                name: "List of Appointed",
                module_icon: iconListOfAppointed,
                component: ListOfAppointed,
              },
            ],
          },
        ],
      },
      {
        module_id: 26,
        path: "character_investigation",
        name: "Character Investigation",
        module_icon: iconCharacterInvestigation,
        component: CharacterInvestigation,
      },
    ],
  },
];

export default rsp;
