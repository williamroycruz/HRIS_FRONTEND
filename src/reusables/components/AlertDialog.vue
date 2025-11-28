<template>
    <ConfirmDialog></ConfirmDialog>
</template>
<script setup lang="ts">
import { useConfirm } from 'primevue/useconfirm';
const confirm = useConfirm()

interface DialogType{
    header?: string,
    message?: string,
    accept_label?: string,
    reject_class?:string
}

const dialog = async(config: DialogType = {}) =>{
    // console.log(config)
    return new Promise((resolve, reject) => {
        confirm.require({
            message: config.message ? config.message: 'Are you sure you want to proceed?',
            header: config.header ? config.header : 'Confirmation',
            icon: 'pi pi-exclamation-triangle',
            rejectProps: {
                label: 'Cancel',
                severity: 'secondary',
                outlined: true
            },
            rejectClass: config.reject_class ? config.reject_class : '',
            acceptProps: {
                label: config.accept_label ? config.accept_label : 'Save'
            },
            accept: () => {
                console.log('accepted ConfirmDialog')
                resolve(true);
            },
            reject: () => {
                console.log('rejected ConfirmDialog')
                resolve(false);
            },
            onHide:()=>{
                resolve(false);
            }
        })
    });
}

defineExpose({dialog})
</script>