import { FilterMatchMode } from '@primevue/core/api';

/*
|--------------------------------------------------------------------------
| CompetencyTypes.vue
|--------------------------------------------------------------------------
*/
export const competency_types_cols = [
    {
        field:'',
        header:'Competency Title',
        actions:[
            {
                type:'input_text',
                model:'title',
                size:'small',
                class:'w-full text-xs',
                enter:(obj:any)=>{return {"saveCompetencyTitle": obj}}
            }
        ]
    },
    {
        field:'',
        header:'Status',
        actions:[
            {
                type:'select',
                model:'status',
                class:'w-full',
                options:[
                    {status_id: 0, status_description: 'Inactive'},
                    {status_id: 1, status_description: 'Active'}
                ],
                optionLabel:'status_description',
                change:(obj:any)=>{return {"saveCompetencyStatus": obj}}

            }
        ]
    },
    {
        field:'lct_full_name',
        header:'Add/Edit By'
    },
    {
        field:'',
        header:'Delete',
        actions:[
            {
                type:'button',
                label:'Delete (not yet working)',
                class:'w-full',
                severity:'danger'
            }
        ]
    }
]

/*
|--------------------------------------------------------------------------
| Competency.vue
|--------------------------------------------------------------------------
*/
export const competencies_cols = [
    {
        field:'id',
        header:'ID'
    },
    {
        field:'competency_title',
        header:'Title'
    },
    {
        field:'description',
        header:'Description'
    },
    {
        field:'competency_type',
        header:'Competency Type'
    },
    {
        field:'',
        header:'Status',
        actions:[
            {
                type:'select',
                model:'status',
                options:[
                    {
                        status_id: 1,
                        status_description:'Active'
                    },
                    {
                        status_id: 0, 
                        status_description:'Inactive' 
                    }
                ],
                optionLabel:'status_description'
            }
        ]
    },
    {
        field:'full_name',
        header:'Added/Edited By'
    },
    {
        field:'',
        header:'Delete',
        actions:[
            {
                type:'button',
                label:'Delete (not yet working)',
                severity:'danger'
            }
        ]
    }
]

/*
|--------------------------------------------------------------------------
| Indicators.vue
|--------------------------------------------------------------------------
*/
export const behavioral_indicators_cols = [
    {
        field:'id',
        header:'ID'
    },
    {
        field:'lctitle',
        header:'Competency'
    },
    {
        field:'description',
        header:'Description'
    },
    {
        field:'level',
        header:'Level'
    },
    {
        field:'',
        header:'Status',
        actions:[
            {
                type:'select',
                model:'status',
                options:[
                    {
                        status_id: 1,
                        status_description:'Active'
                    },
                    {
                        status_id: 0, 
                        status_description:'Inactive' 
                    }
                ],
                optionLabel:'status_description'
            }
        ]
    },
    {
        field:'bi_full_name',
        header:'Add / Edit By'
    },
    {
        field:'',
        header:'Delete',
        actions:[
            {
                type:'button',
                label:'Delete',
            }
        ]
    }
]

/*
|--------------------------------------------------------------------------
| EmployeeCompetency.vue
|--------------------------------------------------------------------------
*/

export const employee_competency_cols = [
    {
        field:'empid',
        header:'Employee ID'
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
        field:'comp_count',
        header:'Active Competency'
    },
    {
        field:'levels_count',
        header:'Level/s'
    },
    {
        field:'existing_ldna',
        header:'Existing LDNA Exam'
    },
    {
        field:'',
        header:'Competency',
        actions:[
            {
                type:'button',
                label:'Competency'
            }
        ]
    }
]

/*
|--------------------------------------------------------------------------
| DepartmentLDO.vue
|--------------------------------------------------------------------------
*/
export const department_ldo_cols = [
    {
        field:'department',
        header:'Department'
    },
    {
        field:'',
        header:'Learning and Development Officer',
        actions:[
            {
                type:'button',
                label:'Update LDO'
            }
        ]
    }
]

/*
|--------------------------------------------------------------------------
| DepartmentSupervisor.vue
|--------------------------------------------------------------------------
*/
export const department_supervisors_cols = [
    {
        field:'department',
        header:'Department'
    },
    {
        field:'',
        header:'Learning and Development Supervisor',
        actions:[
            {
                type:'button',
                label:'Update Supervisor'
            }
        ]
    }
]
/*
|--------------------------------------------------------------------------
| LDNAExam.vue
|--------------------------------------------------------------------------
*/
export const lnda_exam_results_cols = [
    {
        field:'exam_date',
        header:'Exam Date'
    },
    {
        field:'',
        header:'View Assessment Result',
        actions:[
            {
                type:'button',
                label:'View Assessment Result',
                class:'w-full'
            }
        ]
    },
    {
        field:'',
        header:'View Assessment Tally Sheet',
        actions:[
            {
                type:'button',
                label:'View Assessment Tally Sheet',
                class:'w-full'
            }
        ]
    },
    {
        field:'',
        header:'View IDP/s',
        actions:[
            {
                type:'button',
                label:'View IDP/s',
                class:'w-full'
            }
        ]
    },
    {
        field:'',
        header:'Create New IDP',
        actions:[
            {
                type:'button',
                label:'Create New IDP',
                class:'w-full'
            }
        ]
    }
]

/*
|--------------------------------------------------------------------------
| LDNAViewing.vue
|--------------------------------------------------------------------------
*/
export const ldna_viewing_departments_cols = [
    {
        field:'department',
        header:'Department',
        filter:{
            type:'text'
        },
        actions:[
            {
                type:'button',
                label:(obj: any)=>{return obj.department},
                class:'w-full',
                severity:'info',
                click: (obj:any) => { return {'viewDepartmentLdna': obj} }
            }
        ]
    }
]

export const ldna_viewing_employees_cols = [
    {
        field:'name',
        header:'Employee',
    },
    {
        field:'dateadd',
        header:'Exam Date'
    },
    {
        field:'',
        header:'View Assessment Result',
        actions:[
            {
                type:'button',
                label:'View Assessment Result',
                severity:'info',
                class:'w-full'
            }
        ]
    },
    {
        field:'',
        header:'View Assessment Tally Sheet',
        actions:[
            {
                type:'button',
                label:'View Assessment Tally Sheet',
                class:'w-full'
            }
        ]
    }
]

/*
|--------------------------------------------------------------------------
| LDNAMasterfile.vue
|--------------------------------------------------------------------------
*/
export const ldna_masterfile_cols = [
    {
        field:'id',
        header:'LDNA ID'
    },
    {
        field:'empid',
        header:'Payroll ID'
    },
    {
        field:'name',
        header:'Employee Name'
    },
    {
        field:'department',
        header:'Department'
    },
    {
        field:'examid',
        header:'Exam Year'
    },
    {
        field:'dateadd',
        header:'Exam Date'
    },
    {
        field:'',
        header:'Error Checker',
        actions:[
            {
                type:'conditional_text',
                model:'error',
                class:(obj:any)=>{
                    if(obj.error_checker.countind != obj.error_checker.countans){
                        return 'bg-emerald-300 text-center rounded-md'
                    }

                    if(obj.error_checker.countind == 0 && obj.error_checker.countans == 0){
                        return "bg-yellow-300 text-center rounded-md"
                    }
                },
                label:(obj: any)=>{
                    if(obj.error_checker.countind == obj.error_checker.countans){
                        return "None"
                    }

                    if(obj.error_checker.countind == 0 && obj.error_checker.countans == 0){
                        return "No BI & No Answer (144-277)"
                    }

                    return ""
                }
            }
        ]
    },
    {
        field:'',
        header:'Status',
        class:'!flex-row gap-1',
        actions:[
            {
                type:'button',
                label:'Unsubmit',
                severity:'danger'
            },
            {
                type:'button',
                label:'Submit',
                severity:'info'
            }
        ]
    }
]

/*
|--------------------------------------------------------------------------
| IDPMasterfile.vue
|--------------------------------------------------------------------------
*/
export const idp_masterfile_cols = [
    {
        field:'id',
        header:'IDP ID'
    },
    {
        field:'payrollid',
        header:'Payroll ID',
        filter:{
            type:'text'
        }
    },
    {
        field:'name',
        header:'Employee Name',
        filter:{
            type:'text'
        }
    },
    {
        field:'department',
        header:'Department',
        filter:{
            type:'text'
        }
    },
    {
        field:'examid',
        header:'Exam Year',
        filter:{
            type:'text'
        }
    },
    {
        field:'year',
        header:'IDP Year',
        filter:{
            type:'text'
        }
    },
    {
        field:'dateaccomplished',
        header:'Date Accomplished',
    },
    {
        field:'datesubmitldo',
        header:'Date Submitted (LDO)'
    },
    {
        field:'datesubmitsup',
        header:'Date Submitted (Supervisor)'
    },
    {
        field:'datesubmithr',
        header:'Date Submitted (HR)'
    },
    {
        field:'hrname',
        header:'Edited By (HR)',
        filter:{
            type:'text'
        }
    },
    {
        field:'idp_status',
        header:'Status',
        filter:{
            type:'text'
        }
    },
    {
        field:'',
        header:'Delete',
        actions:[
            {
                type:'button',
                label:'Delete',
                severity:'danger'
            }
        ]
    }
]