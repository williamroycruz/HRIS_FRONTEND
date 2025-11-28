/*
|--------------------------------------------------------------------------
| IpcrTargets.vue
|--------------------------------------------------------------------------
*/

import { IPCR_TARGETS_API } from "@/api_config"
import axios from "@/services/axios"



export const ipcr_targets_cols = [
    {
        field:'payroll_id',
        header:'Payroll ID'
    },
    {
        field:'',
        header:'Name',
        actions:[
            {
                type:'button',
                label:(obj: any)=>{ return obj.full_name },
                link:true,
                click:(obj: any)=>{return {'viewIpcrTargets': Number(obj.target_id) ?? null}}
                
            }
        ]
    },
    {
        field:'position',
        header:'Position'
    },
    {
        field:'division',
        header:'Division'
    },
    {
        field:'department',
        header:'Department'
    },
    {
        field:'date_accomplished',
        header:'Date Accomplished'
    },
    {
        field:'semester',
        header:'IPCR Duration'
    },
    {
        field:'pm_remarks',
        header:'HR-PM Staff Action',
        actions:[
            {
                type:'select',
                model:'pm_remarks',
                enter:(obj: any)=>{return {'saveHrTargetsRemarks': obj}},
                uniqueOptions: true,
                options: [
                    { id: 'na', name: "N/A", },
                    { id: 'for_review', name: "For Review", },
                    { id: 'reviewed', name: "Reviewed", },
                    { id: 'for_follow_up', name: "For follow-up", },
                ],
                optionLabel: "name",
                optionValue: "id",
                class: 'p-2',
                change:  (model: {pm_remarks: string} & Record<string, any>) => {
                    if (model.pm_remarks) {
                        const confirmed = true
                        if (confirmed) {
                            return {'saveHrTargetsRemarks': model}
                        }
                    }

                }
            }
        ],
      
    },
    {
        field:'hr_remarks_full_name',
        header:'HR-PM Staff'
    },
    {
        field:'remarks_at',
        header:'Date'
    }
]

/*
|--------------------------------------------------------------------------
| IpcrAccomplishmentsReports.vue
|--------------------------------------------------------------------------
*/

export const ipcr_accomplishments_reports_cols = [
    {
        field:'payroll_id',
        header:'Payroll ID'
    },
    {
        field:'',
        header:'Name',
        actions:[
            {
                type:'button',
                condition:()=>{return true},
                label:(obj: any)=>{return obj.full_name},
                link: true,
                click:(obj: any)=>{return {'viewIpcrAccomplishmentsReports': obj}}
            }
        ]
    },
    {
        field:'position',
        header:'Position'
    },
    {
        field:'department',
        header:'Department'
    },
    {
        field:'division',
        header:'Division'
    },
    {
        field:'date_submitted',
        header:'Date Accomplished'
    },
    {
        field:'',
        header:'IPCR Duration'
    },
    {
        field:'',
        header:'Eligibility'
    },
    {
        field:'',
        header:'HR-PM-Staff Action',
    },
    {
        field:'',
        header:'HR-PM-Staff'
    },
    {
        field:'',
        header:'Date'
    }
] 

/*
|--------------------------------------------------------------------------
| EmployeesForIpcr.vue
|--------------------------------------------------------------------------
*/
export const employees_for_ipcr_cols = [
    {
        field:'id',
        header:'Payroll ID'
    },
    {
        field:'full_name',
        header:'Employee Name'
    },
    {
        field:'position',
        header:'Position'
    },
    {
        field:'department',
        header:'Department'
    },
    {
        field:'division',
        header:'Division'
    },
    {
        field:'',
        header:'For Targets',
        actions:[
            {
                type:'toggle_switch',
                model:'checked_targets',
                change:(obj: any)=>{ return {'confirmChangeFor': {action:'targets', employee:obj}}}
            }
        ]
    },
    {
        field:'',
        header:'For Accomplishments',
        actions:[
            {
                type:'toggle_switch',
                model:'checked_accomplishments',
                change:(obj: any)=> { return {'confirmChangeFor': {action:'accomplishments', employee: obj}}}
            }
        ]
    }
]

/*
|--------------------------------------------------------------------------
| IpcrSupervisors.vue
|--------------------------------------------------------------------------
*/

export const ipcr_supervisors_departments_cols = [
    {
        field:'department',
        header:'Department'
    },
    {
        field:'',
        header:'IPCR Targets',
        actions:[
            {
                type:'button',
                label:'View Supervisors',
                text:true,
                class:'w-full',
                severity:'info',
                prependicon:'pi pi-search',
                click:(obj: any)=>{return {'viewSupervisors': {type:'targets', dept:obj}}}
            }
        ]
    },
    {
        field:'',
        header:'IPCR Accomplishments',
        actions:[
            {
                type:'button',
                label:'View Supervisors',
                text:true,
                class:'w-full',
                severity:'info',
                prependicon:'pi pi-search',
                click:(obj: any)=>{return {'viewSupervisors': {type:'accomplishments_reports', dept:obj}}}

            }
        ]
    }
]

export const ipcr_supervisors_employees_cols = [
    {
        field:'full_name',
        header:'Full Name'
    },
    {
        field:'',
        header:'Action',
        actions:[
            {
                type:'button',
                prependicon:'pi pi-times',
                severity:'danger',
                click:(obj: any)=>{return {'deleteSupervisor': obj}}
            }
        ]
    }
]

/*
|--------------------------------------------------------------------------
| ParamatersPanel
|--------------------------------------------------------------------------
*/
export const ipcr_targets_panels_cols = [
    {
        field:'payroll_id',
        header:'Payroll ID',
        filter:{
            type:'text'
        }
    },
    {
        field:'full_name',
        header:'Employee Name',
        filter:{
            type:'text'
        }
    }
]