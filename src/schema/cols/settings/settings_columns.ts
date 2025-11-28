/*
|--------------------------------------------------------------------------
| ModuleAccess.vue
|--------------------------------------------------------------------------
*/

export const hr_users_cols  = [
    {
        field:'payroll_id',
        header:'Payroll ID',
        sortable: true,
        filter:{
            type:'text'
        }
    },
    {
        field:'full_name',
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
        field:'department',
        header:'Department',
        sortable: true,
        filter:{
            type:'text'
        }
    },
    {
        field:'division',
        header:'Division',
        sortable: true,
        filter:{
            type:'text'
        }
    },
    {
        field:'',
        header:'Action',
        actions:[
            {
                type:'button',
                label:'View modules',
                severity:'info',
                prependicon: 'pi pi-search',
                click:(obj:any)=>{ return {'viewModules': obj} }
            }
        ]
    }
]

export const module_users_cols = [
    {
        field:'name',
        header: 'Module'
    },
    {
        field:'',
        header:'Module Add',
        actions:[
            {
                type:'toggle_button',
                model: 'module_add',
                onLabel: 'Enabled',
                onIcon: 'pi pi-check text-sm',
                offLabel:'Disabled',
                offIcon: 'pi pi-times text-sm',
                click:(obj:any) =>{ obj.edited = true }
            }
        ]
    },
    {
        field:'',
        header:'Module Update',
        actions:[
            {
                type:'toggle_button',
                model: 'module_update',
                onLabel: 'Enabled',
                onIcon: 'pi pi-check text-sm',
                offLabel:'Disabled',
                offIcon: 'pi pi-times text-sm',
                click:(obj:any) =>{ obj.edited = true }
            }
        ]
    },
    {
        field:'',
        header:'Module Delete',
        actions:[
            {
                type:'toggle_button',
                model: 'module_delete',
                onLabel: 'Enabled',
                onIcon: 'pi pi-check text-sm',
                offLabel:'Disabled',
                offIcon: 'pi pi-times text-sm',
                click:(obj:any) =>{ obj.edited = true }

            }
        ]
    },
    {
        field:'',
        header:'Action',
        actions:[
            {
                type:'button',
                prependicon:'pi pi-times',
                severity:'danger',
                class:'w-full',
                click:(obj: any)=>{return {'removeSelectedModule': obj}}
            }
        ]
    }
]

export const modules_users_adding_cols = [
    {
        field:'name',
        header:'Module for Access'
    },
    {
        field:'',
        header:'Module Add',
        actions:[
            {
                type:'toggle_button',
                model: 'module_add',
                onLabel: 'Enabled',
                onIcon: 'pi pi-check text-sm',
                offLabel:'Disabled',
                offIcon: 'pi pi-times text-sm',
                click:(obj:any) =>{ obj.edited = true }
            }
        ]
    },
    {
        field:'',
        header:'Module Update',
        actions:[
            {
                type:'toggle_button',
                model: 'module_update',
                onLabel: 'Enabled',
                onIcon: 'pi pi-check text-sm',
                offLabel:'Disabled',
                offIcon: 'pi pi-times text-sm',
                click:(obj:any) =>{ obj.edited = true }
            }
        ]
    },
    {
        field:'',
        header:'Module Delete',
        actions:[
            {
                type:'toggle_button',
                model: 'module_delete',
                onLabel: 'Enabled',
                onIcon: 'pi pi-check text-sm',
                offLabel:'Disabled',
                offIcon: 'pi pi-times text-sm',
                click:(obj:any) =>{ obj.edited = true }

            }
        ]
    },
    {
        field:'',
        header:'Action',
        actions:[
            {
                type:'button',
                prependicon:'pi pi-times',
                severity:'danger',
                click:(obj: any)=>{return {'removeModuleAdd': obj}}
            }
        ]
    }
]
