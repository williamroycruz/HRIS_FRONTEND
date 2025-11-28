<template>

    <TableList
        :values="payrollEmployees"
        :cols="employee_management_cols"
        :rows="10"
        :selectable="true"
        @retrieveSelected="(n) => selectedPayrollEmployees = n"
        @returnAction="(r) => resolveAction(functions, r)"
    >
        <template #header>
            <div class="flex justify-between">
                <div class="flex items-center gap-2">
                    <p>Succession Management Module</p>
                    <!-- <Button text v-tooltip.bottom="'nice'"><i class="pi pi-filter"></i></Button> -->
                </div>
                <div>
                    <Button severity="info" size="small" class="text-sm" @click="toggleMultipleUpdate"><i class="pi pi-user-edit"></i>Update Multiple Access</Button>
                </div>
            </div>
        </template>
    </TableList>

    <!--Update Individual Access-->
    <Dialog v-model:visible="visibleDialogs.individualAccess" modal header="Edit Individual Access" :style="{width:'50%'}" @hide="resetAccessSchema">
        <!-- {{ accessSchema }} -->
        <div class="flex flex-col gap-8 mt-5">
            <div class="flex items-center gap-2">
                <span class="w-3/12 ">Employee name:</span>
                <div class="w-full relative">
                    <span class="text-xs absolute top-[-50%] left-[2%] text-gray-500">{{accessSchema.department}}</span>
                    <InputText v-model="accessSchema.employee_name" class="text-sm w-full" disabled readonly></InputText>
                </div>

            </div>
            <div class="flex items-center gap-2">
                <span class="w-3/12 ">Division Head:</span>
                <div class="w-full flex gap-2">
                    <FloatLabel class="w-full text-sm ">
                        <Select v-model="accessSchema.divisionhead" inputId="over_label" :options="listOfDivisionHeads" optionLabel="name" class="w-full text-sm" :virtualScrollerOptions="{ itemSize: 39 }" :pt="{option:{class:'text-sm'}}" filter/>
                        <label for="over_label"><span class="text-xs">{{divisionheadDepartment}}</span></label>
                    </FloatLabel>
                    <Button @click="clearIndividualAccess(1)" severity="danger" text><i class="pi pi-times"></i></Button>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <span class="w-3/12 ">Department Head:</span>
                <div class="w-full flex gap-2">
                    <FloatLabel class="w-full text-sm">
                        <Select v-model="accessSchema.departmenthead" inputId="over_label" :options="listOfDepartmentHeads" optionLabel="name"  class="w-full text-sm" :virtualScrollerOptions="{ itemSize: 39 }" filter/>
                        <label for="over_label"><span class="text-xs">{{departmentHeadDepartment}}</span></label>
                    </FloatLabel>
                    <Button @click="clearIndividualAccess(2)" severity="danger" text><i class="pi pi-times"></i></Button>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <span class="w-3/12 ">Unit:</span>
                <div class="w-full flex gap-2">
                    <FloatLabel class="w-full text-sm">
                        <Select v-model="accessSchema.unithead" inputId="over_label" :options="listOfUnitHeads" optionLabel="unithead_name" class="w-full text-sm" :virtualScrollerOptions="{ itemSize: 39 }" filter/>
                        <label for="over_label"><span class="text-xs">{{unitHeadDepartment}}</span></label>
                    </FloatLabel>
                    <Button @click="clearIndividualAccess(3)" severity="danger" text><i class="pi pi-times"></i></Button>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <span class="w-3/12 ">Sub Unit:</span>
                <div class="w-full flex gap-2">
                    <FloatLabel class="w-full text-sm">
                        <Select v-model="accessSchema.subunithead" inputId="over_label" :options="listOfSubunitHeads" optionLabel="subunithead_name" class="w-full text-sm" :virtualScrollerOptions="{ itemSize: 39 }" filter/>
                        <label for="over_label"><span class="text-xs">{{subunitHeadDepartment}}</span></label>
                    </FloatLabel>
                    <Button @click="clearIndividualAccess(4)" severity="danger" text><i class="pi pi-times"></i></Button>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <span class="w-3/12 ">Access:</span>
                <InputText :value="reflectAccessLabel" class="w-full text-sm" disabled readonly></InputText>
                <!-- <FloatLabel class="w-full text-sm">
                    <Select v-model="accessSchema.payrollid" inputId="over_label" :options="listOfEmployees" optionLabel="name" class="w-full text-sm" :virtualScrollerOptions="{ itemSize: 39 }" filter/>
                    <label for="over_label"><span class="text-xs">Over Label</span></label>
                </FloatLabel> -->
            </div>
        </div>
        <Divider></Divider>
        <div class="flex justify-end">
            <Button size="small" class="text-sm" @click="saveIndividualAccess">Save Access</Button>
        </div>
    </Dialog>

    <!--Update Multiple Access-->
    <Dialog v-model:visible="visibleDialogs.multipleAccess" modal :style="{width:'90%'}">
        <!-- {{ accessSchema }} -->
        <template #header>
            <div class="flex items-center justify-between w-full">
                <div class="flex w-5/12">
                    <p>Edit Multiple Access</p>
                </div>

                <div class="flex items-center justify-end w-7/12 gap-2">
                    <p v-if="!csvSchema.visible" class="text-sm">Prefer updating through CSV format?</p>
                    <FileUpload
                        ref="fileupload"
                        mode="basic"
                        chooseLabel="Insert CSV Template"
                        chooseIcon="pi pi-download text-xs"
                        accept=".csv"
                        :maxFileSize="1000000"
                        customUpload
                        @uploader="onUploadCSV"
                        class="text-xs p-button-text"
                        auto
                    />
                    <Button class="text-xs" v-tooltip.bottom="'Download CSV Template'" severity="info" size="small" @click="downloadCSVTemplate" text><i class="pi pi-download text-xs"></i>Download CSV Template</Button>
                    <Button v-if="csvSchema.visible" class="text-xs" text size="small" severity="secondary" @click="resetCSV"><i class="pi pi-replay text-sm"></i>Reset CSV</Button>
                    <Button v-if="csvSchema.visible" text class="text-xs" size="small" @click="addAccessCSV" :disabled="csvSchema.errors.length > 0"><i class="pi pi-plus text-xs"></i>Add Access</Button>
                </div>

            </div>
        </template>
        
        <!-- {{ selectedPayrollEmployees }} -->
        <template v-if="csvSchema.visible">
            <table
                class="table w-full my-3"
                style="border-collapse: collapse"
            >
                <thead>
                <template v-for="headers, key in csvSchema.data.main_headers">
                    <th class="text-sm border-solid border border-gray-300 whitespace-nowrap p-2" colspan="3">
                    {{ headers }}
                    </th>
                </template>
                </thead>
                <tbody>
                <tr>
                    <template v-for="columns in csvSchema.data.columns">
                    <td class="text-xs text-center border-solid border border-gray-300 whitespace-nowrap p-2">{{ columns }}</td>
                    </template>
                    <td class="text-xs text-center border-solid border border-gray-300 whitespace-nowrap p-2"></td>
                </tr>
                <!-- {{csvSchema.data.employees}} -->
                <template v-for="employee in csvSchema.data.employees">
                    <tr :class="employee.valid ? 'bg-green-100' : 'bg-red-100'">
                    <template v-for="details in employee.row">
                        <td
                        class="text-xs text-left border-solid border-gray-300 p-2"
                        :class="details.valid ? 'bg-green-100' : 'bg-red-300'"
                        >
                        {{ details.value }}
                        </td>
                    </template>
                    </tr>
                </template>
                </tbody>
            </table>
        </template>
        <template v-else>
            <div class="flex gap-5 items-start">
                <div :class="selectedPayrollEmployees.length != 0 ? 'w-5/12': 'w-full'">
                    <TableList
                    :values="selectedPayrollEmployees"
                    :cols="multiple_employees_preview_cols"
                    ></TableList>
                </div>
                <div v-if="selectedPayrollEmployees.length != 0" :class="selectedPayrollEmployees.length != 0 ? 'w-7/12': ''" class="flex">
                    <div class="flex flex-col gap-8 mt-5 w-full"> <!--Same format with individual access-->
                        <div class="flex items-center gap-2">
                            <span class="w-3/12 ">Division Head:</span>
                            <div class="w-full flex gap-2">
                                <FloatLabel class="w-full text-sm ">
                                    <Select v-model="accessSchema.divisionhead" inputId="over_label" :options="listOfDivisionHeads" optionLabel="name" class="w-full text-sm" :virtualScrollerOptions="{ itemSize: 39 }" :pt="{option:{class:'text-sm'}}" filter/>
                                    <label for="over_label"><span class="text-xs">{{divisionheadDepartment}}</span></label>
                                </FloatLabel>
                                <Button @click="clearIndividualAccess(1)" severity="danger" text><i class="pi pi-times"></i></Button>
                            </div>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="w-3/12 ">Department Head:</span>
                            <div class="w-full flex gap-2">
                                <FloatLabel class="w-full text-sm">
                                    <Select v-model="accessSchema.departmenthead" inputId="over_label" :options="listOfDepartmentHeads" optionLabel="name"  class="w-full text-sm" :virtualScrollerOptions="{ itemSize: 39 }" filter/>
                                    <label for="over_label"><span class="text-xs">{{departmentHeadDepartment}}</span></label>
                                </FloatLabel>
                                <Button @click="clearIndividualAccess(2)" severity="danger" text><i class="pi pi-times"></i></Button>
                            </div>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="w-3/12 ">Unit:</span>
                            <div class="w-full flex gap-2">
                                <FloatLabel class="w-full text-sm">
                                    <Select v-model="accessSchema.unithead" inputId="over_label" :options="listOfUnitHeads" optionLabel="unithead_name" class="w-full text-sm" :virtualScrollerOptions="{ itemSize: 39 }" filter/>
                                    <label for="over_label"><span class="text-xs">{{unitHeadDepartment}}</span></label>
                                </FloatLabel>
                                <Button @click="clearIndividualAccess(3)" severity="danger" text><i class="pi pi-times"></i></Button>
                            </div>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="w-3/12 ">Sub Unit:</span>
                            <div class="w-full flex gap-2">
                                <FloatLabel class="w-full text-sm">
                                    <Select v-model="accessSchema.subunithead" inputId="over_label" :options="listOfSubunitHeads" optionLabel="subunithead_name" class="w-full text-sm" :virtualScrollerOptions="{ itemSize: 39 }" filter/>
                                    <label for="over_label"><span class="text-xs">{{subunitHeadDepartment}}</span></label>
                                </FloatLabel>
                                <Button @click="clearIndividualAccess(4)" severity="danger" text><i class="pi pi-times"></i></Button>
                            </div>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="w-3/12 ">Access:</span>
                            <InputText :value="reflectAccessLabel" class="w-full text-sm" disabled readonly></InputText>
                            <!-- <FloatLabel class="w-full text-sm">
                                <Select v-model="accessSchema.payrollid" inputId="over_label" :options="listOfEmployees" optionLabel="name" class="w-full text-sm" :virtualScrollerOptions="{ itemSize: 39 }" filter/>
                                <label for="over_label"><span class="text-xs">Over Label</span></label>
                            </FloatLabel> -->
                        </div>
                        <Button size="small" class="text-sm" @click="saveMultipleAccess">Save multiple access</Button>
                    </div>
                </div>
            </div>
        </template>


    </Dialog>

</template>
<script setup lang="ts">
import { ref, onMounted, inject, computed } from "vue"
import axios from "@/services/axios"
import TableList from "@/reusables/components/TableList.vue";
import { employee_management_cols, multiple_employees_preview_cols } from "@/schema/cols/rsp/columns";
import { resolveAction } from "@/schema/cols/functions";
import { SUCCESSION_MANAGEMENT_API, SUCCESSION_ACCESS_CSV_API } from "@/api_config";
import downloadFile from "@/services/download_file";

const alert: any = inject('alert')
const toast: any = inject('toast')

const visibleDialogs = ref({
    individualAccess: false,
    multipleAccess: false
})

const csvSchema = ref<{visible: boolean, width: string, data:any, errors: any[]}>({
  visible: false,
  width: "50%",
  data: [],
  errors: [],
});

const resetCSV = () => {
  csvSchema.value.visible = false;
  csvSchema.value.data = [];
  csvSchema.value.errors = [];
};

const downloadCSVTemplate = async() =>{
    let template_path = 'rsp/succession/succession_csv_template.csv'
    const download_template = await downloadFile(template_path, {name: 'Multiple_update_csv_template'})
}


const onUploadCSV = async(csvs: any) =>{
    console.log('nice')
    const formData = new FormData();
    csvs.files.forEach((x: any) => {
        formData.append("csv[]", x);
    });

    const csv_upload_response = await axios.post(SUCCESSION_ACCESS_CSV_API, formData);

    console.log(csv_upload_response.data.errors.length)
    // if(csv_upload_response.data.errors.length == 0){
    csvSchema.value.data = csv_upload_response.data.output
    csvSchema.value.errors = csv_upload_response.data.errors;
    csvSchema.value.visible = true;

    console.log(csv_upload_response.data.output)

    if(csv_upload_response.data.errors.length > 30){ //failsafe so that toasts aren't too spammed
        toast.add({severity:'error', summary:'Error', detail:'Too much errors on template. Please recheck and aborting import.', life: 10000})
    }else{
        for(const e of csv_upload_response.data.errors){
            toast.add({severity:'error', summary:'Error', detail: e, life: 3000})
        }
    }
}

const addAccessCSV = async() =>{
    const confirm_update_csv = await alert.value.dialog({
        header: 'Confirm and Update?',
        message: 'This will only update the succession table with only the rows with valid entries.'
    })

    if(confirm_update_csv){
        const update_csv_response = await axios.post(SUCCESSION_MANAGEMENT_API, {method:'addAccessCSV', employees: csvSchema.value.data.employees})
        console.log(update_csv_response)
        if(update_csv_response.data.output.successful > 0){
            for(const x of update_csv_response.data.output.details){
                toast.add({severity: 'success', summary: 'Success', detail: `Updated succession access for ${x.name}`, life: 5000})
            }
            await getPayrollEmployees();
            visibleDialogs.value.multipleAccess = false

        }
    }
}

const accessSchema = ref<any>({
    payrollid: null,
    divisionhead: {
        payrollid: null,
        name: null,
        department: null,
        division_id: null,
    },
    departmenthead: {
        payrollid: null,
        status: null,
        department_id: null,
        department: null,
        name: null,
    },
    unithead: {
        payrollid: null,
        department: null,
        unit_id: null,
        head_id: null,
        department_id: null,
        unithead_name: null,
        unit_name: null
    },
    subunithead: {
        payrollid: null,
        department: null,
        subhead: null,
        department_id: null,
        unit_id: null,
        unithead_name: null,
        sub_unit_id: null,
        subunithead_name: null,
        subunit_name: null
    },
    departmenthead_dept: null,
    accesspis: null,
    accessupdated: null,
    employeeclassification: null,
    employee_name: null,
    department: null,
    position: null,
})

const resetAccessSchema = () =>{ //clone object instead later
    accessSchema.value.payrollid = null
    accessSchema.value.divisionhead.payrollid = null
    accessSchema.value.divisionhead.name = null
    accessSchema.value.divisionhead.department = null
    accessSchema.value.divisionhead.division_id = null

    accessSchema.value.departmenthead.payrollid = null
    accessSchema.value.departmenthead.status = null
    accessSchema.value.departmenthead.department_id = null
    accessSchema.value.departmenthead.department = null
    accessSchema.value.departmenthead.name = null

    accessSchema.value.unithead.payrollid = null
    accessSchema.value.unithead.department = null
    accessSchema.value.unithead.unit_id = null
    accessSchema.value.unithead.head_id = null
    accessSchema.value.unithead.department_id = null
    accessSchema.value.unithead.unithead_name = null
    accessSchema.value.unithead.unit_name = null

    accessSchema.value.subunithead.payrollid = null
    accessSchema.value.subunithead.department = null
    accessSchema.value.subunithead.subhead = null
    accessSchema.value.subunithead.department_id = null
    accessSchema.value.subunithead.unit_id = null
    accessSchema.value.subunithead.unithead_name = null
    accessSchema.value.subunithead.sub_unit_id = null
    accessSchema.value.subunithead.subunithead_name = null
    accessSchema.value.subunithead.subunit_name = null


    accessSchema.value.departmenthead_dept = null
    accessSchema.value.accesspis = null
    accessSchema.value.accessupdated = null
    accessSchema.value.employeeclassification = null
    accessSchema.value.employee_name = null
    accessSchema.value.department = null
    accessSchema.value.position = null
}

const toggleMultipleUpdate = () =>{
    visibleDialogs.value.multipleAccess = true
}

const functions = {
    toggleEmployeeClassification: async(employee: any) =>{
        console.log(employee)
        const confirm_toggle_classification = await alert.value.dialog({
            message: 'Change employee classification?'
        })

        if(confirm_toggle_classification){
            try{
                const toggle_classification_response = await axios.post(SUCCESSION_MANAGEMENT_API, {method: 'toggleEmployeeClassification', employee: employee })
                if(toggle_classification_response.data.output.affected_rows == 1){
                    toast.add({severity:'success', summary: 'Success', detail: 'Successfully updated employee classification', life: 3000})
                }
            }catch(e: any){ console.error('toggelEmployeeClassification axios error', e) }
        }else{employee.employeeclassification = !employee.employeeclassification}
    },
    updateEmployeeAccess: async(employee: any) =>{
        console.log(employee)

        if (employee.divisionhead_payrollid != null) {
            accessSchema.value.divisionhead = {
                ...accessSchema.value.divisionhead,
                payrollid: String(employee.divisionhead_payrollid),
                name: employee.divisionhead_name,
                department: employee.divisionhead_department,
                division_id: String(employee.division_id),
            };
        }

        if (employee.departmenthead_payrollid != null) {
            accessSchema.value.departmenthead = {
                ...accessSchema.value.departmenthead,
                payrollid: String(employee.departmenthead_payrollid),
                status: employee.departmenthead_status,
                name: employee.departmenthead_name,
                department: employee.departmenthead_department,
                department_id: String(employee.departmenthead_department_id),
            };
        }

        if (employee.unit_head_payrollid != null) {
            console.log('unithead')
            accessSchema.value.unithead = {
            ...accessSchema.value.unithead,
            payrollid: String(employee.unit_head_payrollid),
            department: employee.unit_department,
            unithead_name: employee.unithead_name,
            unit_id: String(employee.unit_id),
            unit_name: employee.unit_name,
            head_id: String(employee.unit_head_id),
            department_id: String(employee.unit_department_id),
            };
        }

        if (employee.subunit_head_payrollid != null) {
            accessSchema.value.subunithead = {
            ...accessSchema.value.subunithead,
            payrollid: String(employee.subunit_head_payrollid),
            department: employee.subunit_department,
            subhead: String(employee.subhead),
            department_id: String(employee.sub_unit_department_id),
            unit_id: String(employee.sub_unit_unit_id),
            unit_name: employee.unit_name,
            unithead_name: employee.unithead_name,
            sub_unit_id: String(employee.sub_unit_id),
            subunit_name: employee.subunit_name,
            subunithead_name: employee.subunithead_name,
            };
        }
  
        accessSchema.value.accesspis = employee.accesspis;
        accessSchema.value.accessupdated = employee.accessupdated;
        accessSchema.value.department = employee.department;
        accessSchema.value.employee_name = employee.employee_name;
        accessSchema.value.payrollid = employee.payrollid;
        accessSchema.value.position = employee.position;

        visibleDialogs.value.individualAccess = true
    }
}

const divisionheadDepartment = computed(() => {
    if(accessSchema.value.divisionhead.payrollid != null){
        const selectedDivisionHead: any = listOfDivisionHeads.value.find((option: any) => { return option.payrollid == accessSchema.value.divisionhead.payrollid})
        return selectedDivisionHead ? selectedDivisionHead.department : null;
    }
    return "Set Division Head";
})

const departmentHeadDepartment = computed(()=>{
    if(accessSchema.value.departmenthead.payrollid != null){
        const selectedDepartmentHead: any = listOfDepartmentHeads.value.find((option: any) => { return option.payrollid == accessSchema.value.departmenthead.payrollid })
        return selectedDepartmentHead ? selectedDepartmentHead.department : null
    }
    return "Set Department Head";
})

const unitHeadDepartment = computed(()=>{
    if(accessSchema.value.unithead.payrollid != null){
        const selectedUnitHead: any = listOfUnitHeads.value.find((option: any) => { return option.payrollid == accessSchema.value.unithead.payrollid })
        return selectedUnitHead ? selectedUnitHead.department : null
    }
    return "Set Unit Head";
})
    
const subunitHeadDepartment = computed(()=>{
    if(accessSchema.value.subunithead.payrollid != null){
        const selectedSubunitHead: any = listOfSubunitHeads.value.find((option: any) => { return option.payrollid == accessSchema.value.subunithead.payrollid })
        return selectedSubunitHead ? selectedSubunitHead.department : null
    }
    return "Set Subunit Head";
})

const clearIndividualAccess = (type: any) =>{
    switch(type){
        case 1:
            accessSchema.value.divisionhead = {
                payrollid: null,
                name: null,
                department: null,
                division_id: null,
            };
            accessSchema.value.departmenthead = {
                payrollid: null,
                status: null,
                department_id: null,
                department: null,
                name: null,
            };
            accessSchema.value.unithead = {
                payrollid: null,
                department: null,
                unit_id: null,
                head_id: null,
                department_id: null,
                unithead_name: null,
                unit_name: null
            };
            accessSchema.value.subunithead = {
                payrollid: null,
                department: null,
                subhead: null,
                department_id: null,
                unit_id: null,
                unit_name: null,
                unithead_name: null,
                sub_unit_id: null,
                subunit_name: null,
                subunithead_name: null
            };
        break;
        case 2:
            accessSchema.value.departmenthead = {
                payrollid: null,
                status: null,
                department_id: null,
                department: null,
                name: null,
            };
            accessSchema.value.unithead = {
                payrollid: null,
                department: null,
                unit_id: null,
                head_id: null,
                department_id: null,
                unithead_name: null,
                unit_name: null
            };
            accessSchema.value.subunithead = {
                payrollid: null,
                department: null,
                subhead: null,
                department_id: null,
                unit_id: null,
                unit_name: null,
                unithead_name: null,
                sub_unit_id: null,
                subunit_name: null,
                subunithead_name: null
            };
        break;
        case 3:
            accessSchema.value.unithead = {
                payrollid: null,
                department: null,
                unit_id: null,
                head_id: null,
                department_id: null,
                unithead_name: null,
                unit_name: null
            };
            accessSchema.value.subunithead = {
                payrollid: null,
                department: null,
                subhead: null,
                department_id: null,
                unit_id: null,
                unit_name: null,
                unithead_name: null,
                sub_unit_id: null,
                subunit_name: null,
                subunithead_name: null
            };
        break;
        case 4:
            accessSchema.value.subunithead = {
                payrollid: null,
                department: null,
                subhead: null,
                department_id: null,
                unit_id: null,
                unit_name: null,
                unithead_name: null,
                sub_unit_id: null,
                subunit_name: null,
                subunithead_name: null
            };
        break;
    }
}

const reflectAccessLabel = computed(() =>{ //even if cased on query, we need to reflect dynamically here
    if(accessSchema.value.divisionhead.payrollid != null && accessSchema.value.departmenthead.payrollid != null && accessSchema.value.unithead.payrollid != null && accessSchema.value.subunithead.payrollid != null){
        accessSchema.value.accesspis = 4
        accessSchema.value.accesslabel = 'Employee'
        return 'Employee'
    }else if(accessSchema.value.divisionhead.payrollid != null && accessSchema.value.departmenthead.payrollid != null && accessSchema.value.unithead.payrollid != null){
        accessSchema.value.accesspis = 3
        accessSchema.value.accesslabel = 'Supervisor'
        return 'Supervisor'
    }else if(accessSchema.value.divisionhead.payrollid != null && accessSchema.value.departmenthead.payrollid != null){
        accessSchema.value.accesspis = 2
        accessSchema.value.accesslabel = 'Middle Manager'
        return 'Middle Manager'
    }else if(accessSchema.value.divisionhead.payrollid != null){
        accessSchema.value.accesspis = 1
        accessSchema.value.accesslabel = 'Division Chief'
        return 'Division Chief'
    }

    accessSchema.value.accesspis = null
    return "No Access"
})

const saveIndividualAccess = async() =>{
    const confirm_save_individual_access = await alert.value.dialog({
        message: 'Confirm and save access?'
    })

    if(confirm_save_individual_access){
        try{
            const save_individual_access_response = await axios.post(SUCCESSION_MANAGEMENT_API, {method: 'saveIndividualAccess', access: accessSchema.value})
            if(save_individual_access_response.data.output.affected_rows == 1){
                toast.add({severity:'success', summary:'Success', detail: 'Successfully saved access details.', life: 3000})
                await getPayrollEmployees()
            }
        }catch(e:any){ console.error('saveIndividualAccess axios error', e) }
        console.log(accessSchema.value)
    }
}

const saveMultipleAccess = async() =>{
    const confirm_save_multiple_access = await alert.value.dialog({
        message: 'Confirm and save multiple access?'
    })

    if(confirm_save_multiple_access){
        try{
            const save_multiple_access_response = await axios.post(SUCCESSION_MANAGEMENT_API, {method: 'saveMultipleAccess', employees: selectedPayrollEmployees.value, access: accessSchema.value})
            if(save_multiple_access_response.data.output.affected_rows == save_multiple_access_response.data.output.total_selected){
                toast.add({severity:'success', summary: 'Success', detail: 'Successfully updated multiple access details', life: 3000})
                await getPayrollEmployees();
                visibleDialogs.value.multipleAccess = false
            }
        }catch(e:any){ console.error('saveMultipleAccess axios error', e) }
    }
}

const payrollEmployees = ref([])
const selectedPayrollEmployees = ref([])
const getPayrollEmployees = async() =>{
    try{
        const employees_response = await axios.get(SUCCESSION_MANAGEMENT_API, {params:{method:'getPayrollEmployees'}})
        payrollEmployees.value = employees_response.data.output
        console.log(SUCCESSION_MANAGEMENT_API)
    }catch(e: any){ console.error('getPayrollEmployees axios error', e) }
}

const listOfEmployees = ref([]) //just creating separate array container for options so as not to touch payrollEmployees
const listOfPositions = ref([])
const listOfDepartments = ref([])
const listOfDivisionHeads = ref([])
const listOfDepartmentHeads = ref([])
const listOfUnitHeads = ref([])
const listOfSubunitHeads = ref([])


// const filtered
const getList = async(type: any) =>{
    try{
        const methodMap: Record<string, any> = {
            employees: 'getListOfEmployees',
            positions: 'getListOfPositions',
            departments: 'getListOfDepartments',
            divisionheads: 'getListOfDivisionHeads',
            departmentheads: 'getListOfDepartmentHeads',
            unitheads: 'getListOfUnitHeads',
            subunitheads: 'getListOfSubunitHeads'
        }

        const response = await axios.get(SUCCESSION_MANAGEMENT_API, {params:{method: methodMap[type]}})
        switch(type){
            case 'employees':
                listOfEmployees.value = response.data.output
            break;
            case 'positions':
                listOfPositions.value = response.data.output
            break;
            case 'departments':
                listOfDepartments.value = response.data.output
            break;
            case 'divisionheads':
                listOfDivisionHeads.value = response.data.output
            break;
            case 'departmentheads':
                listOfDepartmentHeads.value = response.data.output
            break;
            case 'unitheads':
                listOfUnitHeads.value = response.data.output
            break;
            case 'subunitheads':
                listOfSubunitHeads.value = response.data.output
            break;
        }


    }catch(e:any){ console.error('getList axios error', e) }
}

const getAllLists = async() =>{
    try{
        await Promise.all([
            getList('employees'),
            getList('positions'),
            getList('departments'),
            getList('divisionheads'),
            getList('departmentheads'),
            getList('unitheads'),
            getList('subunitheads')

        ])
    }catch(e: any){ console.error('getAllList axios error', e) }
}

onMounted(async()=>{
    await getPayrollEmployees()
    await getAllLists()
})


</script>