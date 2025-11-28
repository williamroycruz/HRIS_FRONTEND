<template> <!--Match as much as possible to <PersonalDataSheet/> component in jobportal, with only key changes to certain api calls, imports, and functionalities -->
    <template v-if="activeStore?.pdsData">
        <div v-if="props.viewOnly == false" class="w-full flex mb-2" :class="props.mode == 'profile' ? 'justify-between': 'justify-end'">
            <!-- <Button v-if="props.mode == 'profile'" size="small" class="text-xs" @click="savePDS"><i class="pi pi-cloud-upload"></i>Save overall PDS changes</Button> Hidden for hris pds, used in jobportal pds -->
            <div class="flex items-center gap-2">
                <div class="flex items-center gap-2 hidden"> <!--Hidden for jobportal pds, used in hris pds-->
                    <p class="text-xs">Viewing your latest PDS as retrieved from {{`${activeStore.latestPreview == 'jobportal' ? 'your job portal account.': 'your PIS account.'}`}}</p>
                    <div class="flex items-center gap-2">
                        <RadioButton @change="fetchLatestPds" v-model="activeStore.latestPreview" inputId="jobportal1" name="pizza" value="jobportal" :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"/>
                        <label for="jobportal1" class="text-xs">Job Portal</label>
                    </div>
                    <div class="flex items-center gap-2">
                        <RadioButton @change="fetchLatestPds" v-model="activeStore.latestPreview" inputId="payroll2" name="pizza" value="payroll" :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"/>
                        <label for="payroll2" class="text-xs">PIS </label>
                    </div>
                </div>
                <!--Hidden for hris pds, used in jobportal pds-->
                <!-- <Button 
                    @click="askPisCredentials" 
                    size="small" 
                    class="text-xs" v-tooltip="{ value: 'Import existing PDS details from PIS' , ...tooltipPT('text-white') }"
                    severity="secondary"
                > 
                    <i class="pi pi-download text-xs"></i>
                </Button>
                <Button size="small" class="text-xs hidden" @click="sendPdsForApproval" v-tooltip="{ value: 'Send for Approval PIS Update' , ...tooltipPT('text-white') }" severity="info"><i class="pi pi-upload text-xs"></i></Button>
                <Button size="small" class="text-xs" severity="info" outlined @click="savePdsProgress" v-tooltip="{ value: 'Save current progress temporarily' , ...tooltipPT('text-white') }"><i class="pi pi-save text-sm"></i></Button>
                <Button size="small" class="text-xs" severity="danger" outlined @click="removeSavedPdsProgress" v-tooltip="{ value: 'Remove temporary existing progress' , ...tooltipPT('text-white') }"><i class="pi pi-times-circle text-sm"></i></Button>
                <Button size="small" class="text-xs" severity="danger" outlined  v-tooltip="{ value: 'Preview PDS' , ...tooltipPT('text-white') }" @click="visibleDialogs.previewPDS = true"><i class="pi pi-search text-sm"></i></Button>
                
                <template v-if="activeStore.pdsValidationErrors.length == 0">
                </template>
                <template v-else>
                    <OverlayBadge :value="activeStore.pdsValidationErrors.length" severity="danger" :pt="{pcbadge:{root:{class:'!text-xs bg-red-500'}}}">
                        <Button size="small" class="text-xs" severity="danger" outlined  v-tooltip="{ value: 'Preview PDS' , ...tooltipPT('text-white') }" @click="visibleDrawers.validationPdsErrors = true"><i class="pi pi-question-circle text-sm"></i></Button>
                    </OverlayBadge>
                </template> -->
            </div>
        </div>

        <div class="w-full flex flex-col xl:flex-row h-full gap-3 relative">
            <div class="w-2/12 hidden xl:flex flex-col bg-[#000000] p-2 rounded-lg">
                <BlockUI :blocked="activeStore.retrievalLoading">
                    <template v-for="pdsTab in pdsTabs">
                        <Button class="justify-start text-sm text-white text-left hover:text-black w-full" text @click="currentTab = pdsTab.tab">{{ pdsTab.description }}</Button>
                    </template>
                </BlockUI>
            </div>
            <div class="w-full xl:w-10/12">
                <Skeleton v-if="activeStore.retrievalLoading" class="!h-full"/>
                <template v-if="!activeStore.retrievalLoading">
                    <div class="flex flex-col justify-between h-full">
                        <template v-if="currentTab == 'information'">
                            <div class="flex flex-col h-full gap-2">
                                <!--Information-->
                                <div class="w-full flex items-center gap-2 mb-2">
                                    <div class="w-full flex items-center gap-2">
                                        <p class="font-bold underline text-lg">I. Personal Information</p>
                                        <!-- <Button v-if="props.mode == 'profile' && props.viewOnly == false" size="small" class="text-xs" @click="saveTab('information')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                    </div>
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                    <div class="grid grid-grid-cols-1 xl:grid-cols-3 gap-2 px-2">
                                        <!-- ✨ First Name ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.first_name.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.first_name.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">First Name:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang unang pangalan' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.first_name.input" size="small" class="w-full" placeholder="Input your First Name" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Middle Name ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.middle_name.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.middle_name.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Middle Name:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang gitnang pangalan' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>

                                            <InputText v-model="activeStore.pdsData.information.middle_name.input" size="small" class="w-full" placeholder="Input your Middle Name" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Last Name ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.last_name.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.last_name.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Last Name:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang apelyido' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.last_name.input" size="small" class="w-full" placeholder="Input your Last Name" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Extension ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.extension.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.extension.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <div class="flex items-center gap-1">
                                                        <p class="text-sm font-bold">
                                                            <span>Extension: </span>
                                                        </p>
                                                        <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                            <Checkbox 
                                                                v-model="activeStore.pdsData.information.extension_not_applicable" 
                                                                @change="activeStore.pdsData.information.extension.input = returnNotApplicable(activeStore.pdsData.information.extension_not_applicable)" 
                                                                binary
                                                            ></Checkbox>
                                                            <p class="text-xs font-bold">N/A</p>
                                                        </div>
                                                    </div>

                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang extension ng pangalan, kung mayroon' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.extension.input" size="small" class="w-full" placeholder="Input your Name Extension (e.g. Jr., Sr.)" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Date of Birth ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.date_of_birth.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.date_of_birth.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Date of Birth:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Araw ng kapanganakan na nakasulat sa PSA Birth Certificate' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <Calendar
                                                :model="activeStore.pdsData.information.date_of_birth.input"
                                                dateFormat="yy-mm-dd"
                                                :placeholder="'Set Date of Birth'"
                                                size="small"
                                                showIcon
                                                class="w-full"
                                                @updateDate="(d: any) => activeStore.pdsData.information.date_of_birth.input = d"
                                                :disabled="props.viewOnly"
                                            ></Calendar>
                                        </Fieldset>

                                        <!-- ✨ Place of Birth ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.place_of_birth.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.place_of_birth.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Place of Birth:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Lugar ng kapanganakan na nakasulat sa PSA Birth Certificate' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.place_of_birth.input" size="small" class="w-full" placeholder="Input your Place of Birth" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Sex ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.sex.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.sex.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Sex:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Biological na Kasarian' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <Select 
                                                v-model="activeStore.pdsData.information.sex.input" 
                                                :options="listOptions.sex" 
                                                optionLabel="description"
                                                :placeholder="'Select sex'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm'}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>
                                        </Fieldset>

                                        <!-- ✨ Civil Status ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.civil_status.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.civil_status.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Civil Status:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Tumutukoy sa legal na katayuan ng isang tao sa relasyon, gaya ng walang asawa, may asawa, diborsyado, o balo' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <Select 
                                                v-model="activeStore.pdsData.information.civil_status.input" 
                                                :options="listOptions.civil_status" 
                                                optionLabel="description"
                                                :placeholder="'Set Civil Status'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>
                                        </Fieldset>

                                        <!-- ✨ Height ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.height.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.height.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Height:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang kataasan (Meters)' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <InputNumber v-model="activeStore.pdsData.information.height.input" class="w-full !text-xs" placeholder="Input your Height (in meters)" :maxLength="5" :disabled="props.viewOnly" :pt="{pcInputText:{root:{class:'px-[10px] py-[6px] !text-sm'}}}"></InputNumber>
                                        </Fieldset>

                                        <!-- ✨ Weight ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.weight.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.weight.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Weight:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang timbang (Kg)' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                        
                                            <InputNumber v-model="activeStore.pdsData.information.weight.input" class="w-full !text-xs" placeholder="Input your Weight (in kilograms)" :maxLength="5" :disabled="props.viewOnly" :pt="{pcInputText:{root:{class:'px-[10px] py-[6px] !text-sm'}}}"></InputNumber>
                                        </Fieldset>

                                        <!-- ✨ Blood Type ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.blood_type.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.blood_type.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Blood Type:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Type ng dugo ayon sa blood typing ng isang laboratoryo' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <Select 
                                                v-model="activeStore.pdsData.information.blood_type.input" 
                                                :options="listOptions.blood_type" 
                                                optionLabel="description"
                                                :placeholder="'Select Blood Type'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>

                                        </Fieldset>

                                        <!-- ✨ GSIS ID NO. ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.gsis_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.gsis_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">GSIS ID NO:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.gsis_number.input" size="small" class="w-full" placeholder="Input your GSIS no." :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ PAGIBIG ID NO. ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.pagibig_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.pagibig_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">PAGIBIG ID NO:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>

                                            <InputText v-model="activeStore.pdsData.information.pagibig_number.input" size="small" class="w-full" placeholder="Input your PAGIBIG No." :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ PHILHEALTH NO. ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.philhealth_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.philhealth_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">PHILHEALTH NO:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.philhealth_number.input" size="small" class="w-full" placeholder="Input your Philhealth no." :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ SSS NO. ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.sss_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.sss_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <div class="flex items-center gap-1">
                                                        <p class="text-sm font-bold">
                                                            <span>SSS NO: </span>
                                                        </p>
                                                        <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                            <Checkbox 
                                                                v-model="activeStore.pdsData.information.sss_number_not_applicable" 
                                                                @change="activeStore.pdsData.information.sss_number.input = returnNotApplicable(activeStore.pdsData.information.sss_number_not_applicable)" 
                                                                binary
                                                            ></Checkbox>
                                                            <p class="text-xs font-bold">N/A</p>
                                                        </div>
                                                    </div>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.sss_number.input" size="small" class="w-full" placeholder="Input your SSS no." :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ TIN NO. ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.tin_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.tin_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">TIN NO:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.tin_number.input" size="small" class="w-full" placeholder="Input your TIN no." :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Agency Employee No. ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.agency_employee_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.agency_employee_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">AGENCY EMPLOYEE NO:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.agency_employee_number.input" size="small" class="w-full" placeholder="Input your Agency Employee No." :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Citizenship ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.citizenship.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.citizenship.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">CITIZENSHIP:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'If holder of dual citizenship, please indicate the country' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <div class="flex flex-col gap-2">
                                                <Select 
                                                    v-model="activeStore.pdsData.information.citizenship.input" 
                                                    :options="listOptions.citizenship" 
                                                    optionLabel="description"
                                                    :placeholder="'Set Citizenship'"
                                                    filter
                                                    class="w-full"   
                                                    :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                    :disabled="props.viewOnly"
                                                ></Select>
                                                
                                                <template v-if="activeStore.pdsData.information.citizenship.input != null">
                                                    <template v-if="activeStore.pdsData.information.citizenship.input.value == 2">
                                                        <p class="text-sm font-bold">Citizenship Mean: (for dual citizenship)</p>
                                                        <Select 
                                                            v-model="activeStore.pdsData.information.citizen_mean.input" 
                                                            :options="listOptions.citizen_mean" 
                                                            :disabled="activeStore.pdsData.information.citizenship.input == 'N/A' || props.viewOnly"
                                                            optionLabel="description"
                                                            :placeholder="'Set Citizen Mean'"
                                                            filter
                                                            class="w-full"   
                                                            :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                        ></Select>
                                                        <Select 
                                                            v-model="activeStore.pdsData.information.country.input" 
                                                            :options="listOptions.country" 
                                                            :disabled="activeStore.pdsData.information.citizenship.input == 'N/A' || props.viewOnly"
                                                            optionLabel="description"
                                                            :placeholder="'Set Country'"
                                                            filter
                                                            class="w-full"   
                                                            :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                        ></Select>
                                                    </template>

                                                </template>
                                            </div>

                                        </Fieldset>

                                        <!-- ✨ Telephone No. ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.telephone_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.telephone_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <div class="flex items-center gap-1">
                                                        <p class="text-sm font-bold">
                                                            <span>Telephone No: </span>
                                                        </p>
                                                        <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                            <Checkbox 
                                                                v-model="activeStore.pdsData.information.telephone_number_not_applicable" 
                                                                @change="activeStore.pdsData.information.telephone_number.input = returnNotApplicable(activeStore.pdsData.information.telephone_number_not_applicable)" 
                                                                binary
                                                            ></Checkbox>
                                                            <p class="text-xs font-bold">N/A</p>
                                                        </div>
                                                    </div>

                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang numero ng telepono (if mayroon)' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.telephone_number.input" size="small" class="w-full" placeholder="Input your Telephone Number" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Mobile No. ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.mobile_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.mobile_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <div class="flex items-center gap-1">
                                                        <p class="text-sm font-bold">
                                                            <span>Mobile No: </span>
                                                        </p>
                                                    </div>

                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: `Ilagay ang numero ng selpon, isulat ang N/A kung wala` , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.mobile_number.input" size="small" class="w-full" placeholder="Input your Mobile number" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>
                                        
                                        <!-- ✨ Email Address ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.email_address.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.email_address.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">EMAIL ADDRESS:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Active na email address na madalas binubuksan o ginagamit' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.email_address.input" size="small" class="w-full" placeholder="Input your Email Address" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>
                                        
                                        <!-- ✨ Religion ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.religion.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.religion.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">RELIGION:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Tumutukoy sa relihiyong kinaaaniban' , ...tooltipPT('text-white') }">Help?</span>
                                                </div>
                                            </template>

                                            <InputText v-model="activeStore.pdsData.information.religion.input" size="small" class="w-full" placeholder="Input your Religion" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Emergency Contact Person ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.emergency_contact_person.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.emergency_contact_person.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">EMERGENCY CONTACT PERSON:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.emergency_contact_person.input" size="small" class="w-full" placeholder="Input your Emergency Contact Person's Name" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Emergency Contact Person Number ✨ -->
                                        <Fieldset :class="activeStore.pdsData.information.emergency_contact_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.information.emergency_contact_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">EMERGENCY CONTACT PERSON NUMBER:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.information.emergency_contact_number.input" size="small" class="w-full" placeholder="Input your Emergency Contact Person's Number" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>
                                    </div>
                                </div>
                            </div>
                        </template>
                        <template v-if="currentTab == 'address'">
                            <div class="flex flex-col h-full gap-2">
                                <!--Address-->
                                <div class="w-full flex items-center gap-2">
                                    <div class="w-full flex items-center gap-2">
                                        <p class="font-bold underline text-lg">II. Address</p>
                                        <!-- <Button v-if="props.mode == 'profile' && props.viewOnly == false" size="small" class="text-xs" @click="saveTab('address')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                    </div>
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                    <div class="w-full flex items-center gap-2 my-2">
                                        <div class="w-full flex flex-col items-center xl:items-start">
                                            <p class="font-bold underline">Residential Address</p>
                                        </div>
                                    </div>

                                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-2 px-2">
                                        <!-- ✨ Residential House No. ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.residential_house_blk_lot_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.residential_house_blk_lot_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">House/Block/Lot No.:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.address.residential_house_blk_lot_number.input" size="small" class="w-full" placeholder="Input your Residential House/Block/Lot No." :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Residential Street ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.residential_street.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.residential_street.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Street:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.address.residential_street.input" size="small" class="w-full" placeholder="Input your Residential Street" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Residential Subdivision/Village ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.residential_subdivision_village.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.residential_subdivision_village.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Subdivision/Village:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>

                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.address.residential_subdivision_village.input" size="small" class="w-full" placeholder="Input your Residential Subdivision/Village" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Residential Province ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.residential_province.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.residential_province.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Province:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>

                                                </div>
                                            </template>
                                            
                                            <Select 
                                                v-model="activeStore.pdsData.address.residential_province.input" 
                                                :options="listOptions.provinces" 
                                                optionLabel="description"
                                                :placeholder="'Set Province'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>
                                        </Fieldset>

                                        <!-- ✨ Residential City/Municipality ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.residential_city_municipality.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.residential_city_municipality.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">City/Municipality:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                        
                                            <Select 
                                                v-model="activeStore.pdsData.address.residential_city_municipality.input" 
                                                :options="listOptions.filteredResidentialMunicipalities" 
                                                optionLabel="description"
                                                :placeholder="'Set City/Muncipality'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>
                                        </Fieldset>

                                        <!-- ✨ Residential Barangay ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.residential_barangay.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.residential_barangay.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Barangay:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <Select 
                                                v-model="activeStore.pdsData.address.residential_barangay.input" 
                                                :options="listOptions.filteredResidentialBarangay" 
                                                optionLabel="description"
                                                :placeholder="'Set Barangay'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>
                                        </Fieldset>

                                        <!-- ✨ Residential Zipcode ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.residential_zipcode.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.residential_zipcode.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Zipcode:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <Select 
                                                v-model="activeStore.pdsData.address.residential_zipcode.input" 
                                                :options="listOptions.filteredResidentialZipcodes" 
                                                optionLabel="description"
                                                :placeholder="'Set Zipcode'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>
                                        </Fieldset>
                                    </div>

                                    
                                    <div class="w-full flex items-center gap-2 my-2">
                                        <div class="w-full flex flex-col xl:flex-row items-center gap-2">
                                            <p class="font-bold"><span class="underline">Permanent Address:</span></p>
                                            <div class="flex items-center gap-1">
                                                <Checkbox v-model="duplicatedAddress" binary :disabled="props.viewOnly"/>
                                                <span class="text-xs"> Same as Residential Address</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-2 px-2">
                                        <!-- ✨ Permanent House No. ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.permanent_house_blk_lot_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.permanent_house_blk_lot_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">House/Block/Lot No.:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>

                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.address.permanent_house_blk_lot_number.input" size="small" class="w-full" placeholder="Input your Permanent House/Block/Lot No." :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Permanent Street ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.permanent_street.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.permanent_street.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Street:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.address.permanent_street.input" size="small" class="w-full" placeholder="Input your Permanent Street" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Permanent Subdivision/Village ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.permanent_subdivision_village.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.permanent_subdivision_village.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Subdivision/Village:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.address.permanent_subdivision_village.input" size="small" class="w-full" placeholder="Input your Permanent Subdivision/Village" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Permanent Province ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.permanent_province.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.permanent_province.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Province:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <Select 
                                                v-model="activeStore.pdsData.address.permanent_province.input" 
                                                :options="listOptions.provinces" 
                                                optionLabel="description"
                                                :placeholder="'Set Province'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>
                                        </Fieldset>

                                        <!-- ✨ Permanent City/Municipality ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.permanent_city_municipality.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.permanent_city_municipality.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">City/Municipality:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <Select 
                                                v-model="activeStore.pdsData.address.permanent_city_municipality.input" 
                                                :options="listOptions.filteredPermanentMunicipalities" 
                                                optionLabel="description"
                                                :placeholder="'Set City/Muncipality'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>
                                        </Fieldset>

                                        <!-- ✨ Permanent Barangay ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.permanent_barangay.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.permanent_barangay.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Barangay:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <Select 
                                                v-model="activeStore.pdsData.address.permanent_barangay.input" 
                                                :options="listOptions.filteredPermanentBarangay" 
                                                optionLabel="description"
                                                :placeholder="'Set Barangay'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>
                                        </Fieldset>

                                        <!-- ✨ Permanent Zipcode ✨ -->
                                        <Fieldset :class="activeStore.pdsData.address.permanent_zipcode.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.address.permanent_zipcode.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Zipcode:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <Select 
                                                v-model="activeStore.pdsData.address.permanent_zipcode.input" 
                                                :options="listOptions.filteredPermanentZipcodes" 
                                                optionLabel="description"
                                                :placeholder="'Set Zipcode'"
                                                filter
                                                class="w-full"   
                                                :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                :disabled="props.viewOnly"
                                            ></Select>
                                        </Fieldset>
                                    </div>
                                </div>
                            </div>
                        </template>
                        <template v-if="currentTab == 'family'">
                            <div class="flex flex-col h-full gap-2">
                                <!--Family-->
                                <div class="w-full flex items-center gap-2">
                                    <div class="w-full flex items-center gap-2">
                                        <p class="font-bold underline text-lg">III. Family Background</p>
                                        <!-- <Button v-if="props.mode == 'profile' && props.viewOnly == false" size="small" class="text-xs" @click="saveTab('family')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                    </div>
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                        <div class="w-full flex items-center justify-center xl:justify-start gap-2 my-3">
                                    <p class="font-bold text-lg"><span class="underline">NAME OF SPOUSE:</span></p>
                                </div>

                                <div class="grid grid-cols-1 xl:grid-cols-4 gap-2 px-2">
                                    <!-- ✨ Spouse Surname ✨ -->
                                    <Fieldset :class="activeStore.pdsData.family.spouse_surname.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.spouse_surname.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                        <template #legend>
                                            <div class="w-full flex items-center justify-between pl-2">
                                                <div class="flex items-center gap-1">
                                                    <p class="text-sm font-bold">
                                                        <span>Spouse's Surname: </span>
                                                    </p>
                                                    <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.family.spouse_not_applicable" 
                                                            @change="
                                                                activeStore.pdsData.family.spouse_surname.input = returnNotApplicable(activeStore.pdsData.family.spouse_not_applicable);
                                                                activeStore.pdsData.family.spouse_firstname.input = returnNotApplicable(activeStore.pdsData.family.spouse_not_applicable);
                                                                activeStore.pdsData.family.spouse_middlename.input = returnNotApplicable(activeStore.pdsData.family.spouse_not_applicable);
                                                                activeStore.pdsData.family.spouse_extension.input = returnNotApplicable(activeStore.pdsData.family.spouse_not_applicable);
                                                            " 
                                                            binary
                                                        ></Checkbox>
                                                        <p class="text-xs font-bold">N/A</p>
                                                    </div>
                                                </div>

                                            </div>
                                        </template>
                                        
                                        <InputText v-model="activeStore.pdsData.family.spouse_surname.input" size="small" class="w-full" placeholder="Input your Spouse's Last Name" :disabled="props.viewOnly"></InputText>
                                    </Fieldset>

                                    <!-- ✨ Spouse First Name ✨ -->
                                    <Fieldset :class="activeStore.pdsData.family.spouse_firstname.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.spouse_firstname.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                        <template #legend>
                                            <div class="w-full flex items-center justify-between pl-2">
                                                <p class="text-sm font-bold">Spouse's First Name:</p>
                                                <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                            </div>
                                        </template>
                                        
                                        <InputText v-model="activeStore.pdsData.family.spouse_firstname.input" size="small" class="w-full" placeholder="Input your Spouse's First Name" :disabled="props.viewOnly"></InputText>
                                    </Fieldset>

                                    <!-- ✨ Spouse Middle Name ✨ -->
                                    <Fieldset :class="activeStore.pdsData.family.spouse_middlename.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.spouse_middlename.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                        <template #legend>
                                            <div class="w-full flex items-center justify-between pl-2">
                                                <p class="text-sm font-bold">Spouse's Middle Name:</p>
                                                <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                            </div>
                                        </template>
                                        
                                        <InputText v-model="activeStore.pdsData.family.spouse_middlename.input" size="small" class="w-full" placeholder="Input your Spouse's Middle Name" :disabled="props.viewOnly"></InputText>
                                    </Fieldset>

                                    <!-- ✨ Spouse Extension ✨ -->
                                    <Fieldset :class="activeStore.pdsData.family.spouse_extension.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.spouse_extension.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                        <template #legend>
                                            <div class="w-full flex items-center justify-between pl-2">
                                                <div class="flex items-center gap-1">
                                                    <p class="text-sm font-bold">
                                                        <span>Name Extension: </span>
                                                    </p>
                                                    <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.family.spouse_extension_not_applicable" 
                                                            @change="activeStore.pdsData.family.spouse_extension.input = returnNotApplicable(activeStore.pdsData.family.spouse_extension_not_applicable)" 
                                                            binary
                                                        ></Checkbox>
                                                        <p class="text-xs font-bold">N/A</p>
                                                    </div>
                                                </div>

                                                <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>

                                            </div>
                                        </template>
                                        
                                        <InputText v-model="activeStore.pdsData.family.spouse_extension.input" size="small" class="w-full" placeholder="Input your Spouse's Extension (e.g Jr., Sr.)" :disabled="props.viewOnly"></InputText>
                                    </Fieldset>

                                    <!-- ✨ Spouse Occupation ✨ -->
                                    <Fieldset :class="activeStore.pdsData.family.spouse_occupation.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.spouse_occupation.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                        <template #legend>
                                            <div class="w-full flex items-center justify-between pl-2">
                                                <div class="flex items-center gap-1">
                                                    <p class="text-sm font-bold">
                                                        <span>Occupation: </span>
                                                    </p>
                                                    <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.family.spouse_occupation_not_applicable" 
                                                            @change="activeStore.pdsData.family.spouse_occupation.input = returnNotApplicable(activeStore.pdsData.family.spouse_occupation_not_applicable);" 
                                                            binary
                                                        ></Checkbox>
                                                        <p class="text-xs font-bold">N/A</p>
                                                    </div>
                                                </div>

                                                <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                            </div>
                                        </template>
                                        

                                        <InputText v-model="activeStore.pdsData.family.spouse_occupation.input" size="small" class="w-full" placeholder="Input your Spouse's Occupation" :disabled="props.viewOnly"></InputText>
                                    </Fieldset>

                                    <!-- ✨ Spouse Employer/Business Name ✨ -->
                                    <Fieldset :class="activeStore.pdsData.family.spouse_employer.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.spouse_employer.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                        <template #legend>
                                            <div class="w-full flex items-center justify-between pl-2">
                                                <div class="flex items-center gap-1">
                                                    <p class="text-sm font-bold">
                                                        <span>Employer/Business Name: </span>
                                                    </p>
                                                    <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.family.spouse_employer_not_applicable" 
                                                            @change="activeStore.pdsData.family.spouse_employer.input = returnNotApplicable(activeStore.pdsData.family.spouse_employer_not_applicable);" 
                                                            binary
                                                        ></Checkbox>
                                                        <p class="text-xs font-bold">N/A</p>
                                                    </div>
                                                </div>

                                                <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                            </div>
                                        </template>
                                        
                                        <InputText v-model="activeStore.pdsData.family.spouse_employer.input" size="small" class="w-full" placeholder="Input your Spouse's Employer/Business Name" :disabled="props.viewOnly"></InputText>
                                    </Fieldset>

                                    <!-- ✨ Spouse Business Address ✨ -->
                                    <Fieldset :class="activeStore.pdsData.family.spouse_business_address.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.spouse_business_address.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                        <template #legend>
                                            <div class="w-full flex items-center justify-between pl-2">
                                                <div class="flex items-center gap-1">
                                                    <p class="text-sm font-bold">
                                                        <span>Business Address: </span>
                                                    </p>
                                                    <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.family.spouse_business_address_not_applicable" 
                                                            @change="activeStore.pdsData.family.spouse_business_address.input = returnNotApplicable(activeStore.pdsData.family.spouse_business_address_not_applicable);" 
                                                            binary
                                                        ></Checkbox>
                                                        <p class="text-xs font-bold">N/A</p>
                                                    </div>
                                                </div>

                                                <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                            </div>
                                        </template>
                                        
                                        <InputText v-model="activeStore.pdsData.family.spouse_business_address.input" size="small" class="w-full" placeholder="Input your Spouse's Business Address" :disabled="props.viewOnly"></InputText>
                                    </Fieldset>

                                    <!-- ✨ Spouse Telephone No ✨ -->
                                    <Fieldset :class="activeStore.pdsData.family.spouse_business_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.spouse_business_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                        <template #legend>
                                            <div class="w-full flex items-center justify-between pl-2">
                                                <div class="flex items-center gap-1">
                                                    <p class="text-sm font-bold">
                                                        <span>Telephone No: </span>
                                                    </p>
                                                    <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.family.spouse_business_number_not_applicable" 
                                                            @change="activeStore.pdsData.family.spouse_business_number.input = returnNotApplicable(activeStore.pdsData.family.spouse_business_number_not_applicable);" 
                                                            binary
                                                        ></Checkbox>
                                                        <p class="text-xs font-bold">N/A</p>
                                                    </div>
                                                </div>

                                                <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                            </div>
                                        </template>
                                        
                                        <InputText v-model="activeStore.pdsData.family.spouse_business_number.input" size="small" class="w-full" placeholder="Input your Spouse's Business' Telephone No" :disabled="props.viewOnly"></InputText>
                                    </Fieldset>
                                </div>

                                <div class="w-full flex items-center gap-2 my-3">
                                    <div class="w-full flex flex-col xl:flex-row items-center xl:items-start gap-2">
                                        <p class="font-bold underline text-lg">NAME OF CHILDREN/s:</p>
                                        
                                        <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                            <!-- <Button @click="addFields('family', 'child_info', 'details')" size="small" class="text-xs" severity="info" :disabled="activeStore.pdsData.family.child_info.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                            <div class="flex items-center">
                                                <Checkbox 
                                                    v-model="activeStore.pdsData.family.child_info.not_applicable" 
                                                    @update:modelValue="applyNotApplicableArray($event, 'family_child', activeStore.pdsData.family.child_info.details)"
                                                    binary
                                                ></Checkbox>
                                                <span class="ml-1 text-xs">Not applicable</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                    <template v-for="child, child_index in activeStore.pdsData.family.child_info.details">
                                        <div class="w-full flex items-center xl:items-start px-2 gap-2 p-2 relative">
                                            <div class="grid grid-cols-1 xl:grid-cols-3 grow gap-4">
                                                <!-- ✨ Child Surname ✨ -->
                                                <Fieldset :class="child.last_name.invalid ? 'bg-red-200': ''" :pt="{legend:{class: child.last_name.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Child's Last Name:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="child.last_name.input" size="small" class="w-full" placeholder="Input your Child's Last Name" :disabled="activeStore.pdsData.family.child_info.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Child Firstname ✨ -->
                                                <Fieldset :class="child.first_name.invalid ? 'bg-red-200': ''" :pt="{legend:{class: child.first_name.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Child's First Name:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="child.first_name.input" size="small" class="w-full" placeholder="Input your Child's First Name" :disabled="activeStore.pdsData.family.child_info.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Child Middle Name ✨ -->
                                                <Fieldset :class="child.middle_name.invalid ? 'bg-red-200': ''" :pt="{legend:{class: child.middle_name.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Child's Middle Name:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="child.middle_name.input" size="small" class="w-full" placeholder="Input your Child's Middle Name" :disabled="activeStore.pdsData.family.child_info.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Child Suffix ✨ -->
                                                <Fieldset :class="child.suffix.invalid ? 'bg-red-200': ''" :pt="{legend:{class: child.suffix.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <div class="flex items-center gap-2">
                                                                <p class="text-sm font-bold">Child's Suffix</p>
                                                                <div v-if="props.viewOnly == false" class="flex items-center gap-1">
                                                                    <Checkbox 
                                                                        v-model="child.suffix_not_applicable" 
                                                                        @change="child.suffix.input = returnNotApplicable(child.suffix_not_applicable)" 
                                                                        binary
                                                                        :disabled="activeStore.pdsData.family.child_info.not_applicable == true"
                                                                    ></Checkbox>
                                                                    <span class="ml-1 text-xs">N/A</span>
                                                                </div>
                                                            </div>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="child.suffix.input" size="small" class="w-full" placeholder="Input your Child's Suffix (if any)" :disabled="activeStore.pdsData.family.child_info.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Child Birthday ✨ -->
                                                <Fieldset :class="child.bday.invalid ? 'bg-red-200': ''" :pt="{legend:{class: child.bday.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Child's Birthday:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <Calendar
                                                    :model="child.bday.input"
                                                    dateFormat="yy-mm-dd"
                                                    :placeholder="`Set Child's Date of Birth`"
                                                    size="small"
                                                    showIcon
                                                    class="w-full"
                                                    @updateDate="(d) => child.bday.input = d"
                                                    :disabled="activeStore.pdsData.family.child_info.not_applicable == true || props.viewOnly == true"
                                                    ></Calendar>
                                                </Fieldset>

                                            </div>
                                            <Button v-if="activeStore.pdsData.family.child_info.not_applicable == null || activeStore.pdsData.family.child_info.not_applicable == false && props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" :disabled="props.viewOnly" @click="removeObjectChildFromArray(activeStore.pdsData.family.child_info.details, child_index)"><i class="pi pi-times text-xs"></i></Button>
                                        </div>
                                        <Divider/>
                                    </template>

                                <div class="w-full flex items-center justify-center xl:justify-start gap-2 my-3">
                                    <p class="font-bold underline text-lg">FATHER'S NAME:</p>
                                </div>

                                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-2 px-2">
                                        <!-- ✨ Father's Surname ✨ -->
                                        <Fieldset :class="activeStore.pdsData.family.father_surname.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.father_surname.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Father's Surname:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.family.father_surname.input" size="small" class="w-full" placeholder="Input your Father's Last Name" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Father's Firstname ✨ -->
                                        <Fieldset :class="activeStore.pdsData.family.father_firstname.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.father_firstname.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Father's First Name:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.family.father_firstname.input" size="small" class="w-full" placeholder="Input your Father's First Name" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Father's Surname ✨ -->
                                        <Fieldset :class="activeStore.pdsData.family.father_middlename.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.father_middlename.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Father's Middle Name:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.family.father_middlename.input" size="small" class="w-full" placeholder="Input your Father's Middle Name" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Father's Surname ✨ -->
                                        <Fieldset :class="activeStore.pdsData.family.father_extension.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.father_extension.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <div class="flex items-center gap-2">
                                                        <p class="text-sm font-bold">Name Extension:</p>
                                                        <div v-if="props.viewOnly == false" class="flex items-center gap-1">
                                                            <Checkbox 
                                                                v-model="activeStore.pdsData.family.father_extension_not_applicable" 
                                                                @change="activeStore.pdsData.family.father_extension.input = returnNotApplicable(activeStore.pdsData.family.father_extension_not_applicable)" 
                                                                binary
                                                            ></Checkbox>
                                                            <span class="ml-1 text-xs">N/A</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.family.father_extension.input" size="small" class="w-full" placeholder="Input your Father's Name Extension" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>
                                    </div>

                                <div class="w-full flex items-center justify-center xl:justify-start gap-2 my-3">
                                    <p class="font-bold underline text-lg">MOTHER'S MAIDEN NAME:</p>
                                </div>

                                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-2 px-2">
                                        <!-- ✨ Mother's Maiden Name Surname ✨ -->
                                        <Fieldset :class="activeStore.pdsData.family.mother_maidenname.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.mother_maidenname.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Mother's Maiden Name-Surname:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.family.mother_maidenname.input" size="small" class="w-full" placeholder="Input your Mother's Maiden Name-Surname" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Mother's Maiden Name Firstname ✨ -->
                                        <Fieldset :class="activeStore.pdsData.family.mother_firstname.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.mother_firstname.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">First Name:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.family.mother_firstname.input" size="small" class="w-full" placeholder="Input your Mother's First Name" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>

                                        <!-- ✨ Mother's Maiden Name Middle Name ✨ -->
                                        <Fieldset :class="activeStore.pdsData.family.mother_middlename.invalid ? 'bg-red-200': ''" :pt="{legend:{class: activeStore.pdsData.family.mother_middlename.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                            <template #legend>
                                                <div class="w-full flex items-center justify-between pl-2">
                                                    <p class="text-sm font-bold">Middle Name:</p>
                                                    <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                </div>
                                            </template>
                                            
                                            <InputText v-model="activeStore.pdsData.family.mother_middlename.input" size="small" class="w-full" placeholder="Input your Mother's Middle Name" :disabled="props.viewOnly"></InputText>
                                        </Fieldset>
                                    </div>
                                </div>
                            </div>
                        </template>
                        <template v-if="currentTab == 'education'">
                            <div class="flex flex-col h-full gap-2">
                                <!--Education-->
                                <div class="w-full flex items-center gap-2 mb-2">
                                    <div class="w-full flex items-center gap-2">
                                        <p class="font-bold underline text-lg">IV. Educational Background</p>
                                        <!-- <Button v-if="props.mode == 'profile'" size="small" class="text-xs" @click="saveTab('education')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                    </div>
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                    <Card class="bg-[#E4F4F3] mb-2 shadow-lg">
                                        <template #content>
                                            <div class="flex flex-col xl:flex-row items-center gap-2">
                                                <p>Elementary</p>
                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                    <!-- <Button @click="addFields('education', 'elementary', 'details')" size="small" class="text-xs" severity="info" :disabled="activeStore.pdsData.education.elementary.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                                    <div  class="flex items-center">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.education.elementary.not_applicable" 
                                                            @update:modelValue="applyNotApplicableArray($event, 'education', 'elementary')"
                                                            binary
                                                        ></Checkbox>
                                                        <span class="ml-1 text-xs">N/A</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <template v-for="educ_elem, educ_elem_index in activeStore.pdsData.education.elementary.details">
                                                <div class="w-full flex items-center px-2 gap-3 p-2 relative">
                                                    <div class="grid grid-cols-1 xl:grid-cols-3 grow gap-4">
                                                        <!-- Column 1 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Elem Name of School ✨ -->
                                                            <Fieldset :class="educ_elem.name_of_school.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_elem.name_of_school.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Name of School:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat nang BUO ang pangalan ng iskwelahan, HUWAG PAIKLIIN' , ...tooltipPT('text-white') }">Help?</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_elem.name_of_school.input" size="small" class="w-full" placeholder="Input Name of School" :disabled="activeStore.pdsData.education.elementary.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Elem Highest units ✨ -->
                                                            <Fieldset :class="educ_elem.highest_units_earned.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_elem.highest_units_earned.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Highest Level/Units Earned <span class="text-xs">(if not graduated):</span></p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_elem.highest_units_earned.input" size="small" class="w-full" placeholder="Input Highest Level/Units Earned" :disabled="activeStore.pdsData.education.elementary.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Elem Scholarships ✨ -->
                                                            <Fieldset :class="educ_elem.scholarship.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_elem.scholarship.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Scholarship/Academic Honors Achieved:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_elem.scholarship.input" size="small" class="w-full" placeholder="Input Scholarship/Academic Honors Achieved" :disabled="activeStore.pdsData.education.elementary.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>
                                                        </div>

                                                        <!-- Column 2 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Elem Basic Education ✨ -->
                                                            <Fieldset :class="educ_elem.education_degree_course.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_elem.education_degree_course.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <div class="flex flex-col xl:flex-row items-start xl:items-center">
                                                                            <p class="text-xs xl:text-sm whitespace-nowrap font-bold">Basic Education/Degree/Course </p>
                                                                            <p class="text-xs">(Write in full):</p>
                                                                        </div>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_elem.education_degree_course.input" size="small" class="w-full text-sm" placeholder="Input Education/Degree/Course" :disabled="activeStore.pdsData.education.elementary.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Elem Year Graduated ✨ -->
                                                            <Fieldset :class="educ_elem.year_graduated.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_elem.year_graduated.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Year Graduated:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                :model="educ_elem.year_graduated.input"
                                                                dateFormat="yy"
                                                                :placeholder="'Select year graduated'"
                                                                size="small"
                                                                showIcon
                                                                class="w-full"
                                                                @updateDate="(d) => educ_elem.year_graduated.input = d"
                                                                :viewMode="'year'"
                                                                :disabled="activeStore.pdsData.education.elementary.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>
                                                            </Fieldset>
                                                        </div>

                                                        <!-- Column 3 -->
                                                        <div class="flex flex-col gap-4">
                                                            <Fieldset :class="educ_elem.period_attendance_from.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_elem.period_attendance_from.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Period of Attendance From:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>

                                                                    </div>
                                                                </template>
                                                                
            
                                                                <Calendar
                                                                    :model="educ_elem.period_attendance_from.input"
                                                                    dateFormat="yy"
                                                                    :placeholder="'Select Period of Attendance From'"
                                                                    size="small"
                                                                    showIcon
                                                                    class="w-full"
                                                                    @updateDate="(d) => educ_elem.period_attendance_from.input = d"
                                                                    :viewMode="'year'"
                                                                    :disabled="activeStore.pdsData.education.elementary.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>

                                                            </Fieldset>

                                                            <Fieldset :class="educ_elem.period_attendance_to.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_elem.period_attendance_to.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Period of Attendance To:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                    :model="educ_elem.period_attendance_to.input"
                                                                    dateFormat="yy"
                                                                    :placeholder="'Select Period of Attendance To'"
                                                                    size="small"
                                                                    showIcon
                                                                    class="w-full"
                                                                    @updateDate="(d) => educ_elem.period_attendance_to.input = d"
                                                                    :viewMode="'year'"
                                                                    :disabled="activeStore.pdsData.education.elementary.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>

                                                            </Fieldset>
                                                        </div>
                                                    </div>
                                                    <Button v-if="activeStore.pdsData.education.elementary.not_applicable == null || activeStore.pdsData.education.elementary.not_applicable == false && props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" :disabled="props.viewOnly" @click="removeObjectChildFromArray(activeStore.pdsData.education.elementary.details, educ_elem_index)"><i class="pi pi-times text-xs"></i></Button>
                                                </div>
                                                <Divider/>
                                            </template>

                                        </template>
                                    </Card>
                                    <Card class="bg-[#A1DBF1] mb-2 shadow-lg">
                                        <template #content>
                                            <div class="flex flex-col xl:flex-row items-center gap-2">
                                                <p>Secondary</p>
                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                    <!-- <Button @click="addFields('education', 'secondary', 'details')" size="small" class="text-xs" severity="info" :disabled="activeStore.pdsData.education.secondary.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                                    <div class="flex items-center">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.education.secondary.not_applicable" 
                                                            @update:modelValue="applyNotApplicableArray($event, 'education', 'secondary')"
                                                            binary
                                                        ></Checkbox>
                                                        <span class="ml-1 text-xs">N/A</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <template v-for="educ_secondary, educ_secondary_index in activeStore.pdsData.education.secondary.details">
                                                <div class="w-full flex items-center px-2 gap-2 p-2 relative">
                                                    <div class="grid grid-cols-1 xl:grid-cols-3 grow gap-4">
                                                        <!-- Column 1 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Secondary Name of School ✨ -->
                                                            <Fieldset :class="educ_secondary.name_of_school.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_secondary.name_of_school.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Name of School:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat nang BUO ang pangalan ng iskwelahan, HUWAG PAIKLIIN' , ...tooltipPT('text-white') }">Help?</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_secondary.name_of_school.input" size="small" class="w-full" placeholder="Input Name of School" :disabled="activeStore.pdsData.education.secondary.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Secondary Highest units ✨ -->
                                                            <Fieldset :class="educ_secondary.highest_units_earned.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_secondary.highest_units_earned.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Highest Level/Units Earned <span class="text-xs">(if not graduated):</span></p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_secondary.highest_units_earned.input" size="small" class="w-full" placeholder="Input Highest Level/Units Earned" :disabled="activeStore.pdsData.education.secondary.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Secondary Scholarships ✨ -->
                                                            <Fieldset :class="educ_secondary.scholarship.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_secondary.scholarship.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Scholarship/Academic Honors Achieved:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_secondary.scholarship.input" size="small" class="w-full" placeholder="Input Scholarship/Academic Honors Achieved" :disabled="activeStore.pdsData.education.secondary.not_applicable == true || props.viewOnly"></InputText>
                                                            </Fieldset>
                                                        </div>

                                                        <!-- Column 2 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Secondary Basic Education ✨ -->
                                                            <Fieldset :class="educ_secondary.education_degree_course.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_secondary.education_degree_course.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <div class="flex flex-col xl:flex-row items-start xl:items-center">
                                                                            <p class="text-xs xl:text-sm whitespace-nowrap font-bold">Basic Education/Degree/Course </p>
                                                                            <p class="text-xs">(Write in full):</p>
                                                                        </div>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_secondary.education_degree_course.input" size="small" class="w-full" placeholder="Input Education/Degree/Course" :disabled="activeStore.pdsData.education.secondary.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Secondary Year Graduated ✨ -->
                                                            <Fieldset :class="educ_secondary.year_graduated.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_secondary.year_graduated.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Year Graduated:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>

                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                :model="educ_secondary.year_graduated.input"
                                                                dateFormat="yy"
                                                                :placeholder="'Select year graduated'"
                                                                size="small"
                                                                showIcon
                                                                class="w-full"
                                                                @updateDate="(d) => educ_secondary.year_graduated.input = d"
                                                                :viewMode="'year'"
                                                                :disabled="activeStore.pdsData.education.secondary.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>
                                                            </Fieldset>
                                                        </div>

                                                        <!-- Column 3 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Secondary Period of Attendance From ✨ -->
                                                            <Fieldset :class="educ_secondary.period_attendance_from.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_secondary.period_attendance_from.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Period of Attendance From:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                    :model="educ_secondary.period_attendance_from.input"
                                                                    dateFormat="yy"
                                                                    :placeholder="'Select Period of Attendance From'"
                                                                    size="small"
                                                                    showIcon
                                                                    class="w-full"
                                                                    @updateDate="(d) => educ_secondary.period_attendance_from.input = d"
                                                                    :viewMode="'year'"
                                                                    :disabled="activeStore.pdsData.education.secondary.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>

                                                            </Fieldset>

                                                            <!-- ✨ Secondary Period of Attendance To ✨ -->
                                                            <Fieldset :class="educ_secondary.period_attendance_to.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_secondary.period_attendance_to.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Period of Attendance To:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                

                                                                <Calendar
                                                                    :model="educ_secondary.period_attendance_to.input"
                                                                    dateFormat="yy"
                                                                    :placeholder="'Select Period of Attendance To'"
                                                                    size="small"
                                                                    showIcon
                                                                    class="w-full"
                                                                    @updateDate="(d) => educ_secondary.period_attendance_to.input = d"
                                                                    :viewMode="'year'"
                                                                    :disabled="activeStore.pdsData.education.secondary.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>
                                                            </Fieldset>
                                                        </div>
                                                    </div>
                                                    <Button v-if="activeStore.pdsData.education.secondary.not_applicable == null || activeStore.pdsData.education.secondary.not_applicable == false && props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" @click="removeObjectChildFromArray(activeStore.pdsData.education.secondary.details, educ_secondary_index)"><i class="pi pi-times text-xs"></i></Button>
                                                </div>
                                                <Divider/>
                                            </template>

                                        </template>
                                    </Card>
                                    <Card class="bg-[#71D5E4] mb-2 shadow-lg">
                                        <template #content>
                                            <div class="flex flex-col xl:flex-row items-center gap-2">
                                                <p>Vocational / Trade Course</p>
                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                    <!-- <Button @click="addFields('education', 'vocational', 'details')" size="small" class="text-xs" severity="info" :disabled="activeStore.pdsData.education.vocational.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                                    <div class="flex items-center">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.education.vocational.not_applicable" 
                                                            @update:modelValue="applyNotApplicableArray($event, 'education', 'vocational')"
                                                            binary
                                                        ></Checkbox>
                                                        <span class="ml-1 text-xs">N/A</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <template v-for="educ_voc, educ_voc_details in activeStore.pdsData.education.vocational.details">
                                                <div class="flex items-center px-2 gap-2 p-2 relative">
                                                    <div class="grid grid-cols-1 xl:grid-cols-3 grow gap-4">
                                                        <!-- Column 1 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Vocational Name of School ✨ -->
                                                            <Fieldset :class="educ_voc.name_of_school.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_voc.name_of_school.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Name of School:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat nang BUO ang pangalan ng iskwelahan, HUWAG PAIKLIIN' , ...tooltipPT('text-white') }">Help?</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_voc.name_of_school.input" size="small" class="w-full" placeholder="Input Name of School" :disabled="activeStore.pdsData.education.vocational.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Vocational Highest units ✨ -->
                                                            <Fieldset :class="educ_voc.highest_units_earned.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_voc.highest_units_earned.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Highest Level/Units Earned <span class="text-xs">(if not graduated):</span></p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_voc.highest_units_earned.input" size="small" class="w-full" placeholder="Input Highest Level/Units Earned" :disabled="activeStore.pdsData.education.vocational.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Vocational Scholarships ✨ -->
                                                            <Fieldset :class="educ_voc.scholarship.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_voc.scholarship.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Scholarship/Academic Honors Achieved:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_voc.scholarship.input" size="small" class="w-full" placeholder="Input Scholarship/Academic Honors Achieved" :disabled="activeStore.pdsData.education.vocational.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>
                                                        </div>

                                                        <!-- Column 2 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Vactional Basic Education ✨ -->
                                                            <Fieldset :class="educ_voc.education_degree_course.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_voc.education_degree_course.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <div class="flex flex-col xl:flex-row items-start xl:items-center">
                                                                            <p class="text-xs xl:text-sm whitespace-nowrap font-bold">Basic Education/Degree/Course </p>
                                                                            <p class="text-xs">(Write in full):</p>
                                                                        </div>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_voc.education_degree_course.input" size="small" class="w-full" placeholder="Input Education/Degree/Course" :disabled="activeStore.pdsData.education.vocational.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Vocational Year Graduated ✨ -->
                                                            <Fieldset :class="educ_voc.year_graduated.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_voc.year_graduated.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Year Graduated:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                :model="educ_voc.year_graduated.input"
                                                                dateFormat="yy"
                                                                :placeholder="'Select year graduated'"
                                                                size="small"
                                                                showIcon
                                                                class="w-full"
                                                                @updateDate="(d) => educ_voc.year_graduated.input = d"
                                                                :viewMode="'year'"
                                                                :disabled="activeStore.pdsData.education.vocational.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>
                                                            </Fieldset>
                                                        </div>

                                                        <!-- Column 3 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Secondary Period of Attendance From ✨ -->
                                                            <Fieldset :class="educ_voc.period_attendance_from.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_voc.period_attendance_from.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Period of Attendance From:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                    :model="educ_voc.period_attendance_from.input"
                                                                    dateFormat="yy"
                                                                    :placeholder="'Select Period of Attendance From'"
                                                                    size="small"
                                                                    showIcon
                                                                    class="w-full"
                                                                    @updateDate="(d) => educ_voc.period_attendance_from.input = d"
                                                                    :viewMode="'year'"
                                                                    :disabled="activeStore.pdsData.education.vocational.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>

                                                            </Fieldset>

                                                            <!-- ✨ Secondary Period of Attendance To ✨ -->
                                                            <Fieldset :class="educ_voc.period_attendance_to.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_voc.period_attendance_to.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Period of Attendance To:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                    :model="educ_voc.period_attendance_to.input"
                                                                    dateFormat="yy"
                                                                    :placeholder="'Select Period of Attendance To'"
                                                                    size="small"
                                                                    showIcon
                                                                    class="w-full"
                                                                    @updateDate="(d) => educ_voc.period_attendance_to.input = d"
                                                                    :viewMode="'year'"
                                                                    :disabled="activeStore.pdsData.education.vocational.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>
                                                            </Fieldset>
                                                        </div>
                                                    </div>
                                                    <Button v-if="activeStore.pdsData.education.vocational.not_applicable == null || activeStore.pdsData.education.vocational.not_applicable == false && props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" @click="removeObjectChildFromArray(activeStore.pdsData.education.vocational.details, educ_voc_details)"><i class="pi pi-times text-xs"></i></Button>
                                                </div>
                                                <Divider/>
                                            </template>

                                    
                                        </template>
                                    </Card>
                                    <Card class="bg-[#53CDDF] mb-2 shadow-lg">
                                        <template #content>
                                            <div class="flex flex-col xl:flex-row items-center gap-2">
                                                <p>College</p>
                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                    <!-- <Button  @click="addFields('education', 'college', 'details')" size="small" class="text-xs" severity="info" :disabled="activeStore.pdsData.education.college.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                                    <div class="flex items-center">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.education.college.not_applicable" 
                                                            @update:modelValue="applyNotApplicableArray($event, 'education', 'college')"
                                                            binary
                                                        ></Checkbox>
                                                        <span class="ml-1 text-xs">N/A</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <template v-for="educ_college, educ_college_index in activeStore.pdsData.education.college.details">
                                                <div class="w-full flex items-center px-2 gap-2 p-2 relative">
                                                    <div class="grid grid-cols-1 xl:grid-cols-3 grow gap-4">
                                                        <!-- Column 1 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ College Name of School ✨ -->
                                                            <Fieldset :class="educ_college.name_of_school.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_college.name_of_school.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Name of School:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat nang BUO ang pangalan ng iskwelahan, HUWAG PAIKLIIN' , ...tooltipPT('text-white') }">Help?</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_college.name_of_school.input" size="small" class="w-full" placeholder="Input Name of School" :disabled="activeStore.pdsData.education.college.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ College Highest units ✨ -->
                                                            <Fieldset :class="educ_college.highest_units_earned.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_college.highest_units_earned.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Highest Level/Units Earned <span class="text-xs">(if not graduated):</span></p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_college.highest_units_earned.input" size="small" class="w-full" placeholder="Input Highest Level/Units Earned" :disabled="activeStore.pdsData.education.college.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ College Scholarships ✨ -->
                                                            <Fieldset :class="educ_college.scholarship.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_college.scholarship.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Scholarship/Academic Honors Achieved:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_college.scholarship.input" size="small" class="w-full" placeholder="Input Scholarship/Academic Honors Achieved" :disabled="activeStore.pdsData.education.college.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>
                                                        </div>

                                                        <!-- Column 2 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ College Basic Education ✨ -->
                                                            <Fieldset :class="educ_college.education_degree_course.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_college.education_degree_course.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <div class="flex flex-col xl:flex-row items-start xl:items-center">
                                                                            <p class="text-xs xl:text-sm whitespace-nowrap font-bold">Basic Education/Degree/Course </p>
                                                                            <p class="text-xs">(Write in full):</p>
                                                                        </div>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_college.education_degree_course.input" size="small" class="w-full" placeholder="Input Education/Degree/Course" :disabled="activeStore.pdsData.education.college.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ College Year Graduated ✨ -->
                                                            <Fieldset :class="educ_college.year_graduated.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_college.year_graduated.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Year Graduated:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                :model="educ_college.year_graduated.input"
                                                                dateFormat="yy"
                                                                :placeholder="'Select year graduated'"
                                                                size="small"
                                                                showIcon
                                                                class="w-full"
                                                                @updateDate="(d) => educ_college.year_graduated.input = d"
                                                                :viewMode="'year'"
                                                                :disabled="activeStore.pdsData.education.college.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>
                                                            </Fieldset>
                                                        </div>

                                                        <!-- Column 3 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ College Period of Attendance From ✨ -->
                                                            <Fieldset :class="educ_college.period_attendance_from.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_college.period_attendance_from.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Period of Attendance From:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                    :model="educ_college.period_attendance_from.input"
                                                                    dateFormat="yy"
                                                                    :placeholder="'Select Period of Attendance From'"
                                                                    size="small"
                                                                    showIcon
                                                                    class="w-full"
                                                                    @updateDate="(d) => educ_college.period_attendance_from.input = d"
                                                                    :viewMode="'year'"
                                                                    :disabled="activeStore.pdsData.education.college.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>

                                                            </Fieldset>

                                                            <!-- ✨ College Period of Attendance To ✨ -->
                                                            <Fieldset :class="educ_college.period_attendance_to.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_college.period_attendance_to.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Period of Attendance To:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                    :model="educ_college.period_attendance_to.input"
                                                                    dateFormat="yy"
                                                                    :placeholder="'Select Period of Attendance To'"
                                                                    size="small"
                                                                    showIcon
                                                                    class="w-full"
                                                                    @updateDate="(d) => educ_college.period_attendance_to.input = d"
                                                                    :viewMode="'year'"
                                                                    :disabled="activeStore.pdsData.education.college.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>
                                                            </Fieldset>
                                                        </div>
                                                    </div>
                                                    <Button v-if="activeStore.pdsData.education.college.not_applicable == null || activeStore.pdsData.education.college.not_applicable == false && props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" @click="removeObjectChildFromArray(activeStore.pdsData.education.college.details, educ_college_index)"><i class="pi pi-times text-xs"></i></Button>
                                                </div>
                                                <Divider/>
                                            </template>

                                        </template>
                                    </Card>
                                    <Card class="bg-[#66D9FF] mb-2 shadow-lg">
                                        <template #content>
                                            <div class="flex flex-col xl:flex-row items-center gap-2">
                                                <p>Graduate Studies</p>
                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                    <!-- <Button @click="addFields('education', 'graduate_studies', 'details')" size="small" class="text-xs" severity="info" :disabled="activeStore.pdsData.education.graduate_studies.not_applicable"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                                    <div class="flex items-center">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.education.graduate_studies.not_applicable" 
                                                            @update:modelValue="applyNotApplicableArray($event, 'education', 'graduate_studies')"
                                                            binary
                                                        ></Checkbox>
                                                        <span class="ml-1 text-xs">N/A</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <template v-for="educ_graduate_studies, educ_graduate_studies_index in activeStore.pdsData.education.graduate_studies.details"> 
                                                <div class="flex items-center px-2 gap-2 p-2 relative">            
                                                    <div class="grid grid-cols-1 xl:grid-cols-3 grow gap-4">
                                                        <!-- Column 1 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Graduate Name of School ✨ -->
                                                            <Fieldset :class="educ_graduate_studies.name_of_school.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_graduate_studies.name_of_school.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Name of School:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat nang BUO ang pangalan ng iskwelahan, HUWAG PAIKLIIN' , ...tooltipPT('text-white') }">Help?</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_graduate_studies.name_of_school.input" size="small" class="w-full" placeholder="Input Name of School" :disabled="activeStore.pdsData.education.graduate_studies.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Graduate Highest units ✨ -->
                                                            <Fieldset :class="educ_graduate_studies.highest_units_earned.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_graduate_studies.highest_units_earned.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Highest Level/Units Earned <span class="text-xs">(if not graduated):</span></p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_graduate_studies.highest_units_earned.input" size="small" class="w-full" placeholder="Input Highest Level/Units Earned" :disabled="activeStore.pdsData.education.graduate_studies.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Graduate Scholarships ✨ -->
                                                            <Fieldset :class="educ_graduate_studies.scholarship.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_graduate_studies.scholarship.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Scholarship/Academic Honors Achieved:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_graduate_studies.scholarship.input" size="small" class="w-full" placeholder="Input Scholarship/Academic Honors Achieved" :disabled="activeStore.pdsData.education.graduate_studies.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>
                                                        </div>

                                                        <!-- Column 2 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Graduate Basic Education ✨ -->
                                                            <Fieldset :class="educ_graduate_studies.education_degree_course.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_graduate_studies.education_degree_course.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <div class="flex flex-col xl:flex-row items-start xl:items-center">
                                                                            <p class="text-xs xl:text-sm whitespace-nowrap font-bold">Basic Education/Degree/Course </p>
                                                                            <p class="text-xs">(Write in full):</p>
                                                                        </div>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <InputText v-model="educ_graduate_studies.education_degree_course.input" size="small" class="w-full" placeholder="Input Education/Degree/Course" :disabled="activeStore.pdsData.education.graduate_studies.not_applicable == true || props.viewOnly == true"></InputText>
                                                            </Fieldset>

                                                            <!-- ✨ Graduate Year Graduated ✨ -->
                                                            <Fieldset :class="educ_graduate_studies.year_graduated.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_graduate_studies.year_graduated.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Year Graduated:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                :model="educ_graduate_studies.year_graduated.input"
                                                                dateFormat="yy"
                                                                :placeholder="'Select year graduated'"
                                                                size="small"
                                                                showIcon
                                                                class="w-full"
                                                                @updateDate="(d) => educ_graduate_studies.year_graduated.input = d"
                                                                :viewMode="'year'"
                                                                :disabled="activeStore.pdsData.education.graduate_studies.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>
                                                            </Fieldset>
                                                        </div>

                                                        <!-- Column 3 -->
                                                        <div class="flex flex-col gap-4">
                                                            <!-- ✨ Graduate Period of Attendance From ✨ -->
                                                            <Fieldset :class="educ_graduate_studies.period_attendance_from.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_graduate_studies.period_attendance_from.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Period of Attendance From:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                    :model="educ_graduate_studies.period_attendance_from.input"
                                                                    dateFormat="yy"
                                                                    :placeholder="'Select Period of Attendance From'"
                                                                    size="small"
                                                                    showIcon
                                                                    class="w-full"
                                                                    @updateDate="(d) => educ_graduate_studies.period_attendance_from.input = d"
                                                                    :viewMode="'year'"
                                                                    :disabled="activeStore.pdsData.education.graduate_studies.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>

                                                            </Fieldset>

                                                            <!-- ✨ Graduate Period of Attendance To ✨ -->
                                                            <Fieldset :class="educ_graduate_studies.period_attendance_to.invalid ? 'bg-red-200': 'bg-transparent'" :pt="{legend:{class: educ_graduate_studies.period_attendance_to.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1 bg-transparent'}}">
                                                                <template #legend>
                                                                    <div class="w-full flex items-center justify-between pl-2">
                                                                        <p class="text-sm font-bold">Period of Attendance To:</p>
                                                                        <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                                    </div>
                                                                </template>
                                                                
                                                                <Calendar
                                                                    :model="educ_graduate_studies.period_attendance_to.input"
                                                                    dateFormat="yy"
                                                                    :placeholder="'Select Period of Attendance To'"
                                                                    size="small"
                                                                    showIcon
                                                                    class="w-full"
                                                                    @updateDate="(d) => educ_graduate_studies.period_attendance_to.input = d"
                                                                    :viewMode="'year'"
                                                                    :disabled="activeStore.pdsData.education.graduate_studies.not_applicable == true || props.viewOnly == true"
                                                                ></Calendar>
                                                            </Fieldset>
                                                        </div>
                                                    </div>
                                                    <Button v-if="activeStore.pdsData.education.graduate_studies.not_applicable == null || activeStore.pdsData.education.graduate_studies.not_applicable == false && props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" @click="removeObjectChildFromArray(activeStore.pdsData.education.graduate_studies.details, educ_graduate_studies_index)"><i class="pi pi-times text-xs"></i></Button>
                                                </div>
                                                <Divider/>
                                            </template>

                                        </template>
                                    </Card>
                                </div>
                            </div>
                        </template>
                        <template v-if="currentTab == 'eligibility'">
                            <div class="flex flex-col h-full gap-2">
                                <!--Eligibility-->
                                <div class="w-full flex items-center gap-2">
                                    <p class="font-bold underline text-lg">V. Eligibility</p>
                                    <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                        <!-- <Button v-if="props.mode == 'profile'" size="small" class="text-xs" @click="saveTab('eligibility')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                        <!-- <Button size="small" class="text-xs" severity="info" @click="addFields('eligibility', 'details', null)"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                        <div class="flex items-center">
                                            <Checkbox 
                                                v-model="activeStore.pdsData.eligibility.not_applicable" 
                                                @update:modelValue="applyNotApplicableArray($event, 'eligibility')"
                                                binary
                                            ></Checkbox>
                                            <span class="ml-1 text-xs">N/A</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                    <template v-for="el_details, el_index in activeStore.pdsData.eligibility.details">
                                        <div class="flex items-center px-2 gap-2 p-2 relative">
                                            <div class="grid grid-cols-1 xl:grid-cols-3 grow gap-4">
                                                <!-- ✨ Eligibility ✨ -->
                                                <Fieldset :class="el_details.eligibility.invalid ? 'bg-red-200': ''" :pt="{legend:{class: el_details.eligibility.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Eligibility:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" style="white-space: pre-line" v-tooltip="{ value: 'Para sa mga position na hindi nangangailangan ng eligibility, pindutin ang N/A' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="el_details.eligibility.input" size="small" class="w-full" placeholder="Input Eligibility" :disabled="activeStore.pdsData.eligibility.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Rating ✨ -->
                                                <Fieldset :class="el_details.rating.invalid ? 'bg-red-200': ''" :pt="{legend:{class: el_details.rating.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Rating:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Rating na nakalagay sa Board Rating Certificate / Certificate of Eligibility' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputNumber 
                                                        v-model="el_details.rating.input" 
                                                        class="w-full !text-xs" 
                                                        placeholder="Input Rating" 
                                                        :disabled="activeStore.pdsData.eligibility.not_applicable == true || props.viewOnly == true" 
                                                        :max="100" 
                                                        :minFractionDigits="2" 
                                                        :maxFractionDigits="2" 
                                                        :pt="{pcInputText:{root:{class:'px-[10px] py-[6px] !text-sm'}}}">
                                                    </InputNumber>
                                                </Fieldset>

                                                <!-- ✨ Date of Examination/Conferment ✨ -->
                                                <Fieldset :class="el_details.date_of_examination.invalid ? 'bg-red-200': ''" :pt="{legend:{class: el_details.date_of_examination.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Date of Examination/Conferment:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Araw nang pagkuha ng exam/paggawad ng sertipiko' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>

                                                    <Calendar
                                                        :model="el_details.date_of_examination.input"
                                                        dateFormat="yy-mm-dd"
                                                        :placeholder="'Input your Date of Examination/Conferment'"
                                                        size="small"
                                                        showIcon
                                                        class="w-full"
                                                        @updateDate="(d: any) => el_details.date_of_examination.input = d"
                                                        :disabled="activeStore.pdsData.eligibility.not_applicable == true || props.viewOnly == true"
                                                    ></Calendar>
                                                    
                                                </Fieldset>

                                                <!-- ✨ Place of Examination/Conferment ✨ -->
                                                <Fieldset :class="el_details.place_of_examination.invalid ? 'bg-red-200': ''" :pt="{legend:{class: el_details.place_of_examination.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Place of Examination/Conferment:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat nang BUO' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="el_details.place_of_examination.input" size="small" class="w-full" placeholder="Input Place of Examination/Conferment" :disabled="activeStore.pdsData.eligibility.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ License Number ✨ -->
                                                <Fieldset :class="el_details.license_number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: el_details.license_number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">License Number:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Para sa mga may hawak CSC Professional, CSC Sub-professional, at CSC Category II Eligibility,isulat ang N/A, Para sa mga PRC license holder, isulat ang numero na nakasulat sa PRC License Card' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    

                                                    <InputText v-model="el_details.license_number.input" size="small" class="w-full" placeholder="Input License Number" :disabled="activeStore.pdsData.eligibility.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Date of Validity ✨ -->
                                                <Fieldset :class="el_details.date_of_validity.invalid ? 'bg-red-200': ''" :pt="{legend:{class: el_details.date_of_validity.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <div class="flex items-center gap-1">
                                                                <p class="text-sm font-bold">
                                                                    <span>Date of Validity: </span>
                                                                </p>
                                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                                    <Checkbox 
                                                                        v-model="el_details.date_of_validity_not_applicable" 
                                                                        @change="el_details.date_of_validity.input = returnNotApplicable(el_details.date_of_validity_not_applicable)" 
                                                                        binary
                                                                    ></Checkbox>
                                                                    <p class="text-xs font-bold">N/A</p>
                                                                </div>
                                                            </div>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Para sa mga may hawak CSC Professional, CSC Sub-professional, at CSC Category II Eligibility,pindutin ang N/A, Para sa mga PRC license holder, isulat ang date na nakasulat sa PRC License Card' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <Calendar
                                                        :model="el_details.date_of_validity.input"
                                                        dateFormat="yy-mm-dd"
                                                        :placeholder="'Input your Date of Validity'"
                                                        size="small"
                                                        showIcon
                                                        class="w-full"
                                                        @updateDate="(d: any) => el_details.date_of_validity.input = d"
                                                        :disabled="activeStore.pdsData.eligibility.not_applicable == true || el_details.date_of_validity_not_applicable == true || props.viewOnly == true"
                                                    ></Calendar>
                                                </Fieldset>
                                            </div>
                                            <Button v-if="activeStore.pdsData.eligibility.not_applicable == null || activeStore.pdsData.eligibility.not_applicable == false && props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" :disabled="props.viewOnly" @click="removeObjectChildFromArray(activeStore.pdsData.eligibility.details, el_index)"><i class="pi pi-times text-xs"></i></Button>
                                        </div>
                                        <Divider/>
                                    </template>
                                </div>
                            </div>
                        </template>
                        <template v-if="currentTab == 'work'">
                            <div class="flex flex-col h-full gap-2">
                                <!--Work Experience-->
                                <div class="w-full flex items-center gap-2">
                                    <div class="w-full flex gap-2">
                                        <p class="font-bold underline text-lg">VI. Work Experience</p>
                                        <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                            <!-- <Button v-if="props.mode == 'profile'" size="small" class="text-xs" @click="saveTab('work')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                            <!-- <Button size="small" class="text-xs" severity="info"  @click="addFields('work', 'work_experience', 'details')" :disabled="activeStore.pdsData.work.work_experience.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->

                                            <div class="flex items-center">
                                                <Checkbox 
                                                    v-model="activeStore.pdsData.work.work_experience.not_applicable" 
                                                    @update:modelValue="applyNotApplicableArray($event, 'work_experience')"
                                                    binary
                                                ></Checkbox>
                                                <span class="ml-1 text-xs">N/A</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                    <template v-for="work_exp, work_exp_index in activeStore.pdsData.work.work_experience.details">
                                        <div class="flex items-center px-2 gap-2 p-2 relative">
                                            <div class="grid grid-cols-1 xl:grid-cols-3 grow gap-4">
                                                <!-- ✨ Department/Agency/Office/Company: ✨ -->
                                                <Fieldset :class="work_exp.department_agency.invalid ? 'bg-red-200': ''" :pt="{legend:{class: work_exp.department_agency.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <div class="flex flex-col xl:flex-row items-start xl:items-center">
                                                                <p class="text-[10px] xl:text-sm whitespace-nowrap font-bold">Department/Agency/Office/Company </p>
                                                            </div>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat nang BUO ang position title at KUMPLETONG PANGALAN ng department/agency/office/company. HUWAG PAIKLIIN' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="work_exp.department_agency.input" size="small" class="w-full" placeholder="Input Department/Agency/Office/Company" :disabled="activeStore.pdsData.work.work_experience.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Position Title: ✨ -->
                                                <Fieldset :class="work_exp.position_title.invalid ? 'bg-red-200': ''" :pt="{legend:{class: work_exp.position_title.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Position Title:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat nang BUO ang position title at KUMPLETONG PANGALAN ng department/agency/office/company. HUWAG PAIKLIIN' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="work_exp.position_title.input" size="small" class="w-full" placeholder="Input Position Title" :disabled="activeStore.pdsData.work.work_experience.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ GOV'T SERVICE (Y/N): ✨ -->
                                                <Fieldset :class="work_exp.government_service.invalid ? 'bg-red-200': ''" :pt="{legend:{class: work_exp.government_service.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">GOV'T SERVICE (Y/N):</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat ang Y kung ang hawak na position ay sa public or government employment N kung ang hawak na position ay sa private employment. Kung ikaw ay Job Order o Contract of Service, isulat ang N' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <Select 
                                                        v-model="work_exp.government_service.input" 
                                                        :options="listOptions.yes_no" 
                                                        optionLabel="description"
                                                        :placeholder="'Is Government Service?'"
                                                        filter
                                                        class="w-full"   
                                                        :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                        :disabled="activeStore.pdsData.work.work_experience.not_applicable == true || props.viewOnly == true"
                                                    ></Select>
                                                </Fieldset>

                                                <!-- ✨ Monthly Salary: ✨ -->
                                                <Fieldset :class="work_exp.monthly_salary.invalid ? 'bg-red-200': ''" :pt="{legend:{class: work_exp.monthly_salary.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Monthly Salary:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Buwanang Sahod' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="work_exp.monthly_salary.input" size="small" class="w-full" placeholder="Input Monthly Salary" :disabled="activeStore.pdsData.work.work_experience.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Salary Job/Pay Grade: ✨ -->
                                                <Fieldset :class="work_exp.salary_grade.invalid ? 'bg-red-200': ''" :pt="{legend:{class: work_exp.salary_grade.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Salary Job/Pay Grade:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Salary grade and salary step, isulat sa ganitong format 00-0 (e.g. 24-2, 24 for salary grade, 2 for salary step)' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="work_exp.salary_grade.input" size="small" class="w-full" placeholder="Input Salary Job/Pay Grade" :disabled="activeStore.pdsData.work.work_experience.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Status of Appointment ✨ -->
                                                <Fieldset :class="work_exp.status_of_appointment.invalid ? 'bg-red-200': ''" :pt="{legend:{class: work_exp.status_of_appointment.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold"> Status of Appointment:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="work_exp.status_of_appointment.input" size="small" class="w-full" placeholder="Input Status of Appointment" :disabled="activeStore.pdsData.work.work_experience.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Work Date From ✨ -->
                                                <Fieldset :class="work_exp.work_date_from.invalid ? 'bg-red-200': ''" :pt="{legend:{class: work_exp.work_date_from.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold"> Work Date From:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>

                                                        </div>
                                                    </template>
                                                    
                                                    <Calendar
                                                        :model="work_exp.work_date_from.input"
                                                        dateFormat="yy-mm-dd"
                                                        :placeholder="'Select Work Date From'"
                                                        size="small"
                                                        showIcon
                                                        class="w-full"
                                                        @updateDate="(d: any) => work_exp.work_date_from.input = d"
                                                        :disabled="activeStore.pdsData.work.work_experience.not_applicable == true || props.viewOnly == true"
                                                    ></Calendar>
                                                </Fieldset>

                                                <!-- ✨ Work Date To ✨ -->
                                                <Fieldset :class="work_exp.work_date_to.invalid ? 'bg-red-200': ''" :pt="{legend:{class: work_exp.work_date_to.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <div class="flex items-center gap-1">
                                                                <p class="text-sm font-bold">
                                                                    <span>Work Date To: </span>
                                                                </p>
                                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                                    <Checkbox 
                                                                        v-model="work_exp.work_date_to_present" 
                                                                        @change="work_exp.work_date_to.input = returnPresent(work_exp.work_date_to_present)" 
                                                                        binary
                                                                        :disabled="activeStore.pdsData.work.work_experience.not_applicable == true"
                                                                    ></Checkbox>
                                                                    <p class="text-xs font-bold">Present</p>
                                                                </div>
                                                            </div>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <Calendar
                                                        :model="work_exp.work_date_to.input"
                                                        dateFormat="yy-mm-dd"
                                                        :placeholder="'Select Work Date To'"
                                                        size="small"
                                                        showIcon
                                                        class="w-full"
                                                        @updateDate="(d: any) => work_exp.work_date_to.input = d"
                                                        :disabled="activeStore.pdsData.work.work_experience.not_applicable == true || work_exp.work_date_to_present == true || props.viewOnly == true"
                                                    ></Calendar>
                                                </Fieldset>
                                            </div>
                                            <Button v-if="activeStore.pdsData.work.work_experience.not_applicable == null || activeStore.pdsData.work.work_experience.not_applicable == false && props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" :disabled="props.viewOnly" @click="removeObjectChildFromArray(activeStore.pdsData.work.work_experience.details, work_exp_index)"><i class="pi pi-times text-xs"></i></Button>
                                        </div>
                                        <Divider/>
                                    </template>
                                </div>
                            </div>
                        </template>
                        <template v-if="currentTab == 'voluntary'">
                            <div class="flex flex-col h-full gap-2">
                                <!--Voluntary Work-->
                                <div class="w-full flex items-center gap-2">
                                    <p class="font-bold underline text-lg">VII. Voluntary Work</p>
                                    <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                        <!-- <Button v-if="props.mode == 'profile'" size="small" class="text-xs" @click="saveTab('voluntary')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                        <!-- <Button size="small" class="text-xs" severity="info" @click="addFields('voluntary', 'voluntary_work', 'details')" :disabled="activeStore.pdsData.voluntary.voluntary_work.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                        <div class="flex items-center">
                                            <Checkbox 
                                                v-model="activeStore.pdsData.voluntary.voluntary_work.not_applicable" 
                                                @update:modelValue="applyNotApplicableArray($event, 'voluntary_work')"
                                                binary
                                            ></Checkbox>
                                            <span class="ml-1 text-xs">N/A</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                    <template v-for="vol_work, vol_work_index in activeStore.pdsData.voluntary.voluntary_work.details">
                                        <div class="flex items-center px-2 gap-2 p-2 relative">
                                            <div class="grid grid-cols-1 xl:grid-cols-3 grow gap-4">
                                                <!-- ✨ Name & Address of Organization ✨ -->
                                                <Fieldset :class="vol_work.name_organization.invalid ? 'bg-red-200': ''" :pt="{legend:{class: vol_work.name_organization.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Name & Address of Organization:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang BUO pangalan at address ng organization kung saan ang voluntary work.' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="vol_work.name_organization.input" size="small" class="w-full" placeholder="Input your Name & Address of Organization" :disabled="activeStore.pdsData.voluntary.voluntary_work.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Voluntary Date From ✨ -->
                                                <Fieldset :class="vol_work.voluntary_date_from.invalid ? 'bg-red-200': ''" :pt="{legend:{class: vol_work.voluntary_date_from.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Date From:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>
                                                    
                                                <Calendar
                                                        :model="vol_work.voluntary_date_from.input"
                                                        dateFormat="yy-mm-dd"
                                                        :placeholder="'Select Voluntary Date From'"
                                                        size="small"
                                                        showIcon
                                                        class="w-full"
                                                        @updateDate="(d: any) => vol_work.voluntary_date_from.input = d"
                                                        :disabled="activeStore.pdsData.voluntary.voluntary_work.not_applicable == true || props.viewOnly == true"
                                                    ></Calendar>
                                                </Fieldset>

                                                <!-- ✨ Voluntary Date To ✨ -->
                                                <Fieldset :class="vol_work.voluntary_date_to.invalid ? 'bg-red-200': ''" :pt="{legend:{class: vol_work.voluntary_date_to.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <div class="flex items-center gap-1">
                                                                <p class="text-sm font-bold">
                                                                    <span>Date To: </span>
                                                                </p>
                                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                                    <Checkbox 
                                                                        v-model="vol_work.voluntary_date_to_present" 
                                                                        @change="vol_work.voluntary_date_to.input = returnPresent(vol_work.voluntary_date_to_present)" 
                                                                        binary
                                                                        :disabled="activeStore.pdsData.voluntary.voluntary_work.not_applicable == true"
                                                                    ></Checkbox>
                                                                    <p class="text-xs font-bold">Present</p>
                                                                </div>
                                                            </div>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <Calendar
                                                        :model="vol_work.voluntary_date_to.input"
                                                        dateFormat="yy-mm-dd"
                                                        :placeholder="'Select Voluntary Date From'"
                                                        size="small"
                                                        showIcon
                                                        class="w-full"
                                                        @updateDate="(d: any) => vol_work.voluntary_date_to.input = d"
                                                        :disabled="activeStore.pdsData.voluntary.voluntary_work.not_applicable == true || vol_work.voluntary_date_to_present == true || props.viewOnly == true"
                                                    ></Calendar>
                                                </Fieldset>

                                                <!-- ✨ Voluntary Number of Hours ✨ -->
                                                <Fieldset :class="vol_work.number_of_hours.invalid ? 'bg-red-200': ''" :pt="{legend:{class: vol_work.number_of_hours.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Number of Hours:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang KABUOAN/TOTAL na oras na nailaan sa paggawa ng voluntary work' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
        
                                                    <InputNumber v-model="vol_work.number_of_hours.input" class="w-full !text-xs" placeholder="Input Number of Hours" :disabled="activeStore.pdsData.voluntary.voluntary_work.not_applicable == true || props.viewOnly == true" :pt="{pcInputText:{root:{class:'px-[10px] py-[6px] !text-sm'}}}"></InputNumber>
                                                </Fieldset>

                                                <!-- ✨ Voluntary Position/Nature of Work✨ -->
                                                <Fieldset :class="vol_work.nature_of_work.invalid ? 'bg-red-200': ''" :pt="{legend:{class: vol_work.nature_of_work.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-sm font-bold">Position / Nature of Work:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Posisyon/ Uri ng Trabaho sa isinulat na organisasyon' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="vol_work.nature_of_work.input" size="small" class="w-full" placeholder="Input Position / Nature of Work" :disabled="activeStore.pdsData.voluntary.voluntary_work.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>
                                            </div>
                                            <Button v-if="activeStore.pdsData.voluntary.voluntary_work.not_applicable == null || activeStore.pdsData.voluntary.voluntary_work.not_applicable == false || props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" :disabled="props.viewOnly" @click="removeObjectChildFromArray(activeStore.pdsData.voluntary.voluntary_work.details, vol_work_index)"><i class="pi pi-times text-xs"></i></Button>
                                        </div>
                                        <Divider/>
                                    </template>
                                </div>
                            </div>
                        </template>
                        <template v-if="currentTab == 'development'">
                            <div class="flex flex-col h-full gap-2">
                                <!--Learning and Development-->          
                                <div class="w-full flex items-center gap-2">
                                    <p class="font-bold underline text-[11px] xl:text-lg">VIII. LEARNING AND DEVELOPMENT</p>
                                    <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                        <!-- <Button v-if="props.mode == 'profile'" size="small" class="text-xs" @click="saveTab('development')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                        <!-- <Button size="small" class="text-xs" severity="info" @click="addFields('development', 'learning_development', 'details')" :disabled="activeStore.pdsData.development.learning_development.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->

                                        <div class="flex items-center">
                                            <Checkbox 
                                                v-model="activeStore.pdsData.development.learning_development.not_applicable" 
                                                @update:modelValue="applyNotApplicableArray($event, 'learning_development')"
                                                binary
                                            ></Checkbox>
                                            <span class="ml-1 text-xs">N/A</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                    <template v-for="l_d, l_d_index in activeStore.pdsData.development.learning_development.details">
                                        <div class="flex items-center px-2 gap-2 p-2 relative">
                                            <div class="grid grid-cols-1 xl:grid-cols-3 grow gap-4">
                                                <!-- ✨ L&D Program Title✨ -->
                                                <Fieldset :class="l_d.program_title.invalid ? 'bg-red-200': ''" :pt="{legend:{class: l_d.program_title.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-xs font-bold">Title of Learning and Development Interventions/Training Program:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay nang BUO ang pamagat ng learning and development (L&D) interventions, seminar at mga training na sinalihan.' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="l_d.program_title.input" size="small" class="w-full" placeholder="Input Title of L&D Program" :disabled="activeStore.pdsData.development.learning_development.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>

                                                <!-- ✨ L&D Date From -->
                                                <Fieldset :class="l_d.program_date_from.invalid ? 'bg-red-200': ''" :pt="{legend:{class: l_d.program_date_from.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-xs font-bold">Date From:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>

                                                    <Calendar
                                                        :model="l_d.program_date_from.input"
                                                        dateFormat="yy-mm-dd"
                                                        :placeholder="'Select L&D Date From'"
                                                        size="small"
                                                        showIcon
                                                        class="w-full"
                                                        @updateDate="(d: any) => l_d.program_date_from.input = d"
                                                        :disabled="activeStore.pdsData.development.learning_development.not_applicable == true || props.viewOnly == true"
                                                    ></Calendar>
                                                    
                                                    
                                                </Fieldset>

                                                <!-- ✨ L&D Date To -->
                                                <Fieldset :class="l_d.program_date_to.invalid ? 'bg-red-200': ''" :pt="{legend:{class: l_d.program_date_to.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-xs font-bold">Date To:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>

                                                    <Calendar
                                                        :model="l_d.program_date_to.input"
                                                        dateFormat="yy-mm-dd"
                                                        :placeholder="'Select L&D Date To'"
                                                        size="small"
                                                        showIcon
                                                        class="w-full"
                                                        @updateDate="(d: any) => l_d.program_date_to.input = d"
                                                        :disabled="activeStore.pdsData.development.learning_development.not_applicable == true || props.viewOnly == true"
                                                    ></Calendar>
                                                </Fieldset>

                                                <!-- ✨ L&D Number of Hours -->
                                                <Fieldset :class="l_d.number_of_hours.invalid ? 'bg-red-200': ''" :pt="{legend:{class: l_d.number_of_hours.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-xs font-bold">Number of Hours:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm">&emsp;</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputNumber v-model="l_d.number_of_hours.input" class="w-full !text-xs" placeholder="Input Number of Hours" :disabled="activeStore.pdsData.development.learning_development.not_applicable == true || props.viewOnly == true" :pt="{pcInputText:{root:{class:'px-[10px] py-[6px] !text-sm'}}}"></InputNumber>
                                                </Fieldset>

                                                <!-- ✨ L&D Type -->
                                                <Fieldset :class="l_d.type_of_ld.invalid ? 'bg-red-200': ''" :pt="{legend:{class: l_d.type_of_ld.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-xs font-bold">Type of LD:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" style="white-space: pre-line" v-tooltip="{ value: '•Isulat ang Technical kung scientific ang trainings kung saan ang mga topic ay tungkol sa pagoversee ng mga trabaho ng oraganisasyon na incharge sa activity. •Isulat ang Supervisory kung ang topic ay patungkol sa mga pagpaplano, programa at pagdeliga ng mga gawain at pagevaluate sa mga performance ng mga empleyado. •Isulat ang Managerial kung ang training o seminar ay tungkol sa pamamahala ng mga empleyado, polisiya at ibang mga tungkulin ay sakop ang pagpaplano, pagorganisa, pagdirekta at pagkontrol sa mga gawain/aktibidad ng organisasyon o kumpanya.' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <Select 
                                                        v-model="l_d.type_of_ld.input" 
                                                        :options="listOptions.ldtype" 
                                                        optionLabel="description"
                                                        :placeholder="'Set L&D'"
                                                        filter
                                                        class="w-full"   
                                                        :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                        :disabled="activeStore.pdsData.development.learning_development.not_applicable == true || props.viewOnly == true"
                                                    ></Select>
                                                </Fieldset>

                                                <!-- ✨ L&D Conducted By -->
                                                <Fieldset :class="l_d.conducted_by.invalid ? 'bg-red-200': ''" :pt="{legend:{class: l_d.conducted_by.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-xs font-bold">Conducted / Sponsored By:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat nang BUO ang pangalan ng institution/agency na nagbigay o nagsponsor sa programa. HUWAG PAIKLIIN. (e.g. CSC should be Civil Service Commission).' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="l_d.conducted_by.input" size="small" class="w-full" placeholder="Input Conducted / Sponsored By" :disabled="activeStore.pdsData.development.learning_development.not_applicable == true || props.viewOnly == true"></InputText>
                                                </Fieldset>
                                            </div>
                                            <Button v-if="activeStore.pdsData.development.learning_development.not_applicable == null || activeStore.pdsData.development.learning_development.not_applicable == false && props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" :disabled="props.viewOnly" @click="removeObjectChildFromArray(activeStore.pdsData.development.learning_development.details, l_d_index)"><i class="pi pi-times text-xs"></i></Button>
                                        </div>
                                        <Divider/>
                                    </template>
                                </div>
                            </div>
                        </template>
                        <template v-if="currentTab == 'other'">
                            <div class="flex flex-col h-full gap-2">
                                <!--Other Information-->
                                <div class="w-full flex items-center gap-2 mb-2">
                                    <p class="font-bold underline text-lg">IX. OTHER INFORMATION</p>
                                    <!-- <Button v-if="props.mode == 'profile' && props.viewOnly == false" size="small" class="text-xs" @click="saveTab('other')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                    <div class="grid grid-cols-1 xl:grid-cols-3 items-start gap-3">
                                        <div class="flex flex-col">
                                            <div class="flex items-center gap-2 mb-2">
                                                <div class="flex flex-col">
                                                    <p class="text-xs xl:text-sm">Special Skills and Hobbies:</p>
                                                </div>
                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                    <!-- <Button @click="addFields('other', 'skills_hobbies', 'details')" size="small" class="text-xs" severity="info" :disabled="activeStore.pdsData.other.skills_hobbies.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                                    <div class="flex items-center">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.other.skills_hobbies.not_applicable" 
                                                            @update:modelValue="applyNotApplicableArray($event, 'skills_hobbies')"
                                                            binary
                                                        ></Checkbox>
                                                        <span class="ml-1 text-xs">N/A</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <template v-for="s_h, s_h_index in activeStore.pdsData.other.skills_hobbies.details">
                                                <div class="w-full flex items-center gap-2">
                                                    <!-- ✨ Special Skills and Hobbies ✨ -->
                                                    <Fieldset class="grow" :class="s_h.skill_hobby.invalid ? 'bg-red-200': ''" :pt="{legend:{class: s_h.skill_hobby.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                        <template #legend>
                                                            <div class="w-full flex items-center justify-between pl-2">
                                                                <p class="text-xs xl:text-sm font-bold">Special Skills and Hobbies:</p>
                                                                <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Mga kasanayan, halimbawa: Communication, Negotiation Mga hilig o libangan, halimbawa e.i Cooking, Singing Hindi pwedeng iwanang blangko ito.' , ...tooltipPT('text-white') }">Help?</span>
                                                            </div>
                                                        </template>
                                                        
                                                        <InputText v-model="s_h.skill_hobby.input" size="small" class="w-full" placeholder="Input your Special Skills and Hobbies" :disabled="activeStore.pdsData.other.skills_hobbies.not_applicable == true || props.viewOnly == true"></InputText>
                                                    </Fieldset>
                                                    <Button v-if="activeStore.pdsData.other.skills_hobbies.not_applicable == null || activeStore.pdsData.other.skills_hobbies.not_applicable == false && props.viewOnly == false" size="small" severity="danger" :disabled="props.viewOnly" @click="removeObjectChildFromArray(activeStore.pdsData.other.skills_hobbies.details, s_h_index)"><i class="pi pi-times text-xs"></i></Button>
                                                </div>
                                            </template>
                                        </div>
                                        <div class="flex flex-col">
                                            <div class="flex items-center gap-2 mb-2">
                                                <div class="flex flex-col">
                                                    <p class="text-xs xl:text-sm">Non-Academic Distinctions/Recognition:</p>
                                                </div>

                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                    <!-- <Button @click="addFields('other', 'distinctions_recognitions', 'details')" size="small" class="text-xs" severity="info" :disabled="activeStore.pdsData.other.distinctions_recognitions.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                                    <div class="flex items-center">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.other.distinctions_recognitions.not_applicable" 
                                                            @update:modelValue="applyNotApplicableArray($event, 'distinctions_recognitions')"
                                                            binary
                                                        ></Checkbox>
                                                        <span class="ml-1 text-xs">N/A</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <template v-for="d_r, d_r_index in activeStore.pdsData.other.distinctions_recognitions.details">
                                                <div class="w-full flex items-center gap-2">
                                                    <!-- ✨ Non-Academic Distinctions/Recognition ✨ -->
                                                    <Fieldset class="grow" :class="d_r.non_academic.invalid ? 'bg-red-200': ''" :pt="{legend:{class: d_r.non_academic.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                        <template #legend>
                                                            <div class="w-full flex items-center justify-between pl-2">
                                                                <p class="text-xs xl:text-sm font-bold">Non-Academic Distinctions/Recognition:</p>
                                                                <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat nang BUO ang mga pagkilala na natanggap.' , ...tooltipPT('text-white') }">Help?</span>
                                                            </div>
                                                        </template>
                                                        
                                                        <InputText v-model="d_r.non_academic.input" size="small" class="w-full" placeholder="Input your Non-Academic Distinctions/Recognition" :disabled="activeStore.pdsData.other.distinctions_recognitions.not_applicable == true || props.viewOnly == true"></InputText>
                                                    </Fieldset>
                                                    <Button v-if="activeStore.pdsData.other.distinctions_recognitions.not_applicable == null || activeStore.pdsData.other.distinctions_recognitions.not_applicable == false && props.viewOnly == false" size="small" severity="danger" :disabled="props.viewOnly" @click="removeObjectChildFromArray(activeStore.pdsData.other.distinctions_recognitions.details, d_r_index)"><i class="pi pi-times text-xs"></i></Button>
                                                </div>
                                            </template>
                                        </div>
                                        <div class="flex flex-col">
                                            <div class="flex items-center gap-2 mb-2">
                                                <div class="flex flex-col">
                                                    <p class="text-xs xl:text-sm">Membership in Association/Organization:</p>
                                                </div>
                                                <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                                    <!-- <Button @click="addFields('other', 'association_organizations', 'details')" size="small" class="text-xs" severity="info" :disabled="activeStore.pdsData.other.association_organizations.not_applicable == true"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                                    <div class="flex items-center">
                                                        <Checkbox 
                                                            v-model="activeStore.pdsData.other.association_organizations.not_applicable" 
                                                            @update:modelValue="applyNotApplicableArray($event, 'association_organizations')"
                                                            binary
                                                        ></Checkbox>
                                                        <span class="ml-1 text-xs">N/A</span>
                                                    </div>
                                                </div>
                                            </div>

                                                    
                                            <template v-for="a_o, a_o_index in activeStore.pdsData.other.association_organizations.details">
                                                <div class="flex items-center gap-2">
                                                    <!-- ✨ Membership in Association/Organization ✨ -->
                                                    <Fieldset class="grow" :class="a_o.membership.invalid ? 'bg-red-200': ''" :pt="{legend:{class: a_o.membership.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                        <template #legend>
                                                            <div class="w-full flex items-center justify-between pl-2">
                                                                <p class="text-xs xl:text-sm font-bold">Membership in Association/Organization:</p>
                                                                <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Isulat ang mga association/organization na kinaaaniban. Isulat nang BUO ang mga pangalan ng mga association/organization' , ...tooltipPT('text-white') }">Help?</span>
                                                            </div>
                                                        </template>
                                                        
                                                        <InputText v-model="a_o.membership.input" size="small" class="w-full" placeholder="Input your Membership in Association/Organization" :disabled="activeStore.pdsData.other.association_organizations.not_applicable == true || props.viewOnly == true"></InputText>
                                                    </Fieldset>
                                                    <Button v-if="activeStore.pdsData.other.association_organizations.not_applicable == null || activeStore.pdsData.other.association_organizations.not_applicable == false && props.viewOnly == false" size="small" severity="danger" :disabled="props.viewOnly" @click="removeObjectChildFromArray(activeStore.pdsData.other.association_organizations.details, a_o_index)"><i class="pi pi-times text-xs"></i></Button>
                                                </div>
                                            </template>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </template>
                        <template v-if="currentTab == 'questions'">
                            <div class="flex flex-col h-full gap-2">
                                <!--Questions-->
                                <div class="w-full flex items-center gap-2 mb-2">
                                    <div class="w-full flex items-center gap-2">
                                        <p class="font-bold underline text-lg">X. QUESTIONS</p>
                                        <!-- <Button v-if="props.mode == 'profile' && props.viewOnly == false" size="small" class="text-xs" @click="saveTab('questions')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                    </div>
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                    <!-- ✨ Question no. 34 ✨ -->
                                    <div class="flex items-center gap-2 mb-2 p-2 mx-2 rounded-lg" :class="(activeStore.pdsData.questions.q34_third_degree.invalid == true || activeStore.pdsData.questions.q34_fourth_degree.invalid == true) ? 'bg-red-200': 'bg-gray-200'">
                                        <div class="flex flex-col">
                                            <p class="">Question 34.</p>
                                            <p class="text-sm">
                                                Are you related by consanguinity or affinity to the appointing or recommending authority, or to the chief of bureau or office or to the person who has immediate supervision over you in the Office, Bureau or Department where you will be apppointed:
                                                <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ikaw ba ay related/kamag-anak ng Appointing Authority (Medical Center Chief)?' , ...tooltipPT('text-white') }">Help?</span>
                                            </p>
                                            <div class="flex w-full gap-5 mt-2">
                                                <div class="text-sm"> <!-- ✨ Question 34a ✨ -->
                                                    <p>
                                                        a. within the third degree?
                                                    </p>
                                                    <template v-for="choice in listOptions.yes_no" :key="choice.value">
                                                        <div class="flex items-center gap-2">
                                                            <RadioButton 
                                                                v-model="activeStore.pdsData.questions.q34_third_degree.input" 
                                                                :inputId="choice.value" 
                                                                name="value" 
                                                                :value="choice.value" 
                                                                :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                                :disabled="props.viewOnly"
                                                            />
                                                            <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                        </div>
                                                    </template>
                                                </div>
                                                <div class="text-sm"> <!-- ✨ Question 34b ✨ -->
                                                    <p>
                                                        b. within fourth degree (for Local Government Unit - Career Employees)?
                                                        <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                    </p>
                                                    <div class="w-full flex items-center gap-2">
                                                        <div class="flex flex-col">
                                                            <template v-for="choice in listOptions.yes_no" :key="choice.value">
                                                                <div class="flex items-center gap-2">
                                                                    <RadioButton 
                                                                        v-model="activeStore.pdsData.questions.q34_fourth_degree.input" 
                                                                        :inputId="choice.value" 
                                                                        name="value" 
                                                                        :value="choice.value" 
                                                                        :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                                        :disabled="props.viewOnly"
                                                                    />
                                                                    <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                                </div>
                                                            </template>
                                                        </div>
                                                        <template v-if="activeStore.pdsData.questions.q34_fourth_degree.input == 'Y'" >
                                                            <div class="grow px-2">
                                                                <!-- ✨ Question 34b details ✨ -->
                                                                <div class="w-full flex items-center grow gap-2">
                                                                    <div class="flex items-center gap-1 text-xs min-w-fit">
                                                                        If Yes, give details:
                                                                    </div>
                                                                    <InputText v-model="activeStore.pdsData.questions.q34_fourth_degree_details.input" size="small" class="w-full grow" placeholder="Add Details" :disabled="props.viewOnly"></InputText>
                                                                </div>
                                                            </div>
                                                        </template>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                        </div>
                                    </div>

                                    <!-- ✨ Question no. 35 ✨ -->
                                    <div class="flex flex-col grow mb-2 p-2 mx-2 rounded-lg" :class="(
                                        activeStore.pdsData.questions.q35_administrative_offense.invalid == true ||
                                        activeStore.pdsData.questions.q35_administrative_offense_details.invalid == true ||
                                        activeStore.pdsData.questions.q35_criminally_charged.invalid == true ||
                                        activeStore.pdsData.questions.q35_criminally_charged_details.invalid == true ||
                                        activeStore.pdsData.questions.q35_criminally_charged_date_filed.invalid == true ||
                                        activeStore.pdsData.questions.q35_criminally_charged_status.invalid == true 
                                        ) ? 'bg-red-200': 'bg-gray-200'">
                                        <p class="">Question 35.</p>
                                        <div class="flex w-full gap-5">
                                            <div class="text-sm">
                                                <p>
                                                    a. Have you ever been found guilty of any administrative offense? 
                                                    <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                </p>
                                                <div class="w-full flex items-center gap-2">
                                                    <div class="flex flex-col">
                                                        <template v-for="choice in listOptions.yes_no" :key="choice.value" >
                                                            <div class="flex items-center gap-2">
                                                                <RadioButton 
                                                                    v-model="activeStore.pdsData.questions.q35_administrative_offense.input" 
                                                                    :inputId="choice.value" 
                                                                    name="value" 
                                                                    :value="choice.value" 
                                                                    :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                                    :disabled="props.viewOnly"
                                                                />
                                                                <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                            </div>
                                                        </template>
                                                    </div>
                                                    <template v-if="activeStore.pdsData.questions.q35_administrative_offense.input == 'Y'" >
                                                        <div class="grow px-2">
                                                            <!-- ✨ Q35 Administrative offense details ✨ -->
                                                            <div class="flex flex-col items-start mb-2">
                                                                <div class="w-full flex items-center gap-2">
                                                                    <div class="flex items-center gap-1 text-xs min-w-fit">
                                                                        If Yes, give details:
                                                                    </div>
                                                                    <InputText v-model="activeStore.pdsData.questions.q35_administrative_offense_details.input" size="small" class="w-full" placeholder="Add Details" :disabled="props.viewOnly"></InputText>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </template>
                                                </div>
                                                
                                                
                                            </div>
                                            <div class="text-sm">
                                                <p>
                                                    b. Have you been criminally charged before any court?
                                                    <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                </p>
                                                <div class="w-full flex items-center gap-2">
                                                    <div class="flex flex-col">
                                                        <div v-for="choice in listOptions.yes_no" :key="choice.value" class="flex items-center gap-2">
                                                            <RadioButton 
                                                                v-model="activeStore.pdsData.questions.q35_criminally_charged.input" 
                                                                :inputId="choice.value" 
                                                                name="value" 
                                                                :value="choice.value" 
                                                                :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                                :disabled="props.viewOnly"
                                                            />
                                                            <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                        </div>
                                                    </div>
                                                    <template v-if="activeStore.pdsData.questions.q35_criminally_charged.input == 'Y'" >
                                                        <div class="grow px-2">
                                                            <!-- ✨ Q35 Criminally charged details ✨ -->
                                                            <div class="flex items-start gap-2">
                                                                <div>
                                                                    <p class="text-xs">If Yes, give details:</p> 
                                                                    <InputText v-model="activeStore.pdsData.questions.q35_criminally_charged_details.input" size="small" class="w-full" placeholder="Add Details" :disabled="props.viewOnly"></InputText>
                                                                </div>
                                                                <div>
                                                                    <p class="text-xs">Date Filed:</p> 
                                                                    <InputText v-model="activeStore.pdsData.questions.q35_criminally_charged_date_filed.input" size="small" class="w-full" placeholder="mm-dd-yyyy" :disabled="props.viewOnly"></InputText>
                                                                </div>
                                                                <div>
                                                                    <p class="text-xs">Status of Case:</p>
                                                                    <InputText v-model="activeStore.pdsData.questions.q35_criminally_charged_status.input" size="small" class="w-full" placeholder="Current Status of Case" :disabled="props.viewOnly"></InputText>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </template>
                                                </div>
                                                
                                            </div>
                                        </div>
                                    </div>

                                    <!-- ✨ Question no. 36 ✨ -->
                                    <div class="flex flex-col grow mb-2 p-2 mx-2 rounded-lg" :class="(activeStore.pdsData.questions.q36_conviction_court.invalid == true || activeStore.pdsData.questions.q36_conviction_court_details.invalid == true) ? 'bg-red-200' : 'bg-gray-200'">
                                        <p class="">Question 36.</p>
                                        <div class="flex w-full gap-5">
                                            <div class="text-sm">
                                                <p>
                                                    Have you ever been convicted of any crime or violation of any law, decree, ordinance, or regulation by any court or tribunal? 
                                                    <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                </p>
                                            </div>
                                        </div>

                                        <div class="w-full flex items-center gap-2">
                                            <div class="flex flex-col">
                                                <template v-for="choice in listOptions.yes_no" :key="choice.value">
                                                    <div class="flex items-center gap-2">
                                                        <RadioButton 
                                                            v-model="activeStore.pdsData.questions.q36_conviction_court.input" 
                                                            :inputId="choice.value" 
                                                            name="value" 
                                                            :value="choice.value" 
                                                            :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                            :disabled="props.viewOnly"
                                                        />
                                                        <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                    </div>
                                                </template>
                                            </div>

                                            <template v-if="activeStore.pdsData.questions.q36_conviction_court.input == 'Y'">
                                                <div class="px-2">
                                                    <!-- ✨ Q36 conviction court details ✨ -->
                                                    <div class="flex flex-col items-start mb-2">
                                                        <div class="w-full flex items-center justify-between">
                                                            <div class="flex items-center">
                                                                <Tag severity="secondary" size="small" :pt="{root:{class:'bg-transparent px-1'}}">
                                                                    <p class="text-xs">If YES, give details:</p>
                                                                </Tag>
                                                                <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'If YES, give details' , ...tooltipPT('text-white') }"></i>
                                                            </div>
                                                        </div>
                                                        <InputText v-model="activeStore.pdsData.questions.q36_conviction_court_details.input" size="small" class="w-full" placeholder="Add details" :disabled="props.viewOnly"></InputText>
                                                    </div>
                                                </div>
                                            </template>
                                        </div>
                                    </div>

                                    <!-- ✨ Question no. 37 ✨ -->
                                    <div class="flex flex-col grow mb-2 p-2 mx-2 rounded-lg" :class="(activeStore.pdsData.questions.q37_service_separation.invalid == true || activeStore.pdsData.questions.q37_service_separation_details.invalid == true) ? 'bg-red-200' : 'bg-gray-200'">
                                        <div class="flex items-center gap-2">
                                            <p class="">Question 37.</p>
                                            <span class="font-bold text-[#078DBA] text-sm" v-tooltip="{ value: 'Paraan ng pag-alis sa mga naunang ahensya o kumpanya na pinagtrabahuhan, halimbawa: Resignation Kung higit sa isang kumpanya na ang pinagtrabahuan, dapat ay may nakasulat ka dito.' , ...tooltipPT('text-white') }">Help?</span>
                                        </div>

                                        <div class="flex w-full gap-5">
                                            <div class="text-sm">
                                                <p>
                                                    Have you ever been separated from the service in any of the following modes: resignation, retirement, dropped from the rolls, dismissal, termination, end of term, finished contract or phased out (abolition) in the public or private sector? 
                                                    <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                </p>
                                            </div>
                                        </div>

                                        <div class="w-full flex items-center gap-2">
                                            <div class="flex flex-col">
                                                <template v-for="choice in listOptions.yes_no" :key="choice.value">
                                                    <div class="flex items-center gap-2">
                                                        <RadioButton 
                                                            v-model="activeStore.pdsData.questions.q37_service_separation.input" 
                                                            :inputId="choice.value" 
                                                            name="value" 
                                                            :value="choice.value" 
                                                            :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                            :disabled="props.viewOnly"
                                                        />
                                                        <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                    </div>
                                                </template>
                                            </div>

                                            <div v-if="activeStore.pdsData.questions.q37_service_separation.input == 'Y'" class=" px-2">
                                                <!-- ✨ Q36 conviction court details ✨ -->
                                                <div class="flex flex-col items-start mb-2">
                                                        <div class="w-full flex items-center justify-between">
                                                            <div class="flex items-center">
                                                                <Tag severity="secondary" size="small" :pt="{root:{class:'bg-transparent px-1'}}">
                                                                    <p class="text-xs">If YES, give details:</p>
                                                                </Tag>
                                                                <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'If YES, give details' , ...tooltipPT('text-white') }"></i>
                                                            </div>
                                                        </div>
                                                        <InputText v-model="activeStore.pdsData.questions.q37_service_separation_details.input" size="small" class="w-full" placeholder="Add details" :disabled="props.viewOnly"></InputText>
                                                    </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- ✨ Question no. 38 ✨ -->
                                    <div class="flex flex-col grow mb-2 p-2 mx-2 rounded-lg" :class="(
                                        activeStore.pdsData.questions.q38_resignation_due_to_election.invalid == true ||
                                        activeStore.pdsData.questions.q38_resignation_due_to_election_details.invalid == true ||
                                        activeStore.pdsData.questions.q38_resignation_promote_campaign.invalid == true ||
                                        activeStore.pdsData.questions.q38_resignation_promote_campaign_details.invalid == true 
                                    ) ? 'bg-red-200' : 'bg-gray-200'">
                                        <p class="">Question 38.</p>
                                        <div class="flex w-full gap-5">
                                            <div class="text-sm">
                                                <p>
                                                    a. Have you ever been a candidate in a national or local election held within the last year (except Barangay election)?
                                                    <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                </p>
                                                <!-- ✨ Question 38 candidate in national or local election details ✨ -->
                                                <div class="w-full flex items-center gap-2">
                                                    <div class="flex flex-col">
                                                        <template v-for="choice in listOptions.yes_no" :key="choice.value">
                                                            <div class="flex items-center gap-2">
                                                                <RadioButton 
                                                                    v-model="activeStore.pdsData.questions.q38_resignation_due_to_election.input" 
                                                                    :inputId="choice.value" 
                                                                    name="value" 
                                                                    :value="choice.value" 
                                                                    :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                                    :disabled="props.viewOnly"
                                                                />
                                                                <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                            </div>
                                                        </template>
                                                    </div>

                                                    <template v-if="activeStore.pdsData.questions.q38_resignation_due_to_election.input == 'Y'" >
                                                        <!-- ✨ Q36 conviction court details ✨ -->
                                                        <div class="px-2">
                                                            <div class="flex flex-col items-start mb-2">
                                                                <div class="w-full flex items-center justify-between">
                                                                    <div class="flex items-center">
                                                                        <Tag severity="secondary" size="small" :pt="{root:{class:'bg-transparent px-1'}}">
                                                                            <p class="text-xs">If YES, give details:</p>
                                                                        </Tag>
                                                                        <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'If YES, give details' , ...tooltipPT('text-white') }"></i>
                                                                    </div>
                                                                </div>
                                                                <InputText v-model="activeStore.pdsData.questions.q38_resignation_due_to_election_details.input" size="small" class="w-full" placeholder="Add details" :disabled="props.viewOnly"></InputText>
                                                            </div>
                                                        </div>
                                                    </template>
                                                </div>
                                            </div>
                                            <div class="text-sm">
                                                <p>
                                                    b. Have you resigned from the government service during the three (3)-month period before the last election to promote/actively campaign for a national or local candidate?
                                                    <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                </p>
                                                <div class="flex items-center">
                                                    <div class="flex flex-col">
                                                        <template v-for="choice in listOptions.yes_no" :key="choice.value">
                                                            <div class="flex items-center gap-2">
                                                                <RadioButton 
                                                                    v-model="activeStore.pdsData.questions.q38_resignation_promote_campaign.input" 
                                                                    :inputId="choice.value" 
                                                                    name="value" 
                                                                    :value="choice.value" 
                                                                    :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                                    :disabled="props.viewOnly"
                                                                />
                                                                <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                            </div>
                                                        </template>
                                                    </div>

                                                    <template v-if="activeStore.pdsData.questions.q38_resignation_promote_campaign.input == 'Y'" >
                                                        <!-- ✨ Q36 conviction court details ✨ -->
                                                        <div class="px-2">
                                                            <template class="flex flex-col items-start mb-2">
                                                                <div class="w-full flex items-center justify-between">
                                                                    <div class="flex items-center">
                                                                        <Tag severity="secondary" size="small" :pt="{root:{class:'bg-transparent px-1'}}">
                                                                            <p class="text-xs">If YES, give details:</p>
                                                                        </Tag>
                                                                        <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'If YES, give details' , ...tooltipPT('text-white') }"></i>
                                                                    </div>
                                                                </div>
                                                                <InputText v-model="activeStore.pdsData.questions.q38_resignation_promote_campaign_details.input" size="small" class="w-full" placeholder="Add details" :disabled="props.viewOnly"></InputText>
                                                            </template>
                                                        </div>
                                                    </template>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- ✨ Question no. 39 ✨ -->
                                    <div class="flex flex-col grow mb-2 p-2 mx-2 rounded-lg" :class="(activeStore.pdsData.questions.q39_immigrant.invalid == true || activeStore.pdsData.questions.q39_immigrant_details.invalid == true) ? 'bg-red-200' : 'bg-gray-200'">
                                        <p class="">Question 39.</p>
                                        <div class="flex w-full gap-5">
                                            <div class="text-sm">
                                                <p>
                                                    Have you acquired the status of an immigrant or permanent resident of another country?
                                                    <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                </p>
                                            </div>
                                        </div>

                                        <div class="w-full flex items-center gap-2">
                                            <div class="flex flex-col">
                                                <template v-for="choice in listOptions.yes_no" :key="choice.value">
                                                    <div class="flex items-center gap-2">
                                                        <RadioButton 
                                                            v-model="activeStore.pdsData.questions.q39_immigrant.input" 
                                                            :inputId="choice.value" 
                                                            name="value" 
                                                            :value="choice.value" 
                                                            :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                            :disabled="props.viewOnly"
                                                        />
                                                        <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                    </div>
                                                </template>
                                            </div>

                                            <template v-if="activeStore.pdsData.questions.q39_immigrant.input == 'Y'">
                                                <!-- ✨ Q39 Immigrant details ✨ -->
                                                <div class="w-5/12 px-2">
                                                    <div class="flex flex-col items-start mb-2">
                                                        <div class="w-full flex items-center justify-between">
                                                            <div class="flex items-center">
                                                                <Tag severity="secondary" size="small" :pt="{root:{class:'bg-transparent px-1'}}">
                                                                    <p class="text-xs">If YES, give details:</p>
                                                                </Tag>
                                                                <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'If YES, give details' , ...tooltipPT('text-white') }"></i>
                                                            </div>
                                                        </div>
                                                        <InputText v-model="activeStore.pdsData.questions.q39_immigrant_details.input" size="small" class="w-full" placeholder="Add Details" :disabled="props.viewOnly"></InputText>
                                                    </div>
                                                </div>
                                            </template>
                                        </div>


                                    </div>

                                    <!-- ✨ Question no. 40 ✨ -->
                                    <div class="flex items-center gap-2 mb-2 p-2 mx-2 rounded-lg" :class="(
                                        activeStore.pdsData.questions.q40_indigenous_group.invalid == true ||
                                        activeStore.pdsData.questions.q40_indigenous_group_details.invalid == true ||
                                        activeStore.pdsData.questions.q40_pwd.invalid == true ||
                                        activeStore.pdsData.questions.q40_pwd_details.invalid == true ||
                                        activeStore.pdsData.questions.q40_solo_parent.invalid == true ||
                                        activeStore.pdsData.questions.q40_solo_parent_details.invalid == true 
                                    ) ? 'bg-red-200' : 'bg-gray-200'">
                                        <div class="flex flex-col">
                                            <p class="">Question 40.</p>
                                            <p class="text-sm">
                                                Pursuant to: (a) Indigenous People's Act (RA 8371); (b) Magna Carta for Disabled Persons (RA 7277); and (c) Solo Parents Welfare Act of 2000 (RA 8972), please answer the following items:
                                                <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                            </p>
                                            <div class="flex w-full gap-5 mt-2">
                                                <div class="text-sm"> <!-- ✨ Question 40a ✨ -->
                                                    <p>
                                                        a. Are you a member of any indigenous group?
                                                        <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                    </p>
                                                    <!-- ✨ Question 40a indigenous group details ✨ -->
                                                    <div class="w-full flex items-center gap-2">
                                                        <div class="flex flex-col">
                                                            <template v-for="choice in listOptions.yes_no" :key="choice.value" >
                                                                <div class="flex items-center gap-2">
                                                                    <RadioButton 
                                                                        v-model="activeStore.pdsData.questions.q40_indigenous_group.input" 
                                                                        :inputId="choice.value" 
                                                                        name="value" 
                                                                        :value="choice.value" 
                                                                        :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                                        :disabled="props.viewOnly"
                                                                    />
                                                                    <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                                </div>
                                                            </template>
                                                        </div>

                                                        <template v-if="activeStore.pdsData.questions.q40_indigenous_group.input == 'Y'">
                                                            <div class="px-2">
                                                                <div class="flex flex-col items-start mb-2">
                                                                    <div class="w-full flex items-center justify-between">
                                                                        <div class="flex items-center">
                                                                            <Tag severity="secondary" size="small" :pt="{root:{class:'bg-transparent px-1'}}">
                                                                                <p class="text-xs">If YES, give details:</p>
                                                                            </Tag>
                                                                            <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'If YES, give details' , ...tooltipPT('text-white') }"></i>
                                                                        </div>
                                                                    </div>
                                                                    <InputText v-model="activeStore.pdsData.questions.q40_indigenous_group_details.input" size="small" class="w-full" placeholder="Add Details" :disabled="props.viewOnly"></InputText>
                                                                </div>
                                                            </div>
                                                        </template>
                                                    </div>
                                                </div>
                                                <div class="text-sm"> <!-- ✨ Question 40b ✨ -->
                                                    <p>
                                                        b. Are you a person with disability?
                                                        <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                    </p>
                                                    <div class="w-full flex items-center gap-2">
                                                        <div class="flex flex-col">
                                                            <template v-for="choice in listOptions.yes_no" :key="choice.value">
                                                                <div class="flex items-center gap-2">
                                                                    <RadioButton 
                                                                        v-model="activeStore.pdsData.questions.q40_pwd.input" 
                                                                        :inputId="choice.value" 
                                                                        name="value" 
                                                                        :value="choice.value" 
                                                                        :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                                        :disabled="props.viewOnly"
                                                                    />
                                                                    <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                                </div>
                                                            </template>
                                                        </div>

                                                        <template v-if="activeStore.pdsData.questions.q40_pwd.input == 'Y'" >
                                                            <!-- ✨ Q40b disability details ✨ -->
                                                            <div class="px-2">
                                                                <div class="flex flex-col items-start mb-2">
                                                                    <div class="w-full flex items-center justify-between">
                                                                        <div class="flex items-center">
                                                                            <Tag severity="secondary" size="small" :pt="{root:{class:'bg-transparent px-1'}}">
                                                                                <p class="text-xs">If YES, give details:</p>
                                                                            </Tag>
                                                                            <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'If YES, give details' , ...tooltipPT('text-white') }"></i>
                                                                        </div>
                                                                    </div>
                                                                    <InputText v-model="activeStore.pdsData.questions.q40_pwd_details.input" size="small" class="w-full" placeholder="Add Details" :disabled="props.viewOnly"></InputText>
                                                                </div>
                                                            </div>
                                                        </template>
                                                    </div>
                                                </div>
                                                <div class="text-sm"> <!-- ✨ Question 40c ✨ -->
                                                    <p>
                                                        c. Are you a solo parent?
                                                        <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'Within Third Degree?' , ...tooltipPT('text-white') }"></i>
                                                    </p>
                                                    <div class="flex items-center">
                                                        <div class="flex flex-col">
                                                            <template v-for="choice in listOptions.yes_no" :key="choice.value">
                                                                <div class="flex items-center gap-2">
                                                                    <RadioButton 
                                                                        v-model="activeStore.pdsData.questions.q40_solo_parent.input" 
                                                                        :inputId="choice.value" 
                                                                        name="value" 
                                                                        :value="choice.value" 
                                                                        :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                                                                        :disabled="props.viewOnly"
                                                                    />
                                                                    <label :for="choice.description" class="text-sm">{{ choice.description }}</label>
                                                                </div>
                                                            </template>
                                                        </div>

                                                        <template v-if="activeStore.pdsData.questions.q40_solo_parent.input == 'Y'" >
                                                            <!-- ✨ Q36 conviction court details ✨ -->
                                                            <div class="px-2">
                                                                <div class="flex flex-col items-start mb-2">
                                                                    <div class="w-full flex items-center justify-between">
                                                                        <div class="flex items-center">
                                                                            <Tag severity="secondary" size="small" :pt="{root:{class:'bg-transparent px-1'}}">
                                                                                <p class="text-xs">If YES, give details:</p>
                                                                            </Tag>
                                                                            <i class="pi pi-question-circle text-emerald-600 text-xs" v-tooltip="{ value: 'If YES, give details' , ...tooltipPT('text-white') }"></i>
                                                                        </div>
                                                                    </div>
                                                                    <InputText v-model="activeStore.pdsData.questions.q40_solo_parent_details.input" size="small" class="w-full" placeholder="Add Details" :disabled="props.viewOnly"></InputText>
                                                                </div>
                                                            </div>
                                                        </template>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </template>
                        <template v-if="currentTab == 'references'">
                            <div class="flex flex-col h-full gap-2">
                                <!--References-->
                                <div class="w-full flex items-center gap-2">
                                    <div class="w-full flex gap-2">
                                        <p class="font-bold underline text-lg">XI. REFERENCES</p>
                                        <div v-if="props.viewOnly == false" class="flex items-center gap-2">
                                            <!-- <Button v-if="props.mode == 'profile'" size="small" class="text-xs" @click="saveTab('references')"><i class="pi pi-save text-xs"></i>Save</Button> -->
                                            <!-- <Button size="small" class="text-xs" severity="info" @click="addFields('references', 'character_references')"><i class="pi pi-plus text-xs"></i>Add</Button> -->
                                        </div>
                                    </div>
                                </div>

                                <div class="h-full px-2 overflow-y-auto max-h-[220px] xl:max-h-[560px]">
                                    <template v-for="c_r, c_r_index in activeStore.pdsData.references.character_references">
                                        <div class="flex items-center gap-2 p-2 p-2 relative">
                                            <div class="grid grid-cols-1 xl:grid-cols-4 grow gap-4">
                                                <!-- ✨ Reference Name -->
                                                <Fieldset :class="c_r.name.invalid ? 'bg-red-200': ''" :pt="{legend:{class: c_r.name.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-xs font-bold">Name:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang buong pangalan ng iyong sanggunian' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="c_r.name.input" size="small" class="w-full" placeholder="Input your reference's full name" :disabled="props.viewOnly"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Reference Address -->
                                                <Fieldset :class="c_r.address.invalid ? 'bg-red-200': ''" :pt="{legend:{class: c_r.address.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-xs font-bold">Address:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang address ng iyong sanggunian' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="c_r.address.input" size="small" class="w-full" placeholder="Input your reference's address" :disabled="props.viewOnly"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Reference Telephone No. -->
                                                <Fieldset :class="c_r.number.invalid ? 'bg-red-200': ''" :pt="{legend:{class: c_r.number.invalid ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-xs font-bold">Telephone No:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang telepono ng iyong sanggunian' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>
                                                    
                                                    <InputText v-model="c_r.number.input" size="small" class="w-full" placeholder="Input your reference's telephone no." :disabled="props.viewOnly"></InputText>
                                                </Fieldset>

                                                <!-- ✨ Reference Type -->
                                                <Fieldset :class="(c_r.type.invalid == true || c_r.others_remarks.invalid == true) ? 'bg-red-200': ''" :pt="{legend:{class: (c_r.type.invalid == true || c_r.others_remarks.invalid == true) ? 'w-full p-1 bg-red-200' : 'w-full p-1'}}">
                                                    <template #legend>
                                                        <div class="w-full flex items-center justify-between pl-2">
                                                            <p class="text-xs font-bold">Type:</p>
                                                            <span class="font-bold p-2 text-[#078DBA] text-sm" v-tooltip="{ value: 'Ilagay ang unang pangalan' , ...tooltipPT('text-white') }">Help?</span>
                                                        </div>
                                                    </template>

                                                    <Select 
                                                    v-model="c_r.type.input" 
                                                    :options="listOptions.character_reference_types" 
                                                    optionLabel="description"
                                                    :placeholder="'Set Character Reference Type'"
                                                    filter
                                                    class="w-full"   
                                                    :pt="{root:{class:'text-sm '}, label:{class:'px-[10px] py-[6px]'},option:{class:'text-sm'}, pcfilter:{root:{class:'text-xs'}}}"
                                                    :disabled="props.viewOnly"
                                                    ></Select>
                                                    
                                                    <template v-if="c_r.type.input != null">
                                                        <template v-if="c_r.type.input.value == 4">
                                                            <InputText v-model="c_r.others_remarks.input" size="small" class="w-full" placeholder="Specify reference details" :disabled="props.viewOnly"></InputText>
                                                        </template>
                                                    </template>
                                                </Fieldset>
                                            </div>
                                            <Button v-if="props.viewOnly == false" class="absolute top-0 right-0" size="small" severity="danger" :disabled="props.viewOnly" @click="removeObjectChildFromArray(activeStore.pdsData.references.character_references, c_r_index)"><i class="pi pi-times text-xs"></i></Button>
                                        </div>
                                        <Divider/>
                                    </template>
                                </div>
                            </div>
                        </template>
                        <div class="flex flex-col xl:flex-row xl:justify-between gap-2 mt-2">
                            <Button class="text-sm" :disabled="pdsTabs.findIndex(t => t.tab === currentTab) === 0"  @click="navigatePDS('previous')" severity="secondary"><i class="pi pi-arrow-left text-xs"></i>Previous</Button>
                            <Button class="text-sm" :disabled="pdsTabs.findIndex(t => t.tab === currentTab) === pdsTabs.length - 1" @click="navigatePDS('next')" severity="secondary">Next<i class="pi pi-arrow-right text-xs"></i></Button>
                        </div>
                    </div>
                </template>


            </div>
        </div>

        <Popover ref="credentials">
            <div class="flex flex-col gap-2 mb-2">
                <InputText v-model="activeStore.importCredentials.username" type="text" placeholder="Enter Username" class="w-full text-xs" fluid size="small"/>
                <Password v-model="activeStore.importCredentials.password" placeholder="Enter Password" class="w-full" fluid toggleMask :feedback="false" :pt="{ 
                    pcInputText: { root: { class:'py-1.5 px-2.5 text-xs w-full'} },
                }" >
                    <template #footer>
                        <Divider />
                        <ul class="text-sm pl-2 ml-2 my-0 leading-normal">
                            <li>At least one lowercase</li>
                            <li>At least one uppercase</li>
                            <li>At least one numeric</li>
                            <li>Minimum 8 characters</li>
                        </ul>
                    </template>
                </Password>
            </div>
            <div class="flex items-center gap-2 mb-2">
                <p class="text-xs">Account Type:</p>
                <div class="flex flex-col items-start gap-1">
                    <div class="flex items-center gap-2">
                        <RadioButton v-model="activeStore.importCredentials.account_type" inputId="pis1" name="pis" value="payroll" :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"/>
                        <label for="pis1" class="text-xs">PIS Account</label>
                    </div>
                    <div class="flex items-center gap-2 hidden"> <!--Hidden in jobportal, makes no purpose to import on portal itself for now-->
                        <RadioButton v-model="activeStore.importCredentials.account_type" inputId="jobportal2" name="jobportal" value="jobportal" :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"/>
                        <label for="jobportal2" class="text-xs">Job Portal</label>
                    </div>
                </div>
            </div>
            <!-- <Button size="small" class="text-xs w-full" @click="importPdsRegistration">Enter</Button> -->
        </Popover>

        <Dialog v-model:visible="visibleDialogs.previewPDS" modal header="Preview PDS" :style="{width:'95%'}">
            <!--Ternary value works here since we are not modifying data and only displaying-->
            <Fieldset legend="Personal Information" toggleable>
                <div class="grid grid-cols-1 xl:grid-cols-4 gap-3">
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Birthday:</p>
                        <InputText v-model="activeStore.pdsData.information.date_of_birth.input" size="small" class="w-full grow text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Place of Birth:</p>
                        <InputText v-model="activeStore.pdsData.information.place_of_birth.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Gender:</p>
                        <InputText
                            :value="activeStore.pdsData.information.sex?.input?.description 
                            ?? activeStore.pdsData.information.sex?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Civil Status:</p>
                        <InputText
                            :value="activeStore.pdsData.information.civil_status?.input?.description 
                            ?? activeStore.pdsData.information.civil_status?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Height:</p>
                        <InputText v-model="activeStore.pdsData.information.height.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Weight:</p>
                        <InputText v-model="activeStore.pdsData.information.weight.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Blood Type:</p>
                        <InputText
                            :value="activeStore.pdsData.information.blood_type?.input?.description 
                            ?? activeStore.pdsData.information.blood_type?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">GSIS:</p>
                        <InputText v-model="activeStore.pdsData.information.gsis_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">PAGIBIG:</p>
                        <InputText v-model="activeStore.pdsData.information.pagibig_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">SSS:</p>
                        <InputText v-model="activeStore.pdsData.information.sss_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">TIN:</p>
                        <InputText v-model="activeStore.pdsData.information.tin_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Agency Employee No:</p>
                        <InputText v-model="activeStore.pdsData.information.agency_employee_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Citizenship:</p>
                        <InputText
                            :value="activeStore.pdsData.information.citizenship?.input?.description 
                            ?? activeStore.pdsData.information.citizenship?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Citizen Mean:</p>
                        <InputText
                            :value="activeStore.pdsData.information.citizen_mean?.input?.description 
                            ?? activeStore.pdsData.information.citizen_mean?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Citizen Country:</p>
                        <InputText
                            :value="activeStore.pdsData.information.country?.input?.description 
                            ?? activeStore.pdsData.information.country?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Telephone No:</p>
                        <InputText v-model="activeStore.pdsData.information.telephone_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Mobile No:</p>
                        <InputText v-model="activeStore.pdsData.information.mobile_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Email Address:</p>
                        <InputText v-model="activeStore.pdsData.information.email_address.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Religion:</p>
                        <InputText v-model="activeStore.pdsData.information.religion.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Emergency Contact Person:</p>
                        <InputText v-model="activeStore.pdsData.information.emergency_contact_person.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Emergency Contact Person Number:</p>
                        <InputText v-model="activeStore.pdsData.information.emergency_contact_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>
                </div>
            </Fieldset>

            <Fieldset legend="Address" toggleable>
                <p class="text-sm mb-2 font-bold">Residential Address</p>
                <div class="grid grid-cols-1 xl:grid-cols-4 gap-3">
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">House/Block/Lot No:</p>
                        <InputText v-model="activeStore.pdsData.address.residential_house_blk_lot_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Street:</p>
                        <InputText v-model="activeStore.pdsData.address.residential_street.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Subdivision/Village:</p>
                        <InputText v-model="activeStore.pdsData.address.residential_subdivision_village.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Province:</p>
                        <InputText
                            :value="activeStore.pdsData.address.residential_province?.input?.description 
                            ?? activeStore.pdsData.address.residential_province?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">City/Municipality:</p>
                        <InputText
                            :value="activeStore.pdsData.address.residential_city_municipality?.input?.description 
                            ?? activeStore.pdsData.address.residential_city_municipality?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Barangay:</p>
                        <InputText
                            :value="activeStore.pdsData.address.residential_barangay?.input?.description 
                            ?? activeStore.pdsData.address.residential_barangay?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Zip Code:</p>
                        <InputText
                            :value="activeStore.pdsData.address.residential_zipcode?.input?.description 
                            ?? activeStore.pdsData.address.residential_zipcode?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>
                </div>

                <Divider/>

                <p class="text-sm mb-2 font-bold">Permanent Address</p>
                <div class="grid grid-cols-1 xl:grid-cols-4 gap-3">
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">House/Block/Lot No:</p>
                        <InputText v-model="activeStore.pdsData.address.permanent_house_blk_lot_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Street:</p>
                        <InputText v-model="activeStore.pdsData.address.permanent_street.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Subdivision/Village:</p>
                        <InputText v-model="activeStore.pdsData.address.permanent_subdivision_village.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Province:</p>
                        <InputText
                            :value="activeStore.pdsData.address.permanent_province?.input?.description 
                            ?? activeStore.pdsData.address.permanent_province?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div> 
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">City/Municipality:</p>
                        <InputText
                            :value="activeStore.pdsData.address.permanent_city_municipality?.input?.description 
                            ?? activeStore.pdsData.address.permanent_city_municipality?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Barangay:</p>
                        <InputText
                            :value="activeStore.pdsData.address.permanent_barangay?.input?.description 
                            ?? activeStore.pdsData.address.permanent_barangay?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div> 
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Zip Code:</p>
                        <InputText
                            :value="activeStore.pdsData.address.permanent_zipcode?.input?.description 
                            ?? activeStore.pdsData.address.permanent_zipcode?.input 
                            ?? ''"
                            size="small" class="w-full text-sm" disabled readonly
                        />
                    </div>
                </div>
            </Fieldset>

            <Fieldset legend="Family Background" toggleable>
                <div class="grid grid-cols-1 xl:grid-cols-4 gap-3">
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Spouse's Surname:</p>
                        <InputText :value="activeStore.pdsData.family.spouse_surname.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Spouse's First Name:</p>
                        <InputText :value="activeStore.pdsData.family.spouse_firstname.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Spouse's Middle Name:</p>
                        <InputText :value="activeStore.pdsData.family.spouse_middlename.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Name Extension:</p>
                        <InputText :value="activeStore.pdsData.family.spouse_extension.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>
                
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Occupation:</p>
                        <InputText v-model="activeStore.pdsData.family.spouse_occupation.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>
                    
                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Employer/Business Name:</p>
                        <InputText v-model="activeStore.pdsData.family.spouse_employer.input" size="small" class="w-full grow text-sm sm:w-auto" disabled readonly />
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Business Address:</p>
                        <InputText v-model="activeStore.pdsData.family.spouse_business_address.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Telephone No:</p>
                        <InputText v-model="activeStore.pdsData.family.spouse_business_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="grid grid-cols-5 gap-2 w-full xl:col-span-4">
                        <template v-for="child in activeStore.pdsData.family.child_info.details">
                            <div class="w-full flex items-center gap-2">
                                <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Child's Lastname:</p>
                                <InputText :value="child.last_name.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                            </div> 
                            <div class="w-full flex items-center gap-2">
                                    <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Child's First Name:</p>
                                <InputText :value="child.first_name.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                            </div> 
                            <div class="w-full flex items-center gap-2">
                                <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Child's Middle Name:</p>
                                <InputText :value="child.middle_name.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                            </div> 
                            <div class="w-full flex items-center gap-2">
                                <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Child's Suffix:</p>
                                <InputText :value="child.suffix.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                            </div> 
                            <div class="w-full flex items-center gap-2">
                                <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Birthday:</p>
                                <InputText v-model="child.bday.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                            </div> 
                        </template>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Father's Surname:</p>
                        <InputText :value="activeStore.pdsData.family.father_surname.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Father's First Name:</p>
                        <InputText :value="activeStore.pdsData.family.father_firstname.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Father's Middle Name:</p>
                        <InputText :value="activeStore.pdsData.family.father_middlename.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Name Extension:</p>
                        <InputText :value="activeStore.pdsData.family.father_extension.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Mother's Maiden Name-Surname:</p>
                        <InputText :value="activeStore.pdsData.family.mother_maidenname.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">First Name:</p>
                        <InputText :value="activeStore.pdsData.family.mother_firstname.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Middle Name:</p>
                        <InputText :value="activeStore.pdsData.family.mother_middlename.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                    </div>
                </div>
            </Fieldset>

            <Fieldset legend="Educational Background" toggleable>
                <p class="text-sm mb-2 max-w-max xl:w-full xl:break-words">Elementary</p>
                <template v-for="elem in activeStore.pdsData.education.elementary.details">
                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-3 mb-5">
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Name of School:</p>
                            <InputText v-model="elem.name_of_school.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">BASIC EDUCATION/DEGREE/COURSE:</p>
                            <InputText v-model="elem.education_degree_course.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">PERIOD OF ATTENDANCE:</p>
                            <InputText :value="`FROM: ${elem.period_attendance_from.input} TO ${elem.period_attendance_to.input}`" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">HIGHEST LEVEL/UNITS EARNED:</p>
                            <InputText v-model="elem.highest_units_earned.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">YEAR GRADUATED:</p>
                            <InputText v-model="elem.year_graduated.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">SCHOLARSHIP/ACADEMIC HONORS RECEIVED:</p>
                            <InputText v-model="elem.scholarship.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    </div>
                </template>

                <Divider/>

                <p class="text-sm mb-2 max-w-max xl:w-full xl:break-words">Secondary</p>
                <template v-for="secondary in activeStore.pdsData.education.secondary.details">
                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-3 mb-5">
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Name of School:</p>
                            <InputText v-model="secondary.name_of_school.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">BASIC EDUCATION/DEGREE/COURSE:</p>
                            <InputText v-model="secondary.education_degree_course.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">PERIOD OF ATTENDANCE:</p>
                            <InputText :value="`FROM: ${secondary.period_attendance_from.input} TO ${secondary.period_attendance_to.input}`" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">HIGHEST LEVEL/UNITS EARNED:</p>
                            <InputText v-model="secondary.highest_units_earned.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">YEAR GRADUATED:</p>
                            <InputText v-model="secondary.year_graduated.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">SCHOLARSHIP/ACADEMIC HONORS RECEIVED:</p>
                            <InputText v-model="secondary.scholarship.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    </div>
                </template>

                <Divider/>

                <p class="text-sm mb-2 max-w-max xl:w-full xl:break-words">Vocational</p>
                <template v-for="vocational in activeStore.pdsData.education.vocational.details">
                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-3 mb-5">
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Name of School:</p>
                            <InputText v-model="vocational.name_of_school.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">BASIC EDUCATION/DEGREE/COURSE:</p>
                            <InputText v-model="vocational.education_degree_course.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">PERIOD OF ATTENDANCE:</p>
                            <InputText :value="`FROM: ${vocational.period_attendance_from.input} TO ${vocational.period_attendance_to.input}`" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">HIGHEST LEVEL/UNITS EARNED:</p>
                            <InputText v-model="vocational.highest_units_earned.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">YEAR GRADUATED:</p>
                            <InputText v-model="vocational.year_graduated.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">SCHOLARSHIP/ACADEMIC HONORS RECEIVED:</p>
                            <InputText v-model="vocational.scholarship.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    </div>
                </template>

                <Divider/>

                <p class="text-sm mb-2 max-w-max xl:w-full xl:break-words">College</p>
                <template v-for="college in activeStore.pdsData.education.college.details">
                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-3 mb-5">
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Name of School:</p>
                            <InputText v-model="college.name_of_school.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">BASIC EDUCATION/DEGREE/COURSE:</p>
                            <InputText v-model="college.education_degree_course.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">PERIOD OF ATTENDANCE:</p>
                            <InputText :value="`FROM: ${college.period_attendance_from.input} TO ${college.period_attendance_to.input}`" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">HIGHEST LEVEL/UNITS EARNED:</p>
                            <InputText v-model="college.highest_units_earned.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">YEAR GRADUATED:</p>
                            <InputText v-model="college.year_graduated.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">SCHOLARSHIP/ACADEMIC HONORS RECEIVED:</p>
                            <InputText v-model="college.scholarship.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    </div>
                </template>

                <Divider/>

                <p class="text-sm mb-2 max-w-max xl:w-full xl:break-words">Graduate Studies</p>
                <template v-for="graduate_studies in activeStore.pdsData.education.graduate_studies.details">
                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-3">
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Name of School:</p>
                            <InputText v-model="graduate_studies.name_of_school.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">BASIC EDUCATION/DEGREE/COURSE:</p>
                            <InputText v-model="graduate_studies.education_degree_course.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">PERIOD OF ATTENDANCE:</p>
                            <InputText :value="`FROM: ${graduate_studies.period_attendance_from.input} TO ${graduate_studies.period_attendance_to.input}`" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">HIGHEST LEVEL/UNITS EARNED:</p>
                            <InputText v-model="graduate_studies.highest_units_earned.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">YEAR GRADUATED:</p>
                            <InputText v-model="graduate_studies.year_graduated.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                    <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">SCHOLARSHIP/ACADEMIC HONORS RECEIVED:</p>
                            <InputText v-model="graduate_studies.scholarship.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    </div>
                </template>
        
            </Fieldset>
                
            <Fieldset legend="Eligibility" toggleable>
                <template v-for="el in activeStore.pdsData.eligibility.details">
                    <div class="grid grid-cols-1 xl:grid-cols-4 gap-3">
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Eligibility:</p>
                            <InputText v-model="el.eligibility.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                        
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Rating:</p>
                            <InputText v-model="el.rating.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Date of Examination/Conferment:</p>
                            <InputText v-model="el.date_of_examination.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Place of Examination/Conferment:</p>
                            <InputText v-model="el.place_of_examination.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div> 
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">License Number:</p>
                            <InputText v-model="el.license_number.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Date of Validity:</p>
                            <InputText v-model="el.date_of_validity.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    </div>
                </template>
            </Fieldset>

            <Fieldset legend="Work Experience" toggleable>
                <template v-for="work in activeStore.pdsData.work.work_experience.details">
                    <div class="grid grid-cols-1 xl:grid-cols-4 gap-3">
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Department/Agency/Office/Company:</p>
                            <InputText v-model="work.department_agency.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>

                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Position Title:</p>
                            <InputText v-model="work.position_title.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div> 
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Government Service:</p>
                            <InputText
                                :value="work.government_service?.input?.description 
                                ?? work.government_service?.input 
                                ?? ''"
                                size="small" class="w-full text-sm" disabled readonly
                            />
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Monthly Salary:</p>
                            <InputText v-model="work.monthly_salary.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Salary Job/Pay Grade:</p>
                            <InputText v-model="work.salary_grade.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div> 
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Date From:</p>
                            <InputText v-model="work.work_date_from.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Date To:</p>
                            <InputText v-model="work.work_date_to.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    </div>
                </template>
            </Fieldset>
            
            <Fieldset legend="Voluntary Work" toggleable>
                <template v-for="voluntary in activeStore.pdsData.voluntary.voluntary_work.details">
                    <div class="grid grid-cols-1 xl:grid-cols-4 gap-3">
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Name & Address of Organization:</p>
                            <InputText v-model="voluntary.name_organization.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Date From:</p>
                            <InputText v-model="voluntary.voluntary_date_from.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Date To:</p>
                            <InputText v-model="voluntary.voluntary_date_to.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Number of Hours:</p>
                            <InputText v-model="voluntary.number_of_hours.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>  
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Position / Nature of Work:</p>
                            <InputText v-model="voluntary.nature_of_work.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    </div>
                </template>
            </Fieldset>

            <Fieldset legend="Learning and Development" toggleable>
                <template v-for="ld in activeStore.pdsData.development.learning_development.details">
                    <div class="grid grid-cols-1 xl:grid-cols-4 gap-3">
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2 col-span-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Title of Learning and Development Interventions/Training Program:</p>
                            <InputText v-model="ld.program_title.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Date From:</p>
                            <InputText v-model="ld.program_date_from.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Date To:</p>
                            <InputText v-model="ld.program_date_to.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Number of Hours:</p>
                            <InputText v-model="ld.number_of_hours.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div> 
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Type of LD:</p>
                            <InputText
                                :value="ld.type_of_ld?.input?.description 
                                ?? ld.type_of_ld?.input 
                                ?? ''"
                                size="small" class="w-full text-sm" disabled readonly
                            />
                        </div>
                        <div class="w-full flex flex-col sm:flex-row items-start sm:items-center gap-2">
                            <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Conducted / Sponsored By:</p>
                            <InputText v-model="ld.conducted_by.input" size="small" class="w-full text-sm" disabled readonly></InputText>
                        </div>
                    </div>
                </template>
            </Fieldset>

            <!--Preview in pis pds does not have questions inside-->

            <Fieldset legend="Other Information" toggleable>
                <div class="grid grid-cols-1 xl:grid-cols-3 gap-3">
                    <div class="w-full flex flex-col items-start gap-2 flex-1">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Special Skills and Hobbies:</p>
                        <template v-for="skill in activeStore.pdsData.other.skills_hobbies.details">
                            <InputText v-model="skill.skill_hobby.input" size="small" class="w-full flex-1 text-sm" disabled readonly></InputText>
                        </template>
                    </div> 
                    <div class="w-full flex flex-col items-start gap-2 flex-1">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Non-Academic Distinctions/Recognition:</p>
                        <template v-for="d_r in activeStore.pdsData.other.distinctions_recognitions.details">
                            <InputText v-model="d_r.non_academic.input" size="small" class="w-full flex-1 text-sm" disabled readonly></InputText>
                        </template>
                    </div> 
                    <div class="w-full flex flex-col items-start gap-2 flex-1">
                        <p class="text-xs xl:text-sm max-w-max xl:w-full xl:break-words">Membership in Association/Organization:</p>
                        <template v-for="member in activeStore.pdsData.other.association_organizations.details">
                            <InputText v-model="member.membership.input" size="small" class="w-full flex-1 text-sm" disabled readonly></InputText>
                        </template>
                    </div> 
                </div>
            </Fieldset>
        </Dialog>
    
        <Drawer v-model:visible="visibleDrawers.validationPdsErrors" position="right" class="w-full xl:w-4/12" header="PDS Error Fields">
            <template v-for="pds_error in activeStore.pdsValidationErrors">
                <Message class="min-w-min" severity="error">
                    <p class="whitespace-nowrap text-sm">{{pds_error}}</p>
                </Message>
            </template>
        </Drawer>

    </template>
    <template v-else>
        pds loading
    </template>
</template>
<script setup lang="ts">
import { ref, onMounted, inject, watch } from 'vue'
import axios from '@/services/axios'
import { PDS_API } from '@/api_config';
import { tooltipPT } from '@/schema/tooltip';
import {capitalize, getLocalStorage, setLocalStorage, removeLocalStorage, deepClone, removeCookie} from '@/reusables/functions';

import Calendar from '@/reusables/components/Calendar.vue';

import { useListOptionsStore } from '@/stores/ListOptions';
import { createPdsDataStore } from '@/stores/PdsData';
import { storeToRefs } from 'pinia';

const alert: any = inject('alert');
const toast: any = inject('toast');


const props = withDefaults(defineProps<{
    type: 'payroll' | 'jobportal',
    mode?: 'apply' | 'profile',
    applicant?: any,
    viewOnly?: boolean
}>(), {
    applicant: {id: null, id_type: null},
    viewOnly: false
})

const uselistoptionsstore = useListOptionsStore()
const { listOptions } = storeToRefs(uselistoptionsstore)
const { 
    getCountries, 
    getProvinces,
    getCityMunicipalities,
    getBarangay,
    getZipCodes,
    getCharacterReferenceTypes 
} = uselistoptionsstore


const useDynamicStore = createPdsDataStore('jobportal')
const activeStore: any = useDynamicStore()

const currentTab = ref('information')
const pdsTabs = ref([
    {tab:'information', description: 'I. PERSONAL INFORMATION', icon: 'pi pi-user'},
    {tab:'address', description: 'II. ADDRESS', icon: 'pi pi-map-marker'},
    {tab:'family', description: 'III. FAMILY BACKGROUND', icon: 'pi pi-users'},
    {tab:'education', description: 'IV. EDUCATIONAL BACKGROUND', icon: 'pi pi-book'},
    {tab:'eligibility', description: 'V. ELIGIBILITY', icon: 'pi pi-address-book'},
    {tab:'work', description: 'VI. WORK EXPERIENCE', icon: 'pi pi-building'},
    {tab:'voluntary', description: 'VII. VOLUNTARY WORK', icon: 'pi pi-thumbs-up'},
    {tab:'development', description: 'VIII. LEARNING AND DEVELOPMENT', icon: 'pi pi-chart-bar'},
    {tab:'other', description: 'IX. OTHER INFORMATION', icon: 'pi pi-ellipsis-h'},
    {tab:'questions', description: 'X. QUESTIONS', icon: 'pi pi-question-circle'},
    {tab:'references', description: 'XI. REFERENCES', icon: 'pi pi-user-plus'},
    // {tab:'issued_id', description: 'XII. Issued ID', icon: 'pi pi-id-card'},
])

// const savePdsProgress = () =>{
//     setLocalStorage('job_portal_pds_temporary', activeStore.pdsData)
//     toast.add({severity:'info', summary:'Progress saved.', detail:'PDS Details saved on current device.', life: 3000})
// }

// const removeSavedPdsProgress = () =>{
//     removeLocalStorage('job_portal_pds_temporary')
//     toast.add({severity:'info', summary:'Progress removed', detail:'PDS Details on current device successfully removed.', life: 3000})
// }

// const credentials = ref()
// const askPisCredentials = (event:any) =>{
//     credentials.value.toggle(event)
// }
// const importPdsRegistration = async() =>{
//     const import_response = await activeStore.importPdsPis()
//     if(import_response == true){
//         toast.add({severity:'success', summary:'Success', detail:'Details retrieved successfully. Double check if data is updated/correct.', life: 3000})
//     }else{
//         toast.add({severity:'error', summary:'Error', detail:'Invalid credentials. No account found.', life: 3000})
//     }
// }

const fetchLatestPds = async()=>{
    //Assumes that user is absolutely logged in
    // await activeStore.convertFromPortalUserToPayrollUser()

    // console.log(userAccount.value)
    console.log(activeStore.latestPreview)
} 

const navigatePDS = (step: 'previous' | 'next') => {
  const index = pdsTabs.value.findIndex(t => t.tab === currentTab.value)
  if (index === -1) return // safety check

  if (step === 'previous' && index > 0) {
    currentTab.value = pdsTabs.value[index - 1].tab
  } 
  else if (step === 'next' && index < pdsTabs.value.length - 1) {
    currentTab.value = pdsTabs.value[index + 1].tab
  }
}

// const addFields = (type: any, section:any, key:any = null)=>{
//     let details = null
//     switch(type){
//         case 'family':
//             let child_details = {
//                 last_name: {invalid: false, input: null},
//                 first_name: {invalid: false, input: null},
//                 middle_name: {invalid: false, input: null},
//                 suffix: {invalid: false, input: null},
//                 suffix_not_applicable: null,
//                 bday: {invalid: false, input: null}
//             }
      
//             details = child_details
//             activeStore.pdsData[type][section][key].push(details)
//         break;

//         case 'education':
//             let education_details = {
//                 name_of_school: {invalid: false, input: null},
//                 highest_units_earned: {invalid: false, input: null},
//                 scholarship: {invalid: false, input: null},
//                 education_degree_course: {invalid: false, input: null},
//                 year_graduated: {invalid: false, input: null},
//                 period_attendance_from: {invalid: false, input: null},
//                 period_attendance_to: {invalid: false, input: null},
//             }

//             details = education_details
//             activeStore.pdsData[type][section][key].push(details)
//         break;

//         case 'eligibility':
//             let eligibility_details = {
//                 eligibility: {invalid: false, input:null},
//                 rating: {invalid: false, input:null},
//                 date_of_examination: {invalid: false, input:null},
//                 place_of_examination:{invalid: false, input:null},
//                 license_number: {invalid: false, input:null},
//                 date_of_validity: {invalid: false, input:null},
//                 date_of_validity_not_applicable:null
//             }
//             details = eligibility_details
//             activeStore.pdsData[type][section].push(details)

//         break;

//         case 'work':
//             let work_exp_details = {
//                 department_agency: {invalid: false, input:null},
//                 position_title: {invalid: false, input:null},
//                 government_service: {invalid: false, input:null},
//                 monthly_salary: {invalid: false, input:null},
//                 salary_grade: {invalid: false, input:null},
//                 status_of_appointment: {invalid: false, input:null},
//                 work_date_from: {invalid: false, input:null},
//                 work_date_to: {invalid: false, input:null},
//                 work_date_to_present: null
//             }

//             details = work_exp_details
//             activeStore.pdsData[type][section][key].push(details)
//         break;

//         case 'voluntary':
//             let voluntary_work_details = {
//                 name_organization: {invalid: false, input:null},
//                 voluntary_date_from: {invalid: false, input:null},
//                 voluntary_date_to: {invalid: false, input:null},
//                 voluntary_date_to_present: null,
//                 number_of_hours: {invalid: false, input:null},
//                 nature_of_work: {invalid: false, input:null}
//             }

//             details = voluntary_work_details
//             activeStore.pdsData[type][section][key].push(details)
//         break;

//         case 'development':
//             let learning_development_details = {
//                 program_title: {invalid: false, input:null},
//                 program_date_from: {invalid: false, input:null},
//                 program_date_to: {invalid: false, input:null},
//                 number_of_hours: {invalid: false, input:null},
//                 type_of_ld: {invalid: false, input:null},
//                 conducted_by: {invalid: false, input:null}
//             }

//             details = learning_development_details
//             activeStore.pdsData[type][section][key].push(details)
//         break;

//         case 'other':
//             let skills_hobbies_details = {
//                 skill_hobby: {invalid: false, input:null}
//             }

//             let distinctions_recognitions_details = {
//                 non_academic: {invalid: false, input:null}
//             }

//             let association_organizations_details = {
//                 membership: {invalid: false, input:null}
//             }

//             switch(section){
//                 case 'skills_hobbies':
//                     details = skills_hobbies_details
//                 break;

//                 case 'distinctions_recognitions':
//                     details = distinctions_recognitions_details
//                 break;

//                 case 'association_organizations':
//                     details = association_organizations_details
//                 break; 
//             }

//             activeStore.pdsData[type][section][key].push(details)
//         break;

//         case 'references':
//             let character_references_details = {
//                 name: {invalid: false, input:null},
//                 address: {invalid: false, input:null},
//                 number: {invalid: false, input:null},
//                 type: {invalid: false, input: null},
//                 others_remarks: {invalid: false, input:null},
//             }

//             details = character_references_details
//             activeStore.pdsData[type][section].push(details)
//         break;
//     }
// }

//remove Object child on array on grouped added fields
const removeObjectChildFromArray = (array: any, index: any) =>{
    array.splice(index, 1)
}

const returnNotApplicable = (check: any) =>{
    if(check === true) return 'N/A'
    return null
}

const returnPresent = (check: any)=>{
    if(check === true) return '0000-00-00'
    return null
}

//Address options section watchers
function filterMunicipalities(provinceKey: 'residential' | 'permanent') {
  const selectedProvince = activeStore.pdsData.address[`${provinceKey}_province`].input;

  //listOptions.value.filteredResidentialMunicipalities / listOptions.value.filteredPermanentMunicipalities
  if(selectedProvince != null){
      listOptions.value[`filtered${capitalize(provinceKey)}Municipalities`] = 
        listOptions.value.citiesMunicipalities.filter((municipality: any) => {
          return municipality.ProvinceID === selectedProvince.value;
        });

  }
}

function filterBarangays(cityKey: 'residential' | 'permanent') {
  const selectedCity = activeStore.pdsData.address[`${cityKey}_city_municipality`].input;
  if (selectedCity != null) {

    //listOptions.value.filteredResidentialBarangay / listOptions.value.filteredPermanentBarangay
    listOptions.value[`filtered${capitalize(cityKey)}Barangay`] =
      listOptions.value.barangay.filter((brg: any) => {
        return brg.MunicipalityId === selectedCity.value &&
            brg.ProvinceId === selectedCity.ProvinceID;
      });
  }
}

function filterZipcodes(barangayKey: 'residential' | 'permanent') {
  const selectedBarangay = activeStore.pdsData.address[`${barangayKey}_barangay`].input;
  if (selectedBarangay != null) {

    //listOptions.value.filteredResidentialZipcodes / listOptions.value.filteredPermanentZipcodes
    listOptions.value[`filtered${capitalize(barangayKey)}Zipcodes`] =
      listOptions.value.zipcodes.filter((zip: any) => {
        return zip.MunicipalityId === selectedBarangay.MunicipalityId &&
            zip.ProvinceId === selectedBarangay.ProvinceId;
    });

  }
}


// Residential watchers
    watch(() => activeStore.pdsData.address.residential_province.input, () => {
        filterMunicipalities('residential');
    });

    watch(() => activeStore.pdsData.address.residential_city_municipality.input, () => {
        filterBarangays('residential');
    });

    watch(() => activeStore.pdsData.address.residential_barangay.input, () => {
        filterZipcodes('residential');
    });

// Permanent watchers
    watch(() => activeStore.pdsData.address.permanent_province.input, () => {
        filterMunicipalities('permanent');
    }, {deep: true});

    watch(() => activeStore.pdsData.address.permanent_city_municipality.input, () => {
        filterBarangays('permanent');
    });

    watch(() => activeStore.pdsData.address.permanent_barangay.input, () => {
        filterZipcodes('permanent');
    });


//Not applicable grouped; not sure if we should have combined to a single reusable function, but for now just to retain readability
const applyNotApplicableArray = (checked: any, pdskey:any, type: any = null) =>{
    switch(pdskey){
        case 'family_child':
            if(checked == true){
                activeStore.pdsData.family.child_info.details = [
                    {
                        last_name:{invalid: false, input: 'N/A'},
                        first_name:{invalid: false, input: 'N/A'},
                        middle_name:{invalid: false, input: 'N/A'},
                        suffix:{invalid: false, input: 'N/A'},
                        suffix_not_applicable: true,
                        bday:{invalid: false, input: '0000-00-00'},
                    }
                ]
                console.log(activeStore.pdsData.family.child_info.details)
            }else{
                activeStore.pdsData.family.child_info.details = []
            }
        break;
        case 'education':
            if(checked == true){
                activeStore.pdsData.education[type].details = [
                    {
                        name_of_school: {invalid: false, input: 'N/A'},
                        highest_units_earned:{ invalid: false, input: 'N/A'},
                        scholarship:{ invalid: false, input: 'N/A'},
                        education_degree_course:{ invalid: false, input: 'N/A'},
                        year_graduated:{ invalid: false, input: 'N/A'},
                        period_attendance_from:{ invalid: false, input: 'N/A'},
                        period_attendance_to:{ invalid: false, input: 'N/A'},
                    }
                ]
            }else{
                activeStore.pdsData.education[type].details = []
            }
        break;
        case 'eligibility':
            if(checked == true){
                activeStore.pdsData.eligibility.details = [
                    {
                        eligibility: {invalid: false, input: 'N/A'},
                        rating: {invalid: false, input: 'N/A'},
                        date_of_examination: {invalid: false, input: 'N/A'},
                        place_of_examination: {invalid: false, input: 'N/A'},
                        license_number: {invalid: false, input: 'N/A'},
                        date_of_validity: {invalid: false, input: 'N/A'},
                        date_of_validity_not_applicable: true,
                    }
                ]
            }else{
                activeStore.pdsData.eligibility.details = []
            }
        break;
        case 'work_experience':
            if(checked == true){
                activeStore.pdsData.work.work_experience.details = [
                    {
                        department_agency: {invalid: false, input: 'N/A'},
                        position_title: {invalid: false, input: 'N/A'},
                        government_service: {invalid: false, input: {description:'No', value: 'N'}},
                        monthly_salary: {invalid: false, input: 'N/A'},
                        salary_grade: {invalid: false, input: 'N/A'},
                        status_of_appointment: {invalid: false, input: 'N/A'},
                        work_date_from: {invalid: false, input: 'N/A'},
                        work_date_to: {invalid: false, input: 'N/A'},

                    }
                ]
            }else{
                activeStore.pdsData.work.work_experience.details = []
            }
        break;
        case 'voluntary_work':
            if(checked == true){
                activeStore.pdsData.voluntary.voluntary_work.details = [
                    {
                        name_organization: {invalid: false, input: 'N/A'},
                        voluntary_date_from: {invalid: false, input: 'N/A'},
                        voluntary_date_to: {invalid: false, input: 'N/A'},
                        voluntary_date_to_present: {invalid: false, input: 'N/A'},
                        number_of_hours: {invalid: false, input: 'N/A'},
                        nature_of_work: {invalid: false, input: 'N/A'},
                    }
                ]
            }else{
                activeStore.pdsData.voluntary.voluntary_work.details = []
            }
        break;
        case 'learning_development':
            if(checked == true){
                activeStore.pdsData.development.learning_development.details = [
                    {
                        program_title:{invalid: false, input: 'N/A'},
                        program_date_from:{invalid: false, input: 'N/A'},
                        program_date_to:{invalid: false, input: 'N/A'},
                        number_of_hours:{invalid: false, input: 'N/A'},
                        type_of_ld:{invalid: false, input: {description:'N/A', value: 'N/A'}},
                        conducted_by:{invalid: false, input: 'N/A'},

                    }
                ]
            }else{
                activeStore.pdsData.development.learning_development.details = []
            }
        break;
        case 'skills_hobbies':
            if(checked == true){
                activeStore.pdsData.other.skills_hobbies.details = [
                    {
                        skill_hobby:{invalid:false, input: 'N/A'}
                    }
                ]
            }else{
                activeStore.pdsData.other.skills_hobbies.details = []
            }
        break;
        case 'distinctions_recognitions':
            if(checked == true){
                activeStore.pdsData.other.distinctions_recognitions.details = [
                    {
                        non_academic:{invalid:false, input: 'N/A'}
                    }
                ]
            }else{
                activeStore.pdsData.other.distinctions_recognitions.details = []
            }
        break;
        case 'association_organizations':
            if(checked == true){
                activeStore.pdsData.other.association_organizations.details = [
                    {
                        membership:{invalid:false, input: 'N/A'}
                    }
                ]
            }else{
                activeStore.pdsData.other.association_organizations.details = []
            }
        break;
    }
}

const duplicatedAddress = ref()
watch(()=> duplicatedAddress.value, (newCheck, oldCheck)=>{
    if(newCheck == true){
        activeStore.pdsData.address.permanent_house_blk_lot_number = activeStore.pdsData.address.residential_house_blk_lot_number,
        activeStore.pdsData.address.permanent_street = activeStore.pdsData.address.residential_street,
        activeStore.pdsData.address.permanent_subdivision_village = activeStore.pdsData.address.residential_subdivision_village,
        activeStore.pdsData.address.permanent_province = activeStore.pdsData.address.residential_province,
        activeStore.pdsData.address.permanent_city_municipality = activeStore.pdsData.address.residential_city_municipality,
        activeStore.pdsData.address.permanent_barangay = activeStore.pdsData.address.residential_barangay,
        activeStore.pdsData.address.permanent_zipcode = activeStore.pdsData.address.residential_zipcode 
    }else if(newCheck == false){
        activeStore.pdsData.address.permanent_house_blk_lot_number = {invalid: false, input: null}
        activeStore.pdsData.address.permanent_street = {invalid: false, input:null}
        activeStore.pdsData.address.permanent_subdivision_village = {invalid: false, input:null}
        activeStore.pdsData.address.permanent_province = {invalid: false, input:null}
        activeStore.pdsData.address.permanent_city_municipality = {invalid: false, input:null}
        activeStore.pdsData.address.permanent_barangay = {invalid: false, input:null}
        activeStore.pdsData.address.permanent_zipcode = {invalid: false, input:null}
    }
})

//Watchers for not applicable ticking checkboxes
    watch(()=> activeStore.pdsData.information.extension.input, (newValue, oldValue)=>{
        if(newValue == 'N/A'){
            activeStore.pdsData.information.extension_not_applicable = true
        }else{
            activeStore.pdsData.information.extension_not_applicable = false
        }
    })

    watch(()=> activeStore.pdsData.information.sss_number.input, (newValue, oldValue)=>{
        if(newValue == 'N/A'){
            activeStore.pdsData.information.sss_number_not_applicable = true
        }else{
            activeStore.pdsData.information.sss_number_not_applicable = false
        }
    })

    watch(()=> activeStore.pdsData.information.telephone_number.input, (newValue, oldValue)=>{
        if(newValue == 'N/A'){
            activeStore.pdsData.information.telephone_number_not_applicable = true
        }else{
            activeStore.pdsData.information.telephone_number_not_applicable = false
        }
    })

    watch(()=> activeStore.pdsData.family.spouse_surname.input, (newValue, oldValue)=>{
        if(newValue == 'N/A'){
            activeStore.pdsData.family.spouse_not_applicable = true
            activeStore.pdsData.family.spouse_firstname.input = 'N/A'
            activeStore.pdsData.family.spouse_middlename.input = 'N/A'
            activeStore.pdsData.family.spouse_extension.input = 'N/A'
            activeStore.pdsData.family.spouse_extension_not_applicable = true

            activeStore.pdsData.family.spouse_occupation.input = 'N/A'
            activeStore.pdsData.family.spouse_occupation_not_applicable = true
            activeStore.pdsData.family.spouse_employer.input = 'N/A'
            activeStore.pdsData.family.spouse_employer_not_applicable = true
            activeStore.pdsData.family.spouse_business_address.input = 'N/A'
            activeStore.pdsData.family.spouse_business_address_not_applicable = true
            activeStore.pdsData.family.spouse_business_number.input = 'N/A'
            activeStore.pdsData.family.spouse_business_number_not_applicable = true
        }else{
            activeStore.pdsData.family.spouse_not_applicable = false
            activeStore.pdsData.family.spouse_extension_not_applicable = false

        }
    })

    watch(()=> activeStore.pdsData.family.spouse_firstname.input, (newValue, oldValue)=>{
        if(newValue == 'N/A'){
            activeStore.pdsData.family.spouse_not_applicable = true
            activeStore.pdsData.family.spouse_surname.input = 'N/A'
            activeStore.pdsData.family.spouse_middlename.input = 'N/A'
            activeStore.pdsData.family.spouse_extension.input = 'N/A'
            activeStore.pdsData.family.spouse_extension_not_applicable = true

            activeStore.pdsData.family.spouse_occupation.input = 'N/A'
            activeStore.pdsData.family.spouse_occupation_not_applicable = true
            activeStore.pdsData.family.spouse_employer.input = 'N/A'
            activeStore.pdsData.family.spouse_employer_not_applicable = true
            activeStore.pdsData.family.spouse_business_address.input = 'N/A'
            activeStore.pdsData.family.spouse_business_address_not_applicable = true
            activeStore.pdsData.family.spouse_business_number.input = 'N/A'
            activeStore.pdsData.family.spouse_business_number_not_applicable = true
        
        }else{
            activeStore.pdsData.family.spouse_not_applicable = false
        }
    })

    watch(()=> activeStore.pdsData.family.spouse_middlename.input, (newValue, oldValue)=>{
        if(newValue == 'N/A'){
            activeStore.pdsData.family.spouse_not_applicable = true
            activeStore.pdsData.family.spouse_surname.input = 'N/A'
            activeStore.pdsData.family.spouse_firstname.input = 'N/A'
            activeStore.pdsData.family.spouse_extension.input = 'N/A'
            activeStore.pdsData.family.spouse_extension_not_applicable = true

            activeStore.pdsData.family.spouse_occupation.input = 'N/A'
            activeStore.pdsData.family.spouse_occupation_not_applicable = true
            activeStore.pdsData.family.spouse_employer.input = 'N/A'
            activeStore.pdsData.family.spouse_employer_not_applicable = true
            activeStore.pdsData.family.spouse_business_address.input = 'N/A'
            activeStore.pdsData.family.spouse_business_address_not_applicable = true
            activeStore.pdsData.family.spouse_business_number.input = 'N/A'
            activeStore.pdsData.family.spouse_business_number_not_applicable = true
        }else{
            activeStore.pdsData.family.spouse_not_applicable = false
        }
    })

    watch(()=> activeStore.pdsData.family.father_extension.input, (newValue, oldValue)=>{
        if(newValue == 'N/A'){
            activeStore.pdsData.family.father_extension_not_applicable = true
        }else{
            activeStore.pdsData.family.father_extension_not_applicable = false
        }
    })

//Watchers to array not applicable
watch(()=> activeStore.pdsData.eligibility.details, (newValue, oldValue)=>{
    for(const work_exp of newValue){
        console.log(work_exp)
    }

})

//Watchers to tick present
watch(()=> activeStore.pdsData.work.work_experience.details, (newValue, oldValue)=>{
    for(const work_exp of newValue){
        console.log(work_exp)
    }

})


//Watchers for upper casing, will implement per field for easier monitoring (I do not like doing ()=> activeStore.pdsData.information since it will technically loop through the entire object when only one field is being changed at a time)
    //information
        watch(()=> activeStore.pdsData.information.first_name.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.information.first_name.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.information.middle_name.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.information.middle_name.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.information.last_name.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.information.last_name.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.information.extension.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.information.extension.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.information.place_of_birth.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.information.place_of_birth.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.information.religion.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.information.religion.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.information.emergency_contact_person.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.information.emergency_contact_person.input = newValue.toUpperCase()
        })

    //address
        watch(()=> activeStore.pdsData.address.residential_house_blk_lot_number.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.address.residential_house_blk_lot_number.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.address.residential_street.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.address.residential_street.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.address.residential_subdivision_village.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.address.residential_subdivision_village.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.address.permanent_house_blk_lot_number.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.address.permanent_house_blk_lot_number.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.address.permanent_street.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.address.permanent_street.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.address.permanent_subdivision_village.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.address.permanent_subdivision_village.input = newValue.toUpperCase()
        })

    //family
        watch(()=> activeStore.pdsData.family.spouse_surname.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.spouse_surname.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.spouse_firstname.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.spouse_firstname.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.spouse_middlename.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.spouse_middlename.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.spouse_extension.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.spouse_extension.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.spouse_occupation.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.spouse_occupation.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.spouse_employer.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.spouse_employer.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.spouse_business_address.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.spouse_business_address.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.child_info.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const child of newValue){
                    if(child.last_name.input != null) child.last_name.input = child.last_name.input.toUpperCase()
                    if(child.first_name.input != null) child.first_name.input = child.first_name.input.toUpperCase()
                    if(child.middle_name.input != null) child.middle_name.input = child.middle_name.input.toUpperCase()
                    if(child.suffix.input != null) child.suffix.input = child.suffix.input.toUpperCase()
                }
            }
        }, {deep:true})

        watch(()=> activeStore.pdsData.family.father_surname.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.father_surname.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.father_firstname.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.father_firstname.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.father_middlename.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.father_middlename.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.father_extension.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.father_extension.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.mother_maidenname.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.mother_maidenname.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.mother_firstname.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.mother_firstname.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.family.mother_middlename.input, (newValue, oldValue)=>{
            if(newValue != null)  activeStore.pdsData.family.mother_middlename.input = newValue.toUpperCase()
        })

    //education
        watch(()=> activeStore.pdsData.education.elementary.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const elem of newValue){
                    if(elem.name_of_school.input != null) elem.name_of_school.input = elem.name_of_school.input.toUpperCase()
                    if(elem.highest_units_earned.input != null) elem.highest_units_earned.input = elem.highest_units_earned.input.toUpperCase()
                    if(elem.scholarship.input != null) elem.scholarship.input = elem.scholarship.input.toUpperCase()
                    if(elem.education_degree_course.input != null) elem.education_degree_course.input = elem.education_degree_course.input.toUpperCase()
                }
            }
        }, {deep:true})

        watch(()=> activeStore.pdsData.education.secondary.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const elem of newValue){
                    if(elem.name_of_school.input != null) elem.name_of_school.input = elem.name_of_school.input.toUpperCase()
                    if(elem.highest_units_earned.input != null) elem.highest_units_earned.input = elem.highest_units_earned.input.toUpperCase()
                    if(elem.scholarship.input != null) elem.scholarship.input = elem.scholarship.input.toUpperCase()
                    if(elem.education_degree_course.input != null) elem.education_degree_course.input = elem.education_degree_course.input.toUpperCase()
                }
            }
        }, {deep:true})

        watch(()=> activeStore.pdsData.education.vocational.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const elem of newValue){
                    if(elem.name_of_school.input != null) elem.name_of_school.input = elem.name_of_school.input.toUpperCase()
                    if(elem.highest_units_earned.input != null) elem.highest_units_earned.input = elem.highest_units_earned.input.toUpperCase()
                    if(elem.scholarship.input != null) elem.scholarship.input = elem.scholarship.input.toUpperCase()
                    if(elem.education_degree_course.input != null) elem.education_degree_course.input = elem.education_degree_course.input.toUpperCase()
                }
            }
        }, {deep:true})

        watch(()=> activeStore.pdsData.education.college.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const elem of newValue){
                    if(elem.name_of_school.input != null) elem.name_of_school.input = elem.name_of_school.input.toUpperCase()
                    if(elem.highest_units_earned.input != null) elem.highest_units_earned.input = elem.highest_units_earned.input.toUpperCase()
                    if(elem.scholarship.input != null) elem.scholarship.input = elem.scholarship.input.toUpperCase()
                    if(elem.education_degree_course.input != null) elem.education_degree_course.input = elem.education_degree_course.input.toUpperCase()
                }
            }
        }, {deep:true})

        watch(()=> activeStore.pdsData.education.graduate_studies.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const elem of newValue){
                    if(elem.name_of_school.input != null) elem.name_of_school.input = elem.name_of_school.input.toUpperCase()
                    if(elem.highest_units_earned.input != null) elem.highest_units_earned.input = elem.highest_units_earned.input.toUpperCase()
                    if(elem.scholarship.input != null) elem.scholarship.input = elem.scholarship.input.toUpperCase()
                    if(elem.education_degree_course.input != null) elem.education_degree_course.input = elem.education_degree_course.input.toUpperCase()
                }
            }
        }, {deep:true})
    
    //eligibility
        watch(()=> activeStore.pdsData.eligibility.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const eli of newValue){
                    if(eli.eligibility.input != null) eli.eligibility.input = eli.eligibility.input.toUpperCase()
                    if(eli.place_of_examination.input != null) eli.place_of_examination.input = eli.place_of_examination.input.toUpperCase()
                }
            }
        }, {deep:true})
        
    //work
        watch(()=> activeStore.pdsData.work.work_experience.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const work_exp of newValue){
                    console.log(work_exp)
                    if(work_exp.department_agency.input != null) work_exp.department_agency.input = work_exp.department_agency.input.toUpperCase()
                    if(work_exp.position_title.input != null) work_exp.position_title.input = work_exp.position_title.input.toUpperCase()
                    if(work_exp.status_of_appointment.input != null) work_exp.status_of_appointment.input = work_exp.status_of_appointment.input.toUpperCase()
                }
            }
        }, {deep:true})

    //voluntary
        watch(()=> activeStore.pdsData.voluntary.voluntary_work.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const vol of newValue){
                    console.log(vol)
                    if(vol.name_organization.input != null) vol.name_organization.input = vol.name_organization.input.toUpperCase()
                    if(vol.nature_of_work.input != null) vol.nature_of_work.input = vol.nature_of_work.input.toUpperCase()
                }
            }
        }, {deep:true})
    
    //learning and development
        watch(()=> activeStore.pdsData.development.learning_development.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const lnd of newValue){
                    console.log(lnd)
                    if(lnd.program_title.input != null) lnd.program_title.input = lnd.program_title.input.toUpperCase()
                    if(lnd.conducted_by.input != null) lnd.conducted_by.input = lnd.conducted_by.input.toUpperCase()
                }
            }
        }, {deep:true})

    //other
        watch(()=> activeStore.pdsData.other.skills_hobbies.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const s_h of newValue){
                    if(s_h.skill_hobby.input != null) s_h.skill_hobby.input = s_h.skill_hobby.input.toUpperCase()
                }
            }
        }, {deep:true})

        watch(()=> activeStore.pdsData.other.distinctions_recognitions.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const d_r of newValue){
                    if(d_r.non_academic.input != null) d_r.non_academic.input = d_r.non_academic.input.toUpperCase()
                }
            }
        }, {deep:true})

        watch(()=> activeStore.pdsData.other.association_organizations.details, (newValue, oldValue)=>{
            if(newValue != null){
                for(const a_o of newValue){
                    console.log(a_o)
                    if(a_o.membership.input != null) a_o.membership.input = a_o.membership.input.toUpperCase()
                }
            }
        }, {deep:true})

    //questions
        watch(()=> activeStore.pdsData.questions.q34_fourth_degree_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q34_fourth_degree_details.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q35_administrative_offense_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q35_administrative_offense_details.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q35_criminally_charged_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q35_criminally_charged_details.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q35_criminally_charged_status.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q35_criminally_charged_status.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q36_conviction_court_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q36_conviction_court_details.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q37_service_separation_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q37_service_separation_details.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q38_resignation_due_to_election_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q38_resignation_due_to_election_details.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q38_resignation_promote_campaign_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q38_resignation_promote_campaign_details.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q39_immigrant_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q39_immigrant_details.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q40_indigenous_group_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q40_indigenous_group_details.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q40_pwd_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q40_pwd_details.input = newValue.toUpperCase()
        })

        watch(()=> activeStore.pdsData.questions.q40_solo_parent_details.input, (newValue, oldValue)=>{
            if(newValue != null) activeStore.pdsData.questions.q40_solo_parent_details.input = newValue.toUpperCase()
        })

    //references
        watch(()=> activeStore.pdsData.references.character_references, (newValue, oldValue)=>{
            if(newValue != null){ 
                for(const char_ref of newValue){
                    console.log(char_ref)
                    if(char_ref.name.input != null) char_ref.name.input = char_ref.name.input.toUpperCase()
                    if(char_ref.address.input != null) char_ref.address.input = char_ref.address.input.toUpperCase()
                }
            }
        }, {deep:true})

const visibleDialogs = ref({
    previewPDS: false
})

const visibleDrawers = ref({
    validationPdsErrors: false
})

// const savePDS = async() =>{
//     //This one is for overall changes, will update insert all related pds tables. This was because of a scenario where hr user was editing all tabs all at once.
//     const confirm_save_pds = await alert.value.dialog({message:'Confirm and save all done changes for this PDS?'})
//     if(confirm_save_pds){
//         const save_pds_response = await axios.post(PDS_API, {method:'save_pds', pds_data: activeStore.pdsData})
//         if(save_pds_response.data.data){
//             toast.add({severity: 'success', summary:'Success', detail:'Edits saved successfully. Current login session, however, will still contain old personal data. Relogging in is advised.', life: 3000})
//             setTimeout(()=>{
//                 removeLocalStorage('job_portal_pds_temporary')
//                 removeCookie('jobportal_user')
//                 window.location.reload()
//             }, 3000)
//         }else{
//             toast.add({severity: 'error', summary:'Error', detail:'Something went wrong with saving. Please contact our HR Team.', life: 3000})
//         }
//     }
// }

// const saveTab = async(tab: any) =>{
//     const confirm_save_tab = await alert.value.dialog({message:`Save changes done on ${tab} tab?`})
//     if(confirm_save_tab){
//         const save_tab_response = await axios.post(PDS_API, {method: 'save_tab', tab: tab, tab_info: activeStore.pdsData[tab]})
//         if(save_tab_response.data.data){
//             toast.add({severity: 'success', summary:'Success', detail:'Edits saved successfully. Current login session, however, will still contain old personal data. Relogging in is advised.', life: 3000})
//             setTimeout(()=>{
//                 removeLocalStorage('job_portal_pds_temporary')
//                 removeCookie('jobportal_user')
//                 window.location.reload()
//             }, 3000)
//         }else{
//             toast.add({severity: 'error', summary:'Error', detail:'Something went wrong with saving. Please contact our HR Team.', life: 3000})
//         }
//     }
// }

// const sendPdsForApproval = async() =>{
//     const confirm_for_approval = await alert.value.dialog({message:'Confirm and send current pds here for update approval?'})
//     if(confirm_for_approval){
//         const stringifiedPds = JSON.stringify(activeStore.pdsData)
//         const for_approval_response = await axios.post(PDS_API, {method:'send_pds_for_approval', pds_data: stringifiedPds})
//         if(for_approval_response.data.data){
//             toast.add({severity:'success', summary:'Success', detail:'Successfully sent changes for approval. Please wait as our HR Team verifies your data.', life: 3000})
//         }else{
//             toast.add({severity:'error', summary:'Error', detail:'Something went wrong with sending current pds for approval. Please contact our HR Team.', life: 3000})
//         }
//     }
// }

onMounted(async()=>{
    await getCountries()
    await getProvinces()
    await getCityMunicipalities()
    await getBarangay()
    await getZipCodes()
    await getCharacterReferenceTypes()

    if(props.applicant.id != null){
        // await activeStore.retrievePdsUser(174, 'appid', 'jobportal')
        await activeStore.retrievePdsUser(props.applicant.id, props.applicant.id_type, 'jobportal')
    }
})

</script>