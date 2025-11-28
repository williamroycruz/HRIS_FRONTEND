<template>
    <!-- {{ selectedValues.regularApplicants }} -->
    <!-- {{ regular_applicants }} -->

    <div>
        <!-- <p class="text-right">Implement batch application status?</p> -->
        <TableList :values="regularApplicants" :cols="regular_applicants" :rows="10" :filterable="true"
            scrollHeight="580px" @returnAction="(r) => resolveAction(regularsFunctions, r)" :key="tableKey" class="z-0">
        </TableList>
        <!--               :selectable="true" @retrieveSelected="(n)=> selectedValues.regularApplicants = n"-->
    </div>

    <!--View Application History-->
    <Dialog v-model:visible="visibleDialogs.applicationHistory" modal header="View Applicant History"
        :style="{ width: '90%', height: '100%' }">
        <div class="mb-4">
            <!-- <p class="text-lg font-semibold text-left">
        Applicant Name:
        <span class="text-gray-700">{{
          selectedValues.regularApplicants.applicant
        }}</span>
      </p> -->

            <Message severity="secondary" class="text-lg  text-left p-2" icon="pi pi-user">
                <span class="font-semibold text-[#132a13]">Applicant Name:
                </span><span>{{ selectedValues.regularApplicants.applicant }}</span>
            </Message>


        </div>
        <div class="max-h-[70vh] overflow-y-auto">
            <Fieldset legend="Applicant Details" class="">
                <!-- {{ selectedValues.regularApplicants.application_history }} -->

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card v-for="history in selectedValues.regularApplicants
                        .application_history" :key="history.applicant_number"
                        class="shadow-sm hover:shadow-md transition-shadow duration-200 border border-[#cfe1b9] rounded-md">
                        <template #title>
                            <div
                                class="flex items-center justify-center w-full py-2 border-b border-gray-100 bg-[#588157] h-[50px] px-2 rounded-t-2xl">
                                <span :class="history.applicant_number
                                        ? 'text-lg font-bold text-[#e9f5db]'
                                        : 'text-[#132a13] font-semibold italic text-[12px]'
                                    ">
                                    {{
                                        history.applicant_number
                                            ? history.applicant_number
                                            : "No Applicant Number"
                                    }}
                                </span>
                            </div>
                        </template>
                        <template #content>
                            <div class="p-4 space-y-1 border-b border-x rounded-xl border-gray-200">
                                //apply this after when new data applies
                                <p>
                                    <span class="font-medium"><strong>Date: </strong></span>
                                    <span :class="history.date ? '' : 'text-gray-400 italic'">
                                        {{ history.date || "No information given" }}
                                    </span>
                                </p>

                                <p>
                                    <span class="font-medium"><strong>Valid (TOGRA): </strong></span>
                                </p>
                                <p>
                                    <span class="font-medium"><strong>Character Investigation: </strong></span>Valid
                                </p>
                                <p>
                                    <span class="font-medium"><strong>Panel Interview: </strong></span>Recommended (Auto
                                    PSB - ADASII)
                                </p>
                            </div>
                        </template>
                    </Card>
                </div>
            </Fieldset>
        </div>
    </Dialog>

    <!--View Attachments Dialog-->
    <Dialog v-model:visible="visibleDialogs.viewAttachments" header="View Attachments" modal :style="{ width: '95%', height:'100%' }"
        @hide="selectedValues.regularApplicants.application_status = selectedValues.regularApplicants.original_status"
        :pt="{content:{class:'h-full'}}"
    >
        <template #header>
            <div class="flex items-center justify-between w-full">
                <p>View Attachments</p>
                <div class="flex items-center justify-center justify-content-end w-5/12 mr-2 gap-2" v-if="
                    selectedValues.regularApplicants.application_status == 1 &&
                    selectedValues.regularApplicants.original_status == 1
                ">
                    <!--&& modalApplication.original_status == 2-->
                    <InputText class="w-full rounded-full"
                        v-tooltip.bottom="'Note: This field is not visible to applicants.'"
                        placeholder="Reason for declining..." v-model="applicationRejection" size="small">
                    </InputText>
                    <Button icon="pi pi-thumbs-down text-sm" v-tooltip.top="'Confirm Application Decline'"
                        class="border hover:border-[#e5383b] bg-red-700 text-white rounded-lg h-[35px]"
                        dddseverity="danger" text @click="completelyRejectApplication"
                        dddlabel="Reject Application"></Button>
                </div>

                <!--Compliance Configurations-->
                <div class="flex items-center justify-content-between gap-2"
                    v-if="selectedValues.regularApplicants.application_status == 2">
                    <BlockUI :blocked="selectedValues.regularApplicants.nature_of_appointment.natureid ==
                        null &&
                        selectedValues.regularApplicants.status_of_appointment
                            .statappid == null
                        " class="h-full p-2">
                        <div class="flex items-center justify-center gap-3">
                            <span class="w-6/12">Set deadline:</span>
                            <Calendar :model="selectedValues.regularApplicants.compliance_deadline"
                                dateFormat="yy/mm/dd" :minDate="new Date()" @updateDate="
                                    (d) =>
                                        (selectedValues.regularApplicants.compliance_deadline = d)
                                " class="w-full">
                            </Calendar>
                            <Button class="whitespace-nowrap min-w-min text-sm" @click="sendCompliance"
                                v-if="selectedValues.regularApplicants.application_status == 2"
                                :pt="{ root: { style: 'font-size:14px' } }" size="small">
                                <i class="pi pi-send text-xs"></i>
                                <span>Send to applicant for compliance</span>
                            </Button>
                        </div>
                    </BlockUI>
                </div>
            </div>
        </template>
        <div class="flex flex-col h-full w-full gap-3">
            <div class="h-2/5">
                <Fieldset legend="Applicant Details" class="h-full relative" 
                :pt="{
                    contentcontainer: { class: 'h-full' },
                    content: { class: 'h-full' },
                }">
                    <div class="w-full flex flex-col items-center justify-center h-full">
                        <template v-if="selectedValues.regularApplicants.profile">
                            <img :src="getImage(selectedValues.regularApplicants.profile)" height="300" width="300" />
                        </template>
                        <template v-else>
                            <img :src="userprofile" height="150" width="150"/>
                        </template>

                        <div class="flex flex-col items-center gap-1 mt-3">
                            <span class="flex items-center text-center gap-2">
                                <span class="text-sm">Applicant:</span>
                                <Tag :value="selectedValues.regularApplicants.applicant" :pt="{
                                    value: { class: 'font-semibold' },
                                    root: { class: 'bg-gray-300 text-gray-700' },
                                    label: { class:'!text-xs' }
                                }" />
                            </span>
                            <span class="flex flex-col items-center text-center gap-2">
                                <div class="flex items-center gap-2">
                                    <span class="text-sm">Position Applied:</span>
                                    <Tag :value="selectedValues.regularApplicants.complete_position" :pt="{
                                        value: { class: 'font-semibold' },
                                        root: { class: 'bg-gray-300 text-gray-700' },
                                        label: { class:'!text-xs' }
                                    }" />
                                </div>
                                <!-- <p class="text-xs">{{ selectedValues.regularApplicants.complete_position }}</p> -->
                            </span>
                        </div>
                    </div>

                </Fieldset>
            </div>
            <div class="h-3/5 flex gap-3 overflow-x-auto py-2">
                <template v-for="item, category of retrievedAttachments">
                    <Card class="grow min-w-fit" :pt="{header:{class:'flex items-center gap-2 p-2 rounded-t-lg bg-emerald-300'}, body:{class:'h-full overflow-y-auto'}, content:{class:'h-full flex flex-col'}}">
                        <template #header>

                            <!-- <CheckboxTriState :state="item.done" @reflectState="(p: any,c: any)=> {console.log(item, p, c)}"></CheckboxTriState> -->
                            <div class="w-full flex items-center justify-between gap-5">
                                <div class="flex items-center">
                                    <Checkbox v-model="item.done" binary @change="sendVerifiedAll(item, category)" class="mr-2"/>
                                    <span class="text-sm">{{ category }}</span>
                                    <template v-if="item.required"><i class="pi pi-exclamation-circle ml-1 text-red-400"></i></template>
                                </div>

                                <Button @click="previewFiles(item, category, undefined)" text size="small" class="text-sm text-[#1b4332]">
                                    <i class="pi pi-eye text-sm text-[#1b4332]"></i>
                                    <p>Preview All Files</p>
                                </Button>
                            </div>

                        </template>
                        <template #content>
                            <template v-if="item.type == 7 && item.files.length == 0 && selectedValues.regularApplicants.application_status == 2 && item.for_compliance.length == 0">
                                <InputText class="w-full mt-3" v-model="item.compliance_reason" placeholder="Set Reason for Compliance"/>
                            </template>

                            <template v-for="file in item.files">
                                <Card :class="file.verified == 1 ? 'bg-emerald-300' : ''" :pt="{body:{class:'p-3'}}">
                                    <template #content>
                                        <div class="flex w-full">
                                            <div class="flex flex-row items-center gap-3 w-full">
                                                <!-- Status Icon / Checkbox -->
                                                <div class="flex items-center justify-center">
                                                    <template v-if="file.verified === false && file.rejected === 0 && Object.hasOwn(file, 'complianceid')">
                                                        <i class="pi pi-sync text-gray-500"></i>
                                                    </template>
                                                    <template v-else-if="file.verified === false && !Object.hasOwn(file, 'complianceid')">
                                                        <i class="pi pi-tags text-gray-500"></i>
                                                    </template>
                                                    <template v-else-if="file.rejected === 1">
                                                        <i class="pi pi-times text-red-500"></i>
                                                    </template>
                                                    <template v-if="file.verified !== false && file.rejected == 0">
                                                        <Checkbox v-model="file.verified" binary @change="sendVerified(file)"  />
                                                    </template>
                                                </div>

                                                <!-- ✅ File Name -->
                                                <div class="flex flex-col justify-center">
                                                    <span class="font-semibold text-xs w-full">
                                                    {{ file.name }}
                                                    </span>
                                                </div>
                                            </div>
                                            <div class="justify-end w-full flex items-center gap-2">
                                                <Button
                                                    icon="pi pi-replay text-sm"
                                                    v-tooltip.top="'Send for compliance'"
                                                    severity="danger"
                                                    rounded
                                                    text
                                                    @click="setComplianceRejection(item, file, 1)"
                                                    v-if="!file.compliance && selectedValues.regularApplicants.application_status == 2 && file.verified != true && file.verified != false"
                                                />

                                                <Button 
                                                    icon="pi pi-minus text-sm" 
                                                    severity="danger" 
                                                    rounded 
                                                    text 
                                                    @click="file.compliance = false; item.compliance = false" v-if="file.compliance"
                                                />

                                                
                                                <!-- <Button
                                                    icon="pi pi-thumbs-down text-sm"
                                                    v-tooltip.top="'Reject File'"
                                                    class="p-3 "
                                                    rounded
                                                    severity="danger"
                                                    text                                                    
                                                    @click="setComplianceRejection(item, file, 2)"
                                                    v-if="
                                                        file.verified != false && file.verified != true && !file.reject && (selectedValues.regularApplicants.application_status <= 2)
                                                        // && file.complied_notes != ''
                                                    "
                                                ></Button> -->

                                                <Button 
                                                    icon="pi pi-thumbs-up text-sm text-blue-300" 
                                                    dddv-tooltip.top="'Accept File'"
                                                    severity="danger" 
                                                    rounded 
                                                    text 
                                                    @click="file.reject = false" 
                                                    v-if="file.reject"
                                                />

                                                <Button 
                                                    class="text-sm" 
                                                    v-tooltip.top="'Download File'"
                                                    rounded
                                                    severity="info"
                                                    text 
                                                    @click="downloadFile(file.path)"
                                                >
                                                    <i class="pi pi-download text-sm"></i>
                                                </Button>                            
                                                                
                                                <Button 
                                                    @click="previewFiles(item, category, file)" 
                                                    link size="small" 
                                                    class="text-sm text-[#1b4332] hover:bg-[#f0fae5]"
                                                    rounded
                                                    severity="warn"    
                                                    text
                                                    v-tooltip.top="'Preview File'"
                                                >
                                                    <i class="pi pi-eye"></i>
                                                    <!-- <p>Preview</p> -->
                                                </Button>                                            
                                            </div>
                                        </div>

                                        <!--Toggled reject files-->
                                        <!-- {{ file }} -->
                                        <template v-if="file.reject" >
                                            <div class="flex items-center justify-start w-full gap-3">
                                                <InputText v-model="file.reject_reason" placeholder="State reason for rejection" class="w-10/12" size="small"></InputText>
                                                <Button severity="danger" size="small" class="w-2/12 text-sm" @click="sendReject(file)" :disabled="file.reject_reason.length == 0">
                                                    <i class="pi pi-times mr-1 text-xs"></i>
                                                    <span class="text-sm">Reject file</span>
                                                </Button>
                                            </div>
                                        </template>

                                    
                                        <template v-if="file.complied_notes || file.compliance_reason || file.compliance">
                                            <div class="flex flex-col items-start justify-start gap-2 mt-2">
                                                <!--Compliance files-->
                                                    <template v-if="file.complied_notes">
                                                        <div class="w-full text-sm font-italic">Reason for compliance: {{ file.complied_notes }}</div>
                                                    </template>
                                                    <template class="flex flex-col justify-content-start align-items-start w-full" v-if="file.compliance">
                                                        <InputText v-model="file.compliance_reason" placeholder="State reason for compliance" class="w-full text-sm" size="small"></InputText>
                                                    </template>
                                                
                                            </div>
                                        </template>
                                    </template>
                                </Card>
                            </template>

                                <!--IPCR fields-->
                                <template v-if="item.type == 7 && item.done === true">
                                    <div class="flex flex-col gap-2 w-full mt-3">
                                        <div class="flex items-center">
                                        <span class="w-2/12 text-sm">IPCR Score 1:</span>
                                        <InputNumber v-model="item.ipcr1" class="w-full" placeholder="IPCR Score for first semester" :max="5" :minFractionDigits="2" :maxFractionDigits="2" size="small"></InputNumber>
                                        </div>
                                        <div class="flex items-center w-full">
                                        <span class="w-2/12 text-sm">IPCR Score 2:</span>
                                        <InputNumber v-model="item.ipcr2" class="w-full" placeholder="IPCR Score for second semester" :max="5" :minFractionDigits="2" :maxFractionDigits="2" size="small"></InputNumber>
                                        </div>
                                        <Button @click="saveIPCRScores(item)" size="small" class="text-sm"><i class="pi pi-file text-xs"></i>Save IPCR Scores</Button>
                                    </div>
                                </template>

                                <!--Compliance files-->
                                <template v-if="item.for_compliance">
                                    <template v-for="comp in item.for_compliance" :key="comp.complianceid" class="w-full text-left">
                                        <template v-if="comp.done != 1">
                                            <Divider />
                                                <div class="flex flex-col text-left w-full">
                                                    <!-- <span>Resent Reason: {{ comp.notes }} </span> -->
                                                    <span class="text-sm">
                                                    Resent Reason:
                                                        <Tag
                                                            :value="comp.notes"
                                                            :pt="{
                                                            value: { class: 'font-medium' },
                                                            root: { class: 'bg-gray-300 text-gray-700' },
                                                            }"
                                                            class="text-xs"
                                                        ></Tag>
                                                    </span>
                                                    <span class="text-sm mt-1">
                                                        <i class="pi pi-spin pi-spinner mr-2 text-sm"></i>
                                                        <span>Awaiting applicant to resend...</span>
                                                    </span>
                                                </div>
                                            <Divider />
                                        </template>
                                    </template>
                                </template>
                        </template>
                    </Card>
                </template>
            </div>
            
        </div>
        <!-- {{ selectedValues.regularApplicants }} -->
    </Dialog>

    <!--Personal Data Sheet Dialog-->
    <Dialog v-model:visible="visibleDialogs.viewPds" header="View Personal Data Sheet" modal :style="{width:'90%'}">
        <PersonalDataSheet type="jobportal" mode="profile" :view-only="true" :applicant="applicantForPreview"/>
    </Dialog>

    <!--Document Scorecard Dialog-->
    <Dialog v-model:visible="visibleDialogs.documentScorecard" modal :style="{ width: '50%' }">
        <!--Replace with reusable component later, already prepared-->
        <template #header>
            <div class="w-full flex items-center justify-between gap-2">
                <p class="text-sm">
                    Applicant:   
                    <Tag :value="selectedValues.regularApplicants.applicant" :pt="{
                        value: { class: 'font-semibold text-base' },
                        root: { class: 'bg-gray-300 text-gray-700' },
                    }" />
                </p>
              

                <div class="flex items-center gap-2">
                    <span class="">Document Scorecard |</span>
                    <span>Total Score: {{ documentScorecard.totalScore }}</span>
                </div>
            </div>
        </template>

        <div class="w-full bg-white rounded-2xl border border-gray-200 shadow p-4">
            <div class="flex flex-col divide-y divide-gray-200">
                <div v-for="scorecard in documentScorecard.types" :key="scorecard.type"
                    class="grid grid-cols-3 items-center gap-4 py-2">
                    <!-- For regular types -->
                    <template v-if="scorecard.type != 4">
                        <!-- Column 1 -->
                        <div class="p-2 font-medium text-gray-800">
                            {{ scorecard.description }}
                        </div>

                        <!-- Column 2 -->
                        <div class="flex items-center">
                            <Checkbox v-model="scorecard.scores.exceeds" :binary="true" @change="
                                scorecard.scores.exceeds
                                    ? (documentScorecard.totalScore += 2.5)
                                    : (documentScorecard.totalScore -= 2.5)
                                " />
                            <span class="text-sm text-gray-700 p-2">Exceeds Requirements</span>
                        </div>

                        <!-- Column 3 -->
                        <div class="flex items-center">
                            <Checkbox v-model="scorecard.scores.meets" :binary="true" @change="
                                scorecard.scores.meets
                                    ? (documentScorecard.totalScore += 2.5)
                                    : (documentScorecard.totalScore -= 2.5)
                                " />
                            <span class="text-sm text-gray-700 p-2">Meets Requirements</span>
                        </div>
                    </template>

                    <!-- For type 4 -->
                    <template v-else>
                        <div class="p-2 font-medium text-gray-800">
                            {{ scorecard.description }}
                        </div>

                        <div class="flex items-center">
                            <Checkbox v-model="scorecard.scores.meets" :binary="true" @change="
                                scorecard.scores.meets
                                    ? (documentScorecard.totalScore += 2.5)
                                    : (documentScorecard.totalScore -= 2.5)
                                " />
                            <span class="text-sm text-gray-700 p-2">Meets Eligibility Standard</span>
                        </div>
                    </template>
                </div>
            </div>
        </div>

        <Divider />
        <Button @click="saveDocumentScorecard()" size="small" class="text-sm w-full"><i
                class="pi pi-file text-sm"></i><span>Save Document Scorecard</span></Button>
    </Dialog>

    <!--Examination-->
    <Dialog v-model:visible="visibleDialogs.examSchedule" header="Select Exam Schedule:" modal :style="{ width: '60%' }"
        @hide="
            selectedValues.regularApplicants.application_status =
            selectedValues.regularApplicants.original_status
            ">
        <template #header>
            <p class="text-lg">Select Exam Schedule</p>
        </template>

        <template v-if="!loadingElements.selectionExamSchedule">
            <!-- {{selectedValues.regularApplicants.autoExam}} -->
            <template v-if="selectedValues.regularApplicants.autoExam.valid">
                <!-- <TableList :values="[{...modalApplication.autoExam}]" :cols="autoExamCols"/>
                <p class="m-0 mt-1 text-sm">Due to applicant's previous valid examination result, applicant is eligible to skip examination process.</p>

                <Button class="w-full mt-3" @click="skipExaminationandSetInterview(modalApplication)">
                    <i class="pi pi-bell text-sm"></i>
                    <span class="text-sm">Inform applicant and set for interview phase</span>
                </Button> -->
            </template>

            <BlockUI :blocked="selectedValues.regularApplicants.autoExam.valid == 1">
                <!-- Header Section -->
                <div class="flex flex-wrap items-center justify-between border-b border-gray-200 pb-3 mb-4">
                    <div>
                        <h2 class="text-lg font-semibold text-gray-800">
                            Applicant Information
                        </h2>
                        <span class="text-sm">Applicant Number: </span>
                        <InputText v-model="selectedValues.regularApplicants.applicant_number" disabled readonly
                            size="small">
                        </InputText>
                        <Button text @click="regenerateApplicantNumber()" size="small" class="text-sm">
                            <i class="pi pi-replay text-sm"></i>
                        </Button>
                        <i class="pi pi-question-circle text-sm" v-tooltip="{
                            value:
                                'Applicant - {Posting-batch} - {Unique 4 letter combination}',
                            ...tooltipPT('bg-emerald-200', ''),
                        }"></i>
                    </div>

                    <Button @click="router.push({ name: 'Examination Schedule' })" size="small" severity="secondary"
                        class="text-sm flex items-center gap-2 bg-[#0077b6] text-white hover:bg-[#0096c7]">
                        <i class="pi pi-calendar text-xs"></i>
                        <span>Create New Schedule</span>
                    </Button>
                </div>

                <!-- Applicant Number Section -->
                <!-- <div class="flex flex-wrap items-center gap-3">
                    <span class="text-sm font-medium text-gray-700">Applicant Number:</span>

                    <InputText
                        v-model="selectedValues.regularApplicants.applicant_number"
                        disabled
                        readonly
                        size="small"
                        class="!w-52 text-sm"
                    />

                    <Button
                        text
                        size="small"
                        @click="regenerateApplicantNumber()"
                        class="!p-2 text-gray-600 hover:text-emerald-600"
                        v-tooltip.bottom="'Regenerate Applicant Number'"
                    >
                        <i class="pi pi-replay text-sm"></i>
                    </Button>

                    <i
                        class="pi pi-question-circle text-gray-500 text-sm cursor-pointer"
                        v-tooltip="{ value: 'Applicant - {Posting-Batch} - {Unique 4-letter Combination}', ...tooltipPT('bg-emerald-200', '') }"
                    ></i>
                    </div> -->

                <template v-if="listOptions.examinationSchedules.length != 0">
                    <!-- <div class="flex flex-col justify-between gap-2">
                    </div> -->

                    <div class="p-1 mt-3 max-h-[500px] overflow-y-auto">
                        <h2 class="text-lg font-semibold text-gray-800">Exam Schedule</h2>
                        <div class="italic text-sm text-gray-400">
                            <span class="text-sm font-italic">Note: Please select the appropriate exam schedule and
                                venue
                                based on the applicant's desired position</span>
                        </div>
                        <!-- {{listOptions.examinationSchedules}} -->
                        <div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                            <Card v-for="schedule in listOptions.examinationSchedules" :key="schedule.schedule_id"
                                class="shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200 rounded-2xl w-full">
                                <!-- Card Header -->
                                <template #title>
                                    <div class="flex items-center justify-between w-full py-2 border-b border-gray-100">
                                        <span class="text-lg font-semibold text-gray-800">
                                            {{ formatDate(schedule.examdatetime, "MM d, yy h:m") }}
                                        </span>

                                        <RadioButton v-model="selectedValues.selectedSchedule"
                                            :inputId="schedule.schedule_id" name="exam" :value="schedule.schedule_id"
                                            :disabled="schedule.attendees == schedule.slots"
                                            class="cursor-pointer scale-125" :pt="{
                                                root: { style: 'width:1.5rem;height:1.5rem;' },
                                                box: { style: 'width:1.5rem;height:1.5rem;' },
                                            }" />
                                    </div>
                                </template>

                                <!-- Subtitle -->
                                <template #subtitle>
                                    <p class="text-sm mt-1" :class="schedule.attendees === schedule.slots
                                            ? 'text-red-500 font-medium'
                                            : 'text-emerald-600 font-medium'
                                        ">
                                        Available Slots: {{ schedule.slots - schedule.attendees }} /
                                        {{ schedule.slots }}
                                    </p>
                                </template>

                                <!-- Content -->
                                <template #content>
                                    <div class="m-0 text-[15px] text-gray-700">
                                        <div>
                                            <span class="font-semibold">Schedule Description: </span>
                                            <span class="text-gray-600">
                                                {{
                                                    schedule.schedule_description ||
                                                "No description provided"
                                                }}
                                                <!-- Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vulputate, turpis eget tincidunt tristique, ex sapien sollicitudin erat, non malesuada orci velit sed mauris.  -->
                                            </span>
                                        </div>
                                        <div>
                                            <span class="font-semibold">Venue Description: </span>
                                            <span class="text-gray-600">
                                                {{
                                                    schedule.venue_description ||
                                                "No description provided"
                                                }}
                                            </span>
                                        </div>
                                    </div>
                                </template>
                            </Card>
                        </div>
                    </div>

                    <div class="flex mt-5">
                        <Button class="w-full" @click="sendforExam" size="small">
                            <i class="pi pi-send text-xs"></i>
                            <span>Send to applicant for Exam</span>
                        </Button>
                    </div>
                </template>
                <template v-else>
                    <p>No available examination schedules.</p>
                </template>
            </BlockUI>
        </template>
        <template v-else>
            <div class="w-full">
                <div class="flex items-center justify-between">
                    <Skeleton width="10rem" class="mb-2"></Skeleton>
                    <Skeleton width="10rem" class="mb-2"></Skeleton>
                </div>
                <Skeleton width="10rem" class="mb-2"></Skeleton>
                <Skeleton width="20rem" class="mb-2"></Skeleton>
                <Skeleton class="mb-2"></Skeleton>
            </div>
        </template>
    </Dialog>

    <!-- Preview Files Dialog -->
    <Dialog v-model:visible="visibleDialogs.previewFiles" header="Preview Files" modal maximizable class="w-[50%]">
        <div v-if="previewSelectedFiles.files.length" class="">
            <div v-for="(file, index) in previewSelectedFiles.files" :key="index"
                class="mb-4 border rounded-3xl p-2 bg-gray-50 relative">
                <h4 v-if="file && file.type && canPreviewFile(file.type, file.filename)"
                    class="absolute top-4 right-6 flex items-center gap-2 px-4 py-2 text-[14px] font-medium text-gray-800 bg-white/60 backdrop-blur-sm border border-gray-300/50 rounded-xl shadow-md"
                    v-tooltip.top="file.name">
                    <img :src="fileImageObjectUrl(file)" alt="file icon" class="w-5 h-5 object-contain" />
                    <span class="truncate max-w-[180px]">{{ file.name }}</span>
                </h4>

                <iframe v-if="file.data && file.type === 'application/pdf'" :src="file.data"
                    class="w-full h-[80vh] rounded-3xl shadow-sm" style="object-fit: contain"></iframe>

                <!-- Image preview -->
                <img v-else-if="file.type.startsWith('image/')" :src="file.data" alt="Preview"
                    class="w-full h-auto max-h-[80vh] object-contain rounded-3xl shadow-sm" />

                <!-- Fallback for unsupported file types -->
                <p v-else class="text-gray-500 italic text-sm h-[80vh] flex items-center justify-center">
                    Preview not available for <strong>{{ file.name }}</strong> ({{ file.type }}).
                </p>
            </div>

        </div>
        <div v-else class="text-center text-gray-500">
            File cannot be previewed.
        </div>

    </Dialog>
</template>

<script setup lang="ts">
import { ref, inject, onMounted, reactive, nextTick  } from 'vue'
import axios from '@/services/axios'
import { useRouter } from 'vue-router'
import { REGULARS_API, APPLICATION_NUMBER_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue';
import { getRegularApplicantsColumns } from '@/schema/cols/rsp/columns';
import { resolveAction } from '@/schema/cols/functions';
import { documentScorecard_Object } from '@/schema/json'
import Calendar from '@/reusables/components/Calendar.vue';
import { formatDate } from '@/reusables/functions'
import { getImage } from '@/services/render_image';
import { tooltipPT } from '@/schema/tooltip'
import { fileImageObjectUrl } from '@/reusables/functions';
import {main_background2,userprofile} from '@/images';
import PersonalDataSheet from '@/reusables/components/PersonalDataSheet.vue';


import downloadFile from '@/services/download_file';
import {SERVER} from '@/config'
// import * as pdfjsLib from 'pdfjs-dist'
// import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.js?worker'
import { ItemsView } from '~/ckeditor5/src';
// pdfjsLib.GlobalWorkerOptions.workerSrc = "https://unpkg.com/pdfjs-dist@5.3.31/build/pdf.worker.min.mjs";

const alert: any = inject("alert");
const toast: any = inject("toast");
const router = useRouter();

const regularApplicants = ref<any[]>([]);
const retrievedAttachments = ref<any>([]);

/* selectedValues.regularApplicants is being used as a singular object right now. Since selectable is not included. Proceed or change if necessary */
const selectedValues = ref<{ regularApplicants: any; selectedSchedule: any }>({
    regularApplicants: [],
    selectedSchedule: null,
});

const visibleDialogs = ref({
    viewPds: false,
    applicationHistory: false,
    viewAttachments: false,
    previewFiles: false,
    documentScorecard: false,
    examSchedule: false,
});

const loadingElements = ref({
    selectionExamSchedule: false,
});

const listOptions = ref<any>({
    examinationSchedules: [],
    natureOfAppointment: [],
    statusOfAppointment: [
        { statappid: 0, description: "Temporary" },
        { statappid: 1, description: "Permanent" },
    ],
    applicantNonRequirementTypes: [],
});

//Cannot exactly merge to one reusable toggleApplication function due to way too specific details
/*
|--------------------------------------------------------------------------
| Initial Application Phase
|--------------------------------------------------------------------------
*/
const sendScreening = async (application: any) => {
    try {
        const screening_response = await axios.post(REGULARS_API, {
            method: "send_screening",
            application: application,
        });
        if (screening_response.data.output.affected_rows == 1) {
            toast.add({
                severity: "success",
                summary: "Success",
                detail: `Successfully set applicant's status: For Screening`,
                life: 3000,
            });
            await getRegularApplicants();

            console.log(regularApplicants.value);

            for (const x of regularApplicants.value) {
                if (
                    x.attemptid == selectedValues.value.regularApplicants.attemptid &&
                    x.appid == selectedValues.value.regularApplicants.appid
                ) {
                    selectedValues.value.regularApplicants = x;
                }
            }
        }
    }
    catch(e: any){ console.error(`sendScreening axios error`, e) }   
}
const applicationRejection = ref('')

const applicantForPreview = ref()
const viewPersonalDataSheet = () =>{
    console.log(selectedValues.value.regularApplicants)
    const applicant = selectedValues.value.regularApplicants
    const applicant_preview = {
        id: applicant.appid,
        id_type:'appid'
    }
    applicantForPreview.value = applicant_preview
    visibleDialogs.value.viewPds = true
}

/*
|--------------------------------------------------------------------------
| Screening and Compliance
|--------------------------------------------------------------------------
*/
const retrieveAttachments = async (application: any) => {
    try {
        const attachments_response = await axios.post(REGULARS_API, {
            method: "retrieve_attachments",
            application: application,
        });
        // if(attachments_response.data.output.length == 0) return []
        return attachments_response.data.output;
    } catch (e: any) {
        console.error("retrieveAttachments axios error", e);
    }
};

const setNatureOfAppointment = async () => {
    let proceed = true;

    //Verify if applicant has not actually uploaded ipcr initially but being set as promotion/transfer
    if (
        [2, 3].includes(
            selectedValues.value.regularApplicants.nature_of_appointment.nature_id
        )
    ) {
        const notify_set_nature_response = await axios.post(REGULARS_API, {
            method: "prom_trans_no_ipcr",
            application: selectedValues.value.regularApplicants,
        });
        if (notify_set_nature_response.data.output) {
            proceed = false;
            const notice_ipcr_response = await alert.value.dialog({
                header: "Notice:",
                message:
                    "Applicant has not submitted any IPCR file/s despite being this nature. Make sure to change applicant status `For Compliance` to not miss.",
                accept_label: "Confirm",
            });
            if (notice_ipcr_response) proceed = true;
        }
    }

    if (proceed) {
        const confirm_nature = await alert.value.dialog({
            header: "Are you sure?",
            message: `This will set applicant's nature to: ${selectedValues.value.regularApplicants.nature_of_appointment.description}`,
        });
        if (confirm_nature) {
            try {
                const nature_response = await axios.post(REGULARS_API, {
                    method: "set_nature_of_appointment",
                    application: selectedValues.value.regularApplicants,
                });
                if (nature_response.data.output.affected_rows == 1) {
                    toast.add({
                        severity: "success",
                        summary: "Success",
                        detail: "Successfully updated nature of appointment.",
                        life: 3000,
                    });
                    await getRegularApplicants();

                    for (const x of regularApplicants.value) {
                        if (
                            x.attemptid == selectedValues.value.regularApplicants.attemptid &&
                            x.appid == selectedValues.value.regularApplicants.appid
                        ) {
                            selectedValues.value.regularApplicants = x;
                        }
                    }
                }
            } catch (e: any) {
                console.error("setNatureOfAppointment axios error", e);
            }
        } else {
            selectedValues.value.regularApplicants.nature_of_appointment =
                selectedValues.value.regularApplicants.original_nature_of_appointment;
        }
    } else {
        selectedValues.value.regularApplicants.nature_of_appointment =
            selectedValues.value.regularApplicants.original_nature_of_appointment;
    }
};

const setStatusOfAppointment = async () => {
    const confirm_status = await alert.value.dialog({
        header: "Are you sure?",
        message: `This will set applicant's status to: ${selectedValues.value.regularApplicants.status_of_appointment.description}`,
    });
    if (confirm_status) {
        try {
            const status_response = await axios.post(REGULARS_API, {
                method: "set_status_of_appointment",
                application: selectedValues.value.regularApplicants,
            });
            if (status_response.data.output.affected_rows == 1) {
                toast.add({
                    severity: "success",
                    summary: "Success",
                    detail: "Successfully updated status of appointment.",
                    life: 3000,
                });
                await getRegularApplicants();

                for (const x of regularApplicants.value) {
                    if (
                        x.attemptid == selectedValues.value.regularApplicants.attemptid &&
                        x.appid == selectedValues.value.regularApplicants.appid
                    ) {
                        selectedValues.value.regularApplicants = x;
                    }
                }
            }
        } catch (e: any) {
            console.error("setStatusOfAppointment axios error", e);
        }
    } else {
        selectedValues.value.regularApplicants.status_of_appointment =
            selectedValues.value.regularApplicants.original_status_of_appointment;
    }
};

const sendVerified = async (file: any) => {
    // file.verified = currentState
    // console.log(file);
    // console.log(previousState);
    // console.log(currentState);
    let verify = {
        message: "",
        action: "",
    };

    if (file.verified === true) {
        verify.message = "Verify and confirm file as approved?";
        verify.action = "verify";
    } else if (file.verified === false) {
        verify.message = "Unverify and unapproved file?";
        verify.action = "unverify";
    }

    const confirm_file = await alert.value.dialog({
        header: "Are you sure?",
        message: verify.message,
    });

    if (confirm_file) {
        const verify_file_response = await axios.post(REGULARS_API, {
            method: "send_verified",
            file: file,
            verify: verify,
        });
        if (verify_file_response.data.output.affected_rows == 1) {
            toast.add({
                severity: "success",
                summary: "Success",
                detail: `Successfully updated ${file.name}.`,
                life: 3000,
            });
            await getRegularApplicants();
            retrievedAttachments.value = await retrieveAttachments(
                selectedValues.value.regularApplicants
            );
        }
        console.log(verify_file_response);
    } else {
        console.log("here");
        if (file.verified == false) file.verified = true;
        else file.verified = null;
    }
};

const sendVerifiedAll = async (item: any, category: any) => {
    let verify = {
        message: "",
        action: "",
    };

    if (item.done == true) {
        verify.action = "verify";
    } else if (item.done == false) {
        verify.action = "unverify";
    }

    const confirm_file = await alert.value.dialog({
        header: "Are you sure?",
        message: `Confirm and ${verify.action} all files under ${category} ?`,
    });

    if (confirm_file) {
        try {
            const verify_all_response = await axios.post(REGULARS_API, {
                method: "send_verified_all",
                verify: verify,
                item: item,
                application: selectedValues.value.regularApplicants,
            });
            if (
                verify_all_response.data.output.multiple_affected_rows ==
                verify_all_response.data.output.total_selected
            ) {
                toast.add({
                    severity: "success",
                    summary: "Success",
                    detail: "Successfully updated related files.",
                    life: 3000,
                });
                await getRegularApplicants();
                retrievedAttachments.value = await retrieveAttachments(
                    selectedValues.value.regularApplicants
                );
            }
            console.log(verify_all_response);
        } catch (e: any) {
            console.error("sendVerifiedAll axios error", e);
        }
    } else {
        if (item.done == false) item.done = true;
        else item.done = null;
    }
};

const saveIPCRScores = async (item: { ipcr1: number; ipcr2: number }) => {
    let allowScores = true;
    if (item.ipcr1 === null) {
        toast.add({
            severity: "error",
            summary: "Error",
            detail: "Input score value for IPCR 1",
        });
        allowScores = false;
    }
    if (item.ipcr2 === null) {
        toast.add({
            severity: "error",
            summary: "Error",
            detail: "Input score value for IPCR 2",
        });
        allowScores = false;
    }

    if (allowScores) {
        const confirm_ipcr = await axios.post(REGULARS_API, {
            method: "save_ipcr_scores",
            item: item,
            application: selectedValues.value.regularApplicants,
        });
        if (confirm_ipcr.data.output.affected_rows == 1) {
            toast.add({
                severity: "success",
                summary: "Success",
                detail: `Successfully saved IPCR scores.`,
                life: 3000,
            });
            await getRegularApplicants();
            retrievedAttachments.value = await retrieveAttachments(
                selectedValues.value.regularApplicants
            );
        }
    }
};

const documentScorecard = ref(structuredClone(documentScorecard_Object));
const getDocumentScorecard = async (application: any) => {
    try {
        const current_scorecard_response = await axios.post(REGULARS_API, {
            method: "get_document_scorecard",
            application: application,
        });
        if (current_scorecard_response.data.errors.length == 0) {
            console.log(current_scorecard_response.data.output.ratings);
            console.log(documentScorecard.value.types);
            for (const x of current_scorecard_response.data.output.ratings) {
                for (const y of documentScorecard.value.types) {
                    if (x.qualtype == y.type) {
                        if (x.exceeds === 1) {
                            x.exceeds = true;
                        } else if (x.exceeds === 0) {
                            x.exceeds = false;
                        }

                        if (x.meets === 1) {
                            x.meets = true;
                        } else if (x.meets === 0) {
                            x.meets = false;
                        }

                        y.scores.exceeds = x.exceeds;
                        y.scores.meets = x.meets;
                    }
                }
            }

            documentScorecard.value.totalScore = parseFloat(
                current_scorecard_response.data.output.totalScore
            );
            documentScorecard.value.types[3].included =
                current_scorecard_response.data.output.eligibility == 1 ? true : false;
        }
    } catch (e: any) {
        console.error("getDocumentScorecard axios error", e);
    }
};

const saveDocumentScorecard = async () => {
    //validate empty checkboxes future

    const confirm_savedocscorecard = await alert.value.dialog({
        header: "Are you sure?",
        message: "Proceed and save ratings?",
    });

    if (confirm_savedocscorecard) {
        try {
            const scorecard_response = await axios.post(REGULARS_API, {
                method: "save_document_scorecard",
                documentscorecard: documentScorecard.value,
                application: selectedValues.value.regularApplicants,
            });
            if (scorecard_response.data.output.multiple_affected_rows > 0) {
                toast.add({
                    severity: "success",
                    summary: "Success",
                    detail: "Successfully saved scores for document scorecard.",
                    life: 3000,
                });
                await getRegularApplicants();

                for (const x of regularApplicants.value) {
                    if (
                        x.attemptid == selectedValues.value.regularApplicants.attemptid &&
                        x.appid == selectedValues.value.regularApplicants.appid
                    ) {
                        selectedValues.value.regularApplicants = x;
                    }
                }
            }
            console.log(scorecard_response);
        } catch (e: any) {
            console.error("saveDocumentScorecard axios error", e);
        }
    }
};

const getRequirementTypesNotOriginallyUploaded = async (application: any) => {
    const types_not_uploaded_response = await axios.post(REGULARS_API, {
        method: "get_requirement_types_not_originally_uploaded",
        application: application,
    });
    listOptions.value.applicantNonRequirementTypes =
        types_not_uploaded_response.data.output;
};

const newComplianceType = ref();
const addRequirementType = () => {
    //do in the future
    // console.log(newComplianceType.value)
    // console.log(selectedValues.value.regularApplicants)
    // console.log(retrievedAttachments.value)
    // retrievedAttachments.value['newKey'] = {
    //     type: 4
    // }
};

const sendCompliance = async () => {
    //Validate fields and notes here

    const confirm_for_compliance = await alert.value.dialog({
        header: "Confirm and send for compliance?",
        message: `This will set applicant's phase to compliance.`,
    });
    if (confirm_for_compliance) {
        try {
            const send_compliance_response = await axios.post(REGULARS_API, {
                method: "send_compliance",
                application: selectedValues.value.regularApplicants,
                for_compliance: retrievedAttachments.value,
            });
            if (send_compliance_response.data.output) {
                toast.add({
                    severity: "success",
                    summary: "Success",
                    detail: "Successfully sent applicant for compliance.",
                    life: 3000,
                });
                await getRegularApplicants();
                visibleDialogs.value.viewAttachments = false;
            }
        } catch (e: any) {
            console.log("sendCompliance axios error", e);
        }
    }
};

const setComplianceRejection = (item: any, file: any, type: number) => {
    switch (type) {
        case 1:
            item.compliance = true;
            file.compliance = true;
            file.reject = false;
            break;
        case 2:
            item.compliance = false;
            file.compliance = false;
            file.reject = true;
            break;
    }
};

const completelyRejectApplication = async () => {
    const confirm_complete_reject = await alert.value.dialog({
        message: "Confirm and reject current applicant?",
    });

    if (confirm_complete_reject) {
        const complete_reject_response = await axios.post(REGULARS_API, {
            method: "completelyRejectApplication",
            application: selectedValues.value.regularApplicants,
            failure: applicationRejection.value,
        });
        if (complete_reject_response.data.output.outcome) {
            toast.add({
                severity: "success",
                summary: "Success",
                detail: "Successfully rejected applicant.",
                life: 3000,
            });
            visibleDialogs.value.viewAttachments = false;
            await getRegularApplicants();
        }
    }
};

const sendReject = async (file: any) => {
    const confirm_reject_file = await alert.value.dialog({
        header: "Are you sure?",
        message: `This will directly reject the file, with no prompt for compliance. As a file has also been given no chance for compliance, the employee's application will also be forfeited.`,
    });

    if (confirm_reject_file) {
        try {
            const reject_response = await axios.post(REGULARS_API, {
                method: "sendReject",
                file: file,
            });

            if (reject_response.data.output.outcome) {
                toast.add({
                    severity: "success",
                    summary: "Success",
                    detail: "Successfully rejected file. Reflected to applicant.",
                    life: 3000,
                });
                visibleDialogs.value.viewAttachments = false;
                await getRegularApplicants();
                // toastSuccess('');
                // await retrieveAllNonMedicalApplicants();
                // await retrieveNonMedicalParameters();

                // visibletoggle.value.attachments = false;
            }
        } catch (e: any) {
            console.error("sendReject axios error", e);
        }
    }
};

const openAttachment = async (file: any) => {
    const result_file = await downloadFile(file.path, { name: file.name, download:false });
};

const previewSelectedFiles = ref<any>({
    category: "",
    files: [],
});
const canvasRefs = ref<any>([]);
const previewFiles = async (item: any, category: any, file: any) => {
    previewSelectedFiles.value.category = category;
    const selectedFiles = file ? [file] : item.files;

    try {
        const response = await axios.post(REGULARS_API, {
            method: "preview_files",
            files: selectedFiles,
        });

        if (response.data.error) {
            toast.add({
                severity: "warn",
                summary: "Preview Not Available",
                detail: response.data.message,
                life: 3000,
            });
            return;
        }

        previewSelectedFiles.value.files = response.data.output;
        visibleDialogs.value.previewFiles = true;
    } catch (error) {
        console.error("Error fetching preview files:", error);
        toast.add({
            severity: "error",
            summary: "Error",
            detail: "Failed to load preview files.",
            life: 3000,
        });
    }
};
const allowedExtensions = ["pdf", "png", "jpg", "jpeg"]; //original
// const allowedExtensions = ['doc', 'docx', 'png', 'jpg', 'jpeg', 'csv', 'txt', 'ppt', 'pptx']

const canPreviewFile = (mimeType: string, filename: string) => {
    try {
        const ext = filename.split(".").pop()?.toLowerCase();
        if (!ext) return false;
        return allowedExtensions.includes(ext);
    } catch (error) {
        console.error("canPreviewFile error:", error);
        return false;
    }
};

/*
|--------------------------------------------------------------------------
| Examination
|--------------------------------------------------------------------------
*/
const generateApplicantNumber = async (application: any) => {
    const generate_number_response = await axios.post(APPLICATION_NUMBER_API, {
        method: "generate_applicant_number",
        application: application,
    });
    return generate_number_response.data.output;
};

const regenerateApplicantNumber = async () => {
    selectedValues.value.regularApplicants.applicant_number =
        await generateApplicantNumber(selectedValues.value.regularApplicants);
};

const retrieveExaminationSchedules = async (): Promise<any> => {
    const exam_schedules_response = await axios.post(REGULARS_API, {
        method: "retrieve_examination_schedules",
    });
    return exam_schedules_response.data.output;
};

const sendforExam = async () => {
    if (selectedValues.value.selectedSchedule == null) {
        toast.add({
            severity: "error",
            summary: "Error",
            detail: "Please select an examination schedule for the applicant.",
            life: 3000,
        });
        return;
    }

    const confirm_send_exam_response = await alert.value.dialog({
        message: "Notify and send to applicant?",
    });

    if (confirm_send_exam_response) {
        const send_exam_response = await axios.post(REGULARS_API, {
            method: "send_for_exam",
            application: selectedValues.value.regularApplicants,
            exam_schedule: selectedValues.value.selectedSchedule,
        });

        if (send_exam_response) {
            toast.add({
                severity: "success",
                summary: "Success",
                detail: "Successfully changed status and added applicant for Exam",
                life: 3000,
            });
            await getRegularApplicants();
            visibleDialogs.value.examSchedule = false;
        }
    }
};

const regularsFunctions = {
    viewApplicationHistory: async (application: any) => {
        selectedValues.value.regularApplicants = application;
        visibleDialogs.value.applicationHistory = true;
    },

    toggleApplicationStatus: async (application: any) => {
        selectedValues.value.regularApplicants = application;
        if (application.application_status < application.original_status) {
            //User is attempting to go back a previous phase
            toast.add({
                severity: "error",
                summary: "Error",
                detail: `Unable to set ${application.applicant}'s application status to a previous phase.`,
                life: 3000,
            });
            application.application_status = application.original_status;
            return;
        } else if (application.application_status == application.original_status) {
            toast.add({
                severity: "info",
                summary: "Info",
                detail: "This is the current phase of the applicant.",
                life: 3000,
            });
            return;
        }

        console.log(application.application_status);

        switch (application.application_status) {
            case 1:
                const confirm_for_screening = await alert.value.dialog({
                    header: "Are you sure?",
                    message: `This will set applicant's phase to screening.`,
                });
                if (confirm_for_screening) await sendScreening(application);
                else application.application_status = application.original_status;
                break;

            case 2:
                // if(application.original_status < 2){
                //     toast.add({severity:'info', summary:'Info', detail:'Applicant has not been set for screening phase yet.', life: 3000})
                //     application.application_status = application.original_status;
                //     return
                // }

                try {
                    const verify_screening = await axios.post(REGULARS_API, { method: 'verify_screening_phase', application: application })
                    if (!verify_screening.data.output) {
                        retrievedAttachments.value = await retrieveAttachments(application)
                        await getRequirementTypesNotOriginallyUploaded(application);
                        visibleDialogs.value.viewAttachments = true
                        // await sendCompliance(application)
                    } else {
                        toast.add({ severity: 'error', summary: 'Error', detail: 'All files have been verified. Can no longer set for compliance', life: 3000 })
                        application.application_status = application.original_status;
                    }
                } catch (e: any) { console.error('verifyScreeningPhase axios error', e) }
                break;

            case 3:
                let proceedExam = 0;
                let passed = 2;
                let lackingExamination = [];

                console.log(application);
                if ([2, 3].includes(application.nature_of_appointment.natureid)) {
                    passed++;
                }

                try {
                    //turn to Promise.all someday?
                    //verify document scorecard
                    //verify if done with compliances (if any)
                    //verify if done with ipcr scores (if nature is promotion or transfer)
                    loadingElements.value.selectionExamSchedule = true;
                    const verify_docscorecard_response = await axios.post(REGULARS_API, {
                        method: "verify_document_scorecard",
                        application: application,
                    });
                    const verify_done_compliances_response = await axios.post(
                        REGULARS_API,
                        { method: "verify_done_compliances", application: application }
                    );
                    const verify_graded_ipcr_response = await axios.post(REGULARS_API, {
                        method: "verify_done_ipcr",
                        application: application,
                    });

                    if (!verify_docscorecard_response.data.output) {
                        lackingExamination.push("Document Scorecard not yet graded.");
                    } else {
                        proceedExam++;
                    }

                    if (
                        verify_done_compliances_response.data.output.not_verified ||
                        verify_done_compliances_response.data.output.not_done_compliance
                    ) {
                        lackingExamination.push(
                            "Verification process of attachments not yet done."
                        );
                    } else {
                        proceedExam++;
                    }

                    if (!verify_graded_ipcr_response.data.output) {
                        lackingExamination.push(
                            "IPCR grades not yet graded for applicant assigned as Promotion/Transfer."
                        );
                    } else {
                        proceedExam++;
                    }

                    console.log(proceedExam);
                    console.log(passed);
                    console.log(lackingExamination);
                    if (proceedExam >= passed) {
                        application.applicant_number = await generateApplicantNumber(
                            application
                        );
                        listOptions.value.examinationSchedules =
                            await retrieveExaminationSchedules();
                        loadingElements.value.selectionExamSchedule = false;
                        visibleDialogs.value.examSchedule = true;
                    } else {
                        for (const er of lackingExamination) {
                            toast.add({
                                severity: "error",
                                summary: "Error",
                                detail: er,
                                life: 3000,
                            });
                        }
                        application.application_status = application.original_status;
                    }
                } catch (e: any) {
                    console.error("");
                }
                break;

            case 4:
                // selectedValues.value.regularApplicants.application_status = selectedValues.value.regularApplicants.original_status
                /// ?? why not working when resetting
                application.application_status = application.original_status;

                toast.add({
                    severity: "info",
                    summary: "On hold",
                    detail:
                        "Functionality on hold, for applicants going to skip examination",
                    life: 3000,
                });
                // console.log(application.original_status)
                // console.log(application.original_status)

                // console.log(application.original_status)
                // console.log(application.original_status)
                break;
        }
    },

    viewAttachments: async (application: any) => {
        selectedValues.value.regularApplicants = application;
        retrievedAttachments.value = await retrieveAttachments(application);
        visibleDialogs.value.viewAttachments = true;
    },

    toggleDocumentScorecard: async (application: any) => {
        await getDocumentScorecard(application);
        selectedValues.value.regularApplicants = application;
        visibleDialogs.value.documentScorecard = true;
    },
    encodeExamResults: async (application: any) => {
        router.push({ name: "Examination Results" });
    },
    encodeCharacterInvestigation: async (application: any) => {
        router.push({ name: "Character Investigation" });
    },
};

const getRegularApplicants = async () => {
    try {
        const regular_applicants_response = await axios.post(REGULARS_API, {
            method: "get_regular_applicants",
        });
        regularApplicants.value = regular_applicants_response.data.output;
    } catch (e: any) {
        console.error("getRegularApplicants axios error", e);
    }
};

const getList = async (type: any) => {
    try {
        const methodMap: Record<string, any> = {
            nature_of_appointment: "get_list_nature_of_appointment",
        };

        const response = await axios.post(REGULARS_API, {
            method: methodMap[type],
        });
        switch (type) {
            case "nature_of_appointment":
                listOptions.value.natureOfAppointment = response.data.output;
                break;
        }
    } catch (e: any) {
        console.error("getList axios error", e);
    }
};

const getAllLists = async () => {
    try {
        await Promise.all([getList("nature_of_appointment")]);
    } catch (e: any) {
        console.error("Error fetching data:", e);
    }
};

// let state: any = reactive({
//   regular_applicants: []
// });
let regular_applicants = ref<any>([]);

const tableKey = ref(0);
onMounted(async () => {
    const cols = await getRegularApplicantsColumns();
    regular_applicants.value = [...cols]; // Creates a new reference
    tableKey.value++; // Force a full component re-render

    await getRegularApplicants();
    await getAllLists();
});
</script>

<style>
/* Scoped tooltip customization */
.p-tooltip {
  white-space: nowrap !important;
  max-width: none !important;
}
</style>
