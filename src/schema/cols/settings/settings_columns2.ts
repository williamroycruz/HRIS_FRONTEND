/*
|--------------------------------------------------------------------------
| ModuleAccessPt2.vue
|--------------------------------------------------------------------------
*/
import { showModal_Single, showModal_Multiple, selectedRowUser, selectedModules, existingModules } from "@/components/settings/ModulesAccessPt2.vue"
import { toTitleCase } from "@/reusables/helpers/toTitleCase"
import axios from "@/services/axios";
import { MODULES_ACCESS_API_2 } from "@/api_config";



export const users_cols  = [
    {
        field:'id',
        header:'Payroll ID',
        sortable: true,
        filter:{
            type:'text'
        }
    },
    {
        field:'fullname',
        header:'Employee Name',
        sortable: true,
        filter:{
            type:'text'
        }
    },
    {
        field:'position',
        header:'Position',
        sortable: true,
        filter:{
            type:'text'
        }
    },
    {
        field:'department_name',
        header:'Department',
        sortable: true,
        filter:{
            type:'text'
        },
        type: "custom",
        callback: (row: any) => {

            return row.department_name  // return toTitleCase(row.department_name)  --> Title Casing

        }
    },
    {
        field:'division_name',
        header:'Division',
        
        sortable: true,
        filter:{
            type:'text'
        },

        // actions: [
        //     {
        //         type: "toggle_button",
        //         model: "Active",
        //         offLabel: "Inactive",
        //         onLabel: "Active",
        //         offIcon: 'pi pi-times',
        //         onIcon: 'pi pi-check',
        //         class: 'p-button-sm w-32',
        //         // disabled: is_LoadingDuty.value,
        //         click: (row: any) => {
        //             return {'toggleStatus': row}
        //         }
        //     }
        // ]

        // type: "custom",
        // callback: (row: any) => {
        //     console.log("🚀 ~ row:", row)
        //     console.log("🚀 ~ departmentsMap:", departmentsMap)
        //     console.log("🚀 ~ divisionsMap:", divisionsMap)

        //     const dept = departmentsMap.value[row.id]
        //     const divisionid = dept?.divisionid
        //     const depdiv = divisionsMap.value[divisionid]?.division
        //     return (depdiv ?? '22')

        // },
        
        
    },
    {

    field: 'actions',
    header: 'Actions',
    actions: [
        {
            type: "button",
            prependicon: "pi pi-user",            

            class: 'p-button-sm bg-[#60d394] border-none hover:bg-[#003049]',
            label: "Set Module Access",
            click: async (row: any) => {

                selectedRowUser.value.fullname = row.fullname
                selectedRowUser.value.id = row.id
                selectedRowUser.value.position = row.position
                selectedRowUser.value.department_name = row.department_name
                selectedRowUser.value.division_name = row.division_name

                const payload = {
                    method: "markModuleAccess",
                    userID: selectedRowUser.value.id,
                };

                let response = [] ;

                try {
                    const response = await axios.post (MODULES_ACCESS_API_2, payload);
                    existingModules.value = response.data.data ?? []
                    selectedModules.value = []

                } catch (err) {
                    console.error("Failed to apply module access:", err);
                    existingModules.value = []

                } finally {

         
                console.log("clicked user I2 SYA:", selectedRowUser.value)
                showModal_Single.value = true
                }
            }
        },
        // {
        //     type: "button",
        //     prependicon: "pi pi-plus-circle",

        //     class: 'p-button-sm bg-[#ee6055] border-none',
        //     label: "Delete Module Access",            
        //     click: (row: any) => {
        //         console.log("🚀 ~ row:", row)
        //         showModal_Delete.value = true
        //         console.log("🚀 ~ showModal_Delete:", showModal_Delete.value)

        //     }
        // },
        // {
        //     type: "button",
        //     prependicon: "pi pi-plus-circle",
        //     class: 'p-button-sm bg-[#5aa9e6] border-none',
        //     label: "Edit Module Access",
        //     click: (row: any) => {
        //         showModal_Edit.value = true
        //         console.log("🚀 ~ showModal_Edit:", showModal_Edit.value)
        //     }
        // }
        
    ]
    },
]