<template>
    <div class="flex items-center justify-between w-full">
        <div class="flex flex-wrap gap-2">
            <Fieldset :pt="{legend:{class:'m-0 w-fit'}}">
                <template #legend>
                    <span class="text-sm">Search Filters</span>
                </template>
                <div class="flex gap-2">
                    <template v-for="filter in ipcrAccomplishmentFilters">
                        <InputText v-model="filter.text" class="text-sm" :placeholder="filter.label"></InputText>
                    </template>
                </div>
            </Fieldset>
        </div>

        <div class="flex">
            <img :src="PM_LOGO.href" height="150" width="150"/>
        </div>
    </div>
    <Divider/>

    <TableList
    :values="employeeIpcrs"
    :cols="ipcr_accomplishments_reports_cols"
    @returnAction="(r) => resolveAction(ipcrAccomplishmentFunctions, r)"
    :selectable="false"
    selectionMode="multiple"
    @retrieveSelected="(n) => selectedEmployees = n"
    :paginator="true"
    :rows="10"
    ></TableList>


    <Dialog v-model:visible="visibleDialogs.previewIpcrAccomplishmentReport" modal :draggable="false" :style="{width:'95%'}">
        <template #header>
            <p>View IPCR Accomplishment Report: <span class="text-emerald-300">{{ employeeIpcr.basic_details.full_name }}</span> | Fiscal Year: {{ employeeIpcr.ipcr_template.fiscal_year }}</p>
        </template>
        <!--Very similar to ipcraccomplishmentsreports.php-->

        <!--Basic Details-->
        <table class="w-full mb-5">
            <tbody>
                <tr>
                    <th class="table-header text-center text-sm">Name</th>
                    <th class="table-header text-center"><InputText id="in_label_fullname" v-model="employeeIpcr.basic_details.full_name" class="w-full text-sm" readonly disabled size="small"></InputText></th>

                    <th class="table-header text-center text-sm">Department</th>
                    <th class="table-header text-center"> <InputText id="in_label_department" v-model="employeeIpcr.basic_details.department" class="w-full text-sm" readonly disabled size="small"></InputText></th>
                    
                    <th class="table-header text-center text-sm">Position</th>
                    <th class="table-header text-center"><InputText id="in_label_position" v-model="employeeIpcr.basic_details.position" class="w-full text-sm" readonly disabled size="small"></InputText></th>
                </tr>
                <tr>
                    <th class="table-header text-center text-sm">Payroll ID</th>
                    <th class="table-header text-center"> <InputText id="in_label_payroll_id" v-model="employeeIpcr.basic_details.payroll_id" class="w-full text-sm" readonly disabled size="small"></InputText></th>
                
                    <th class="table-header text-center text-sm">Division</th>
                    <th class="table-header text-center"><InputText id="in_label_division" v-model="employeeIpcr.basic_details.division" class="w-full text-sm" readonly disabled size="small"></InputText></th>
                
                    <th class="table-header text-center text-sm">Fiscal Year</th>
                    <th class="table-header text-center"> <InputText id="in_label_fiscal_year" v-model="employeeIpcr.ipcr_template.fiscal_year" class="w-full text-sm" readonly disabled size="small"></InputText></th>
                </tr>
                <tr>
                    <th class="table-header text-center text-sm">Purpose of Creation</th>
                    <th colspan="2" class="table-header">
                        <div class="flex items-center gap-1 w-full">
                            <Select
                                id="in_label_purpose" 
                                v-model="employeeIpcr.ipcr_template.accomplishment_purpose" 
                                :options="selectOptions.accomplishments_purposes" 
                                option-label="purpose_desc" 
                                class="w-full text-sm" 
                                placeholder="Select Accomplishment Purpose"
                                disabled
                                :pt="{option:{class:'text-sm'}}"
                            ></Select>
                        </div>
                    </th>

                    <th class="table-header text-center text-sm">Immediate Supervisor:</th>
                    <th colspan="2" class="table-header">
                        <Select
                            id="in_label_immediate_supervisor" 
                            v-model="employeeIpcr.ipcr_template.immediate_supervisor" 
                            :options="selectOptions.employees" 
                            option-label="full_name" 
                            :virtual-scroller-options="{ itemSize: 38 }" 
                            class="w-full text-sm" 
                            placeholder="Set your Immediate Supervisor"
                            filter
                            v-tooltip="{
                                value: `The accountable person who directly supervises the employee. This can be the sub-unit head, senior officer or, in cases where there is flat organizational chart in the unit, can be the section head himself.`,
                                pt:{
                                    text:{class:'bg-slate-950 text-sm'}
                                }
                            }"
                            :pt="{option:{class:'text-sm'}}"
                            disabled
                        ></Select>
                    </th>
                </tr>
                <tr>
                    <th class="table-header text-center text-sm">Duration</th>
                    <th colspan="2" class="table-header text-center">
                        <DatePicker
                            id="in_label_duration" 
                            v-model="employeeIpcr.ipcr_template.duration" 
                            selection-mode="range" 
                            class="w-full" 
                            disabled
                            :pt="{pcInputText:{root:{class:'text-sm'}}}"

                        ></DatePicker>
                    </th>

                    <th class="table-header text-center text-sm">Next Higher Supervisor:</th>
                    <th colspan="2" class="table-header"> 
                        <Select
                            id="in_label_next_higher_supervisor" 
                            v-model="employeeIpcr.ipcr_template.next_higher_supervisor" 
                            :options="selectOptions.employees" 
                            option-label="full_name" 
                            :virtual-scroller-options="{ itemSize: 38 }" 
                            placeholder="Set your Next Higher Supervisor"
                            class="w-full text-sm" 
                            filter
                            v-tooltip="{
                                value: `The accountable person that supervises the employee and the immediate supervisor. This can be the Department Head or the Division Chief. In cases where there are many layers in the organizational chart, the Division Chief will determine who is the Next Higher Supervisor.`,
                                pt:{
                                    text:{class:'bg-slate-950 text-sm'}
                                }
                            }"
                            :pt="{option:{class:'text-sm'}}"
                            disabled
                        ></Select>
                    </th>
                </tr>
            </tbody>
        </table>

        <div class="w-full flex items-center justify-center gap-2">
            <img :src="JBLMGH_LOGO.href" height="100" width="100"/>
            <div class="flex flex-col items-center">
                <p class="font-bold">Republic of the Philippines</p>
                <p>Department of Health</p>
                <p>Central Luzon Center for Health Development</p>
                <p class="font-bold">JOSE B. LINGAD MEMORIAL GENERAL HOSPITAL</p>
                <p>City of San Fernando, Pampanga</p>
            </div>
            <img :src="DOH_LOGO.href" height="100" width="100"/>
        </div>

        <p class="my-5 text-sm">
            I, 
            {{employeeIpcr.basic_details.full_name}}, {{employeeIpcr.basic_details.position}} of the 
            {{employeeIpcr.basic_details.department}}, 
            commit to deliver and agree to be rated on the attainment of the following targets
            in accordance with the indicated measures for the period of
            {{formatDate(employeeIpcr.ipcr_template.duration?.[0], "MM d, yy")}}
            to 
            {{formatDate(employeeIpcr.ipcr_template.duration?.[1], "MM d, yy")}}
        </p>

        <!--Distribution of Weight Percentage and Ratee-->
        <div class="flex items-center justify-between">
            <table class="w-6/12 text-sm">
                <tbody>
                    <tr>
                        <th colspan="3" class="table-header !text-center font-bold">Equivalent Weight of Output</th>
                    </tr>
                    <tr>
                        <td class="table-cell !text-center">Functions</td>
                        <template v-for="dist, funct_desc in employeeIpcr.ipcr_template.distribution">
                            <td class="table-cell !text-center">{{funct_desc}}</td>
                        </template>
                    </tr>
                    <tr>
                        <td class="table-cell !text-center">Weight</td>
                        <template v-for="dist, funct_desc in employeeIpcr.ipcr_template.distribution">
                            <td class="table-cell !text-center">
                                <span>{{dist.percentage_weight}} %</span>
                            </td>
                        </template>
                    </tr>
                </tbody>
            </table>
            <div class="flex flex-col items-center text-sm">
                <p class="underline">{{employeeIpcr.basic_details.full_name}}</p>
                <p>Ratee Name</p>
            </div>
        </div>

        <!--Supervisor alloted area-->
        <table class="my-5 w-full text-sm">
            <tbody>
                <tr>
                    <th class="table-header !text-center" style="background:#ffffcc">Approved by</th>
                    <th class="table-header !text-center" style="background:#ffffcc">Date</th>
                </tr>
                <tr>
                    <td class="table-cell !text-center">
                        <div class="flex flex-col">
                            <p class="underline">{{employeeIpcr.ipcr_template.next_higher_supervisor.full_name}}</p>
                            <p>Name of Next Higher Supervisor</p>
                        </div>
                    </td>
                    <td class="table-cell !text-center">
                        {{formatDate(employeeIpcr.ipcr_template.approved_at, "MM d, yy")}}
                    </td>
                </tr>

            </tbody>
        </table>

        <!--Output Functions; try to copy same structure as in ipcraccomplishmentsreports.php-->
        <template v-for="o_function, function_desc in employeeIpcr.ipcr_template.output_functions">
            <Panel toggleable class="mb-2">
                <template #header>
                    <div class="flex items-center justify-between w-full">
                        <div class="flex items-center gap-2">
                            <p class="text-sm">{{function_desc}}</p>
                            <i class="pi pi-info-circle" v-tooltip="{
                                value: o_function.tooltip,
                                pt:{
                                    root:{class:`max-w-min`},
                                    text:{class:'bg-slate-950 text-sm'}
                                }
                            }"></i>
                        </div>
                    </div>
                </template>

                <template v-for="output, o_index in o_function.outputs">
                    <div class="m-0">
                        <div class="flex items-center gap-2 mb-5">
                            <div class="grow flex items-center overflow-x-auto"  style="max-width:1800px;position:relative">
                                <table class="grow w-full" style="height:450px;">
                                    <tbody>
                                        <tr>
                                            <th rowspan="3" class="table-header text-center font-bold whitespace-nowrap targets-highlight text-sm">
                                                <div class="flex items-center gap-2">
                                                    <p>Major Final Output</p>
                                                    <i class="pi pi-info-circle" v-tooltip="{
                                                        value: 'These are deliverables, services or final products that an employee must achieve within rating period through implementation of programs, projects and activities.',
                                                        pt:{
                                                            text:{class:'bg-slate-950 text-sm'}
                                                        }
                                                    }"></i>
                                                </div>
                                            </th>


                                            <th rowspan="3" class="table-header text-center font-bold whitespace-nowrap targets-highlight text-sm">
                                                <div class="flex items-center gap-2">
                                                    <p>Success Indicators</p>
                                                    <i class="pi pi-info-circle" v-tooltip="{
                                                        value: `This is the performance measure where the dimensions to be measured are itemized accordingly. 
                                                        It serves as a standard to be performed by the employee. This standard is reflected \'satisfactory\' in the Description of Ratings.`.replace(/\s+/g, ' '),
                                                        pt:{
                                                            text:{class:'bg-slate-950 text-sm'}
                                                        }
                                                    }"></i>
                                                </div>
                                            </th>

                                            <th style="position:sticky;left:0;" :colspan="Object.keys(output.description_ratings.content).length != 0 ? Object.keys(output.description_ratings.content).length : 3" class="table-header targets-highlight text-sm"> <!--Adaptive colspan number-->
                                                <div class="flex items-center justify-center gap-2">
                                                    <span class="font-bold">Description of Rating</span>
                                                </div>
                                            </th>

                                            <th rowspan="3" class="table-header text-center font-bold whitespace-nowrap targets-highlight text-sm">
                                                <div class="flex items-center gap-2">
                                                    <p>Remarks</p>
                                                    <i class="pi pi-info-circle" v-tooltip="{
                                                        value: `This is the portion of IPCR where employees can set conditions and limitations of unique circumstances or restrictions that can be a factor in the accomplishment of the target. 
                                                        You can also clarify or define operationally the terms you have used in the scaling such as minor/major delays, revisions, errors and the like. 
                                                        It is of high importance that supervisor and employee are on the same page with such use of terms. 
                                                        This is not recommended to be left blank.`.replace(/\s+/g, ' '),
                                                        pt:{
                                                            root:{class:`max-w-min`},
                                                            text:{class:'bg-slate-950 text-sm'}
                                                        }
                                                    }"></i>
                                                </div>
                                            </th>

                                            <th rowspan="3" class="table-header text-center font-bold whitespace-nowrap targets-highlight text-sm">
                                                <div class="flex items-center gap-2">
                                                    <p>Mode of Verification</p>
                                                    <i class="pi pi-info-circle" v-tooltip="{
                                                        value: `These are sets of evidence or references that will support the claims of the employee that their targets were accomplished. 
                                                        This can be a document, report, activities, photos, certification, attendance, hospital order and the like. 
                                                        MOV should be verifiable, reliable, based on actual output, hard to fabricate and can withstand any scrutiny`.replace(/\s+/g, ' '),
                                                        pt:{
                                                            root:{class:`max-w-min`},
                                                            text:{class:'bg-slate-950 text-sm'}
                                                        }
                                                    }"></i>
                                                </div>
                                            </th>

                                            <th rowspan="3" class="table-header text-center font-bold whitespace-nowrap text-sm">
                                                <div class="flex items-center justify-center gap-2">
                                                    <p>Actual Accomplishment</p>
                                                    <i class="pi pi-info-circle" v-tooltip="{
                                                        value: `Employee will encode the Actual Accomplishment of the target including the figures accomplished.`.replace(/\s+/g, ' '),
                                                        pt:{
                                                            text:{class:'bg-slate-950 text-sm'}
                                                        }
                                                    }"></i>
                                                </div>
                                            </th>

                                            <th :colspan="Object.keys(output.description_ratings.content).length != 0 ? Object.keys(output.description_ratings.content).length + 1 : 3" class="table-header text-sm"> <!--Adaptive colspan number: this time + 1 for constant Average column-->

                                                <div class="flex items-center justify-center gap-2">
                                                    <p>Rating</p>
                                                    <i class="pi pi-info-circle" v-tooltip="{
                                                        value: `Formula based columns based on your chosen rating score.`.replace(/\s+/g, ' '),
                                                        pt:{
                                                            text:{class:'bg-slate-950 text-sm'}
                                                        }
                                                    }"></i>
                                                </div>
                                            </th>

                                            <th rowspan="3" class="table-header text-center font-bold whitespace-nowrap text-sm">
                                                <div class="flex items-center justify-center gap-2">
                                                    <p>Remarks</p>
                                                    <i class="pi pi-info-circle" v-tooltip="{
                                                        value: `This is the portion of IPCR where employees can set conditions and limitations of unique circumstances or restrications
                                                        that can be a factor in the accomplishment of the target. You can also clarify or define operationally the terms you have used in the scaling such as minor/major delays, revisions, errors and the like.
                                                        It is of high importance that supervisor and employee are on the same page with such use of terms. This is not recommended to be left blank.
                                                        `.replace(/\s+/g, ' '),
                                                        pt:{
                                                            text:{class:'bg-slate-950 text-sm'}
                                                        }
                                                    }"></i>
                                                </div>
                                            </th>

                                            <th rowspan="3" class="table-header text-center font-bold whitespace-nowrap text-sm">
                                                <div class="flex items-center justify-center gap-2">
                                                    <p>Mode of Verification</p>
                                                    <i class="pi pi-info-circle" v-tooltip="{
                                                        value: `These are sets of evidences or references that will support the claims of the employee that their targets were accomplished. This can be a document, report, activities,
                                                        photos, certification, attendance, hospital order and the like. MOV should be verifiable, reliable, based on actual output, hard to fabricate and can withstand any scrutiny.
                                                        `.replace(/\s+/g, ' '),
                                                        pt:{
                                                            text:{class:'bg-slate-950 text-sm'}
                                                        }
                                                    }"></i>
                                                </div>
                                            </th>

                                        </tr>

                                        <!--Adaptive Description of Rating-->
                                        <template v-if="Object.keys(output.description_ratings.content).length != 0">
                                            <tr>
                                                <template v-for="r, rating in output.description_ratings.content">
                                                    <td rowspan="2" class="table-cell text-center targets-highlight text-sm"  style="position:sticky;" :style="{left: r.freeze_offset + 'px'}">
                                                        <div class="flex items-center gap-2">
                                                            <div class="grow flex items-center justify-center gap-2">
                                                                <div class="flex items-center  gap-1 font-bold">
                                                                    <span>{{rating}}:</span> 
                                                                    <i class="pi pi-info-circle" v-tooltip="{
                                                                        value: r.tooltip,
                                                                        pt:{
                                                                            root:{class:`max-w-min`},
                                                                            text:{class:'bg-slate-950 text-sm'}
                                                                        }
                                                                    }"></i>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </template> 
                                            </tr>   
                                        </template>
                                        <template v-else>
                                            <td class="table-cell text-center text-sm" colspan="3">Choose description</td>             
                                        </template>

                                        <!--Adaptive Rating column for accomplishment report-->
                                        <template v-if="Object.keys(output.description_ratings.content).length != 0">
                                            <tr>
                                                <template v-for="r, rating in output.description_ratings.content">
                                                    <td class="table-cell text-center text-sm">
                                                        <div class="flex items-center gap-2">
                                                            <div class="grow flex items-center justify-center gap-2">
                                                                <div class="flex items-center  gap-1 font-bold">
                                                                    <span>{{rating}}:</span> 
                                                                    <i class="pi pi-info-circle" v-tooltip="{
                                                                        value: r.tooltip,
                                                                        pt:{
                                                                            root:{class:`max-w-min`},
                                                                            text:{class:'bg-slate-950 text-sm'}
                                                                        }
                                                                    }"></i>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </template> 
                                                <td class="table-cell text-center text-sm">Average:</td>
                                            </tr>   
                                        </template>
                                        <template v-else>
                                            <td class="table-cell text-center text-sm" colspan="3">Choose description</td>             
                                        </template>

                                        <!--Data Row-->
                                        <tr>
                                            <td class="table-cell text-center targets-highlight">
                                                <Textarea v-model="output.major_final_output.content" class="w-full !h-full min-w-[300px] text-sm" rows="16" disabled auto-resize></Textarea>
                                            </td>
                                            <td class="table-cell text-center targets-highlight">
                                                <template v-for="indicator, desc in output.success_indicators.content">
                                                    <FloatLabel variant="in" :pt="{root:{class:'w-full m-1'}}">
                                                        <Textarea
                                                        v-model="indicator.details" 
                                                        class="w-full h-full text-sm" 
                                                        style="min-width:300px"
                                                        :rows="Object.keys(output.description_ratings.content).length != 0 ?  Math.floor(16 / Object.keys(output.description_ratings.content).length) : 16"
                                                        disabled
                                                        auto-resize
                                                        >
                                                        </Textarea>
                                                        <label for="in_label">{{desc}}</label>

                                                    </FloatLabel>
                                                </template>
                                            </td>


                                            <!--Adaptive description of rating data-->
                                            <template v-if="Object.keys(output.description_ratings.content).length != 0">
                                                <template v-for="r in output.description_ratings.content">
                                                    <td class="table-cell text-center targets-highlight h-full"  :style="{position:'sticky', left: r.freeze_offset + 'px'}">
                                                        <template v-if="r.selected_rating_type">
                                                            <!--Adjust possible future schemas here for future rating descriptions-->
                                                            <!--Pay attention to the orientation of the items-center and items-end, very important for alignment-->
                                                            <!-- Radiobutton are new in accomplishment report: will be used as basis for computing average-->
                                                            <template v-if="r.selected_rating_type.rating_type_id === 1">
                                                                <div class="flex flex-col gap-2 h-full">
                                                                    <div class="flex items-center gap-2 h-full">
                                                                        <RadioButton v-model="r.selected_rating" :value="5" @change="calculateOutputAverage(output)" disabled></RadioButton>
                                                                        <FloatLabel variant="in" class="w-full">
                                                                            <Textarea v-model="r.r_5" class="w-full min-w-[300px] text-sm" disabled auto-resize></Textarea>
                                                                            <label>5 = </label>
                                                                        </FloatLabel>
                                                                    </div>
                                                                    <div class="flex items-center gap-2 h-full">
                                                                        <RadioButton v-model="r.selected_rating" :value="4" @change="calculateOutputAverage(output)" disabled></RadioButton>
                                                                        <FloatLabel variant="in" class="w-full">
                                                                            <Textarea v-model="r.r_4" class="w-full min-w-[300px] text-sm" disabled auto-resize></Textarea>
                                                                            <label>4 = </label>
                                                                        </FloatLabel>
                                                                    </div>
                                                                    <div class="flex items-center gap-2 h-full">
                                                                        <RadioButton v-model="r.selected_rating" :value="3" @change="calculateOutputAverage(output)" disabled></RadioButton>
                                                                        <FloatLabel variant="in" class="w-full">
                                                                            <Textarea v-model="r.r_3" class="w-full min-w-[300px] text-sm" disabled auto-resize></Textarea>
                                                                            <label>3 = </label>
                                                                        </FloatLabel>
                                                                    </div>
                                                                    <div class="flex items-center gap-2 h-full">
                                                                        <RadioButton v-model="r.selected_rating" :value="2" @change="calculateOutputAverage(output)" disabled></RadioButton>
                                                                        <FloatLabel variant="in" class="w-full">
                                                                            <Textarea v-model="r.r_2" class="w-full min-w-[300px] text-sm" disabled auto-resize></Textarea>
                                                                            <label>2 = </label>
                                                                        </FloatLabel>
                                                                    </div>
                                                                    <div class="flex items-center gap-2 h-full">
                                                                        <RadioButton v-model="r.selected_rating" :value="1" @change="calculateOutputAverage(output)" disabled></RadioButton>
                                                                        <FloatLabel variant="in" class="w-full">
                                                                            <Textarea v-model="r.r_1" class="w-full min-w-[300px] text-sm" disabled auto-resize></Textarea>
                                                                            <label>1 = </label>
                                                                        </FloatLabel>
                                                                    </div>
                                                                </div>
                                                            </template>
                                                            <template v-else-if="r.selected_rating_type.rating_type_id === 2">
                                                                <div class="flex flex-col gap-2 justify-between h-full">
                                                                    <div class="flex items-start gap-2 h-full">
                                                                        <div class="flex items-center gap-2 w-full">
                                                                            <RadioButton v-model="r.selected_rating" :value="5" @change="calculateOutputAverage(output)" disabled></RadioButton>
                                                                            <FloatLabel variant="in" class="w-full">
                                                                                <Textarea v-model="r.r_5" class="w-full min-w-[300px] text-sm" disabled auto-resize></Textarea>
                                                                                <label>5 = </label>
                                                                            </FloatLabel>
                                                                        </div>
                                                                    </div>
                                                                    <div class="flex items-center gap-2 h-full">
                                                                        <RadioButton v-model="r.selected_rating" :value="3" @change="calculateOutputAverage(output)" disabled></RadioButton>
                                                                        <FloatLabel variant="in" class="w-full">
                                                                            <Textarea v-model="r.r_3" class="w-full min-w-[300px] text-sm" disabled auto-resize></Textarea>
                                                                            <label>3 = </label>
                                                                        </FloatLabel>
                                                                    </div>
                                                                    <div class="flex items-end gap-2 h-full">
                                                                        <div class="flex items-center gap-2 w-full">
                                                                            <RadioButton v-model="r.selected_rating" :value="1" @change="calculateOutputAverage(output)" disabled></RadioButton>
                                                                            <FloatLabel variant="in" class="w-full">
                                                                                <Textarea v-model="r.r_1" class="w-full min-w-[300px] text-sm" disabled auto-resize></Textarea>
                                                                                <label>1 = </label>
                                                                            </FloatLabel>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </template>
                                                            <template v-else-if="r.selected_rating_type.rating_type_id === 3">
                                                                <div class="flex flex-col gap-2 justify-between h-full">
                                                                    <div class="flex items-start gap-2 h-full">
                                                                        <div class="flex items-center gap-2 w-full">
                                                                            <RadioButton v-model="r.selected_rating" :value="5" @change="calculateOutputAverage(output)" disabled></RadioButton>
                                                                            <FloatLabel variant="in" class="w-full">
                                                                                <Textarea v-model="r.r_5" class="w-full min-w-[300px] text-sm" disabled auto-resize></Textarea>
                                                                                <label>5 = </label>
                                                                            </FloatLabel>
                                                                        </div>
                                                                    </div>
                                                                    <div class="flex items-end gap-2 h-full">
                                                                        <div class="flex items-center gap-2 w-full">
                                                                            <RadioButton v-model="r.selected_rating" :value="1" @change="calculateOutputAverage(output)" disabled></RadioButton>
                                                                            <FloatLabel variant="in" class="w-full">
                                                                                <Textarea v-model="r.r_1" class="w-full min-w-[300px] text-sm" disabled auto-resize></Textarea>
                                                                                <label>1 = </label>
                                                                            </FloatLabel>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </template>
                                                        </template>
                                                    </td>
                                                </template>    
                                            </template>
                                            <template v-else>
                                                <td class="table-cell text-center targets-highlight text-sm" colspan="3">-</td>             
                                            </template>

                                            <td class="table-cell text-center targets-highlight min-w-[300px]">
                                                <Textarea v-model="output.remarks.content" class="w-full !h-full text-sm" rows="15" disabled auto-resize></Textarea>
                                            </td>
                                            <td class="table-cell text-center targets-highlight min-w-[300px]">
                                                <Textarea v-model="output.mode_of_verification.content" class="w-full !h-full text-sm" rows="15" disabled auto-resize></Textarea>
                                            </td> 

                                            <!-- New accomplishment report tds -->
                                            <td class="table-cell text-center min-w-[215px]">
                                                <Textarea v-model="output.accomplishment_report.actual_accomplishment.content" class="w-full !h-full min-w-[300px] text-sm" rows="15" disabled></Textarea>
                                            </td> 

                                            <!--Adaptive rating data: these is essentially the same column values as the ones seen in `Description of Rating`-->
                                            <template v-if="Object.keys(output.description_ratings.content).length != 0">
                                                <template v-for="r in output.description_ratings.content">
                                                    <td class="table-cell !text-center min-w-[215px] text-sm">
                                                        {{r.selected_rating}}
                                                    </td>
                                                </template>

                                                <template v-if="output.description_ratings.output_average_score == 0">
                                                    <td class="table-cell !text-center min-w-[215px] text-sm">-</td>
                                                </template>
                                                <template v-else>
                                                    <td class="table-cell !text-center min-w-[215px] text-sm">
                                                        {{output.description_ratings.output_average_score}}
                                                    </td>
                                                </template>
                                            </template>

                                            <td class="table-cell text-center min-w-[215px]">
                                                <Textarea v-model="output.accomplishment_report.remarks.content" class="w-full !h-full min-w-[300px] text-sm" rows="15" disabled auto-resize ></Textarea>
                                            </td> 

                                            <td class="table-cell text-center min-w-[215px]">
                                                <Textarea v-model="output.accomplishment_report.mode_of_verification.content" class="w-full !h-full min-w-[300px] text-sm" rows="15" disabled auto-resize></Textarea>
                                            </td> 
                                        </tr>


                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </template>

            </Panel>
        </template>

        <!--Recommendation and Grade Fields-->
        <div class="w-full flex items-center justify-between gap-5">
            <div class="grow" v-if="isViewing && recommendationPurposes != ''">
                <div class="flex flex-col items-start">
                    <p>Comments and Recommendation for Development Purposes</p>
                    <small v-if="!isViewing">(Please do not leave this blank)</small>
                </div>
                <Textarea v-model="recommendationPurposes" class="w-full" disabled></Textarea>
            </div>
            <table class="grow">
                <tbody>
                    <tr>
                        <template v-for="o_function, function_desc in employeeIpcr.ipcr_template.output_functions">
                            <td class="table-cell text-sm">{{function_desc}}</td>
                        </template>
                        <td class="table-cell text-sm">Average</td>
                    </tr>
                    <tr>
                        <template v-for="o_function, function_desc in employeeIpcr.ipcr_template.output_functions">
                            <td class="table-cell text-sm">{{o_function.function_total_score}}</td>
                        </template>
                        <td class="table-cell text-sm">{{grandTotalAverage}}</td>
                    </tr>
                    <tr>
                        <td colspan="3" class="table-cell !text-center text-sm">{{adjectivalRating}}</td>
                    </tr>
                </tbody>
            </table>

        </div>



    </Dialog>

</template>
<script setup lang="ts">
import {ref, computed, onMounted} from 'vue'
import axios from '@/services/axios'
import TableList from '@/reusables/components/TableList.vue';
import Calendar from '@/reusables/components/Calendar.vue';
import { resolveAction } from '@/schema/cols/functions';
import { IPCR_ACCOMPLISHMENTS_REPORTS_API } from '@/api_config';
import {
    ipcr_accomplishments_reports_cols
} from '@/schema/cols/pm/pm_columns'
import { JBLMGH_LOGO, DOH_LOGO, PM_LOGO } from '@/images';
import { formatDate } from '@/reusables/functions';

const employeeIpcrs = ref([])
const employeeIpcr = ref<any>({
    basic_details: {},
    ipcr_template: {}
})
const selectedEmployees = ref([])

const visibleDialogs = ref({
    previewIpcrAccomplishmentReport: false
})
const isViewing = ref(false)
const recommendationPurposes = ref('')

const selectOptions = ref<any>({
    accomplishments_purposes: [],
    employees: []
})

const ipcrAccomplishmentFilters = ref({
    fiscal_year: {text:'', label:'Search Fiscal Year'},
    last_name: {text:'', label:'Search Last Name'},
    first_name: {text:'', label:'Search First Name'},
    position: {text:'', label:'Search Position'},
    division: {text:'', label:'Search Division'},
    department: {text:'', label:'Search Department'},
})

const viewIpcrAccomplishmentsReports = async(employee:any) =>{
    try{
        const accomplishments_reports_response = await axios.post(IPCR_ACCOMPLISHMENTS_REPORTS_API, {method:'view_ipcr_accomplishments_reports', employee: employee})
        return accomplishments_reports_response.data.output
    }catch(e:any){console.error(e)}
}

const calculateOutputAverage = (output: any) =>{
    output.description_ratings.output_average_score = 0
    let keys_length = (Object.keys(output.description_ratings.content)).length

    for(const [rating_type, rating] of Object.entries(output.description_ratings.content) as any){
        if(rating.selected_rating == null){ //Not all radiobuttons have been selected, exit out of loop
            output.description_ratings.output_average_score = 0
            break;
        }

        output.description_ratings.output_average_score += rating.selected_rating
    }
    output.description_ratings.output_average_score = output.description_ratings.output_average_score / keys_length
    calculateScores(employeeIpcr.value.ipcr_template);

}

const grandTotalAverage = ref(0)
const adjectivalRating = computed(() => {
    const avg = grandTotalAverage.value;
    if (avg === 5) return 'Outstanding';
    else if (avg >= 4.00 && avg <= 4.99) return 'Very Satisfactory';
    else if (avg >= 3.00 && avg <= 3.99) return 'Satisfactory';
    else if (avg >= 2.00 && avg <= 2.99) return 'Unsatisfactory';
    else return 'Poor';
});
    
const calculateScores = (template: any) => {
    console.log(template)
    grandTotalAverage.value = 0;
    let functions_length = (Object.keys(template.output_functions)).length
    
    for (const [funcName, funcData] of Object.entries(template.output_functions) as any) {
        let total = 0;
        const functionPercentage = template.distribution[funcName]?.percentage_weight / 100;
    
        for(const output of funcData.outputs){
        //   console.log(output); // <-- Should run only once per output
            const ratings = output.description_ratings?.content;
            const outputAverageScore = output.description_ratings?.output_average_score;

            total += outputAverageScore

        }

    
        /*
        | Set total score for this function: Function
        */ 
    
        funcData.function_total_score = Math.round((total / funcData.outputs.length) * functionPercentage * 100) / 100;
        grandTotalAverage.value += Math.round(funcData.function_total_score * 100) / 100;
    }

    grandTotalAverage.value = grandTotalAverage.value /*/ functions_length */
}


const ipcrAccomplishmentFunctions = {
    'viewIpcrAccomplishmentsReports': async(employee: any) =>{
        employeeIpcr.value.basic_details = employee
        employeeIpcr.value.ipcr_template = await viewIpcrAccomplishmentsReports(employee)
        employeeIpcr.value.ipcr_template.duration.forEach((x: any, i: any, arr: any[])=>{
            arr[i] = new Date(x)
        })

        for(const [funcName, funcData] of Object.entries(employeeIpcr.value.ipcr_template.output_functions) as any){
            console.log(funcData)
            for(const output of funcData.outputs){
                calculateOutputAverage(output)
            }
        }

        visibleDialogs.value.previewIpcrAccomplishmentReport = true
    }
}

const fetchSelectOptions = async (method: any, key: any) => {
    try {
        const response = await axios.post(IPCR_ACCOMPLISHMENTS_REPORTS_API, { method });
        selectOptions.value[key] = response.data.output;
    }catch (e) {
    console.error(`fetchSelectOptions error (method: ${method}): ${e}`);
    }
};

const getEmployeeIpcrsAccomplishmentReportForPmReview = async() =>{
    try{
        const employee_accomplishment_response = await axios.post(IPCR_ACCOMPLISHMENTS_REPORTS_API, {method: 'get_employee_ipcr_accomplishments_reports_for_pm_review'})
        employeeIpcrs.value = employee_accomplishment_response.data.output
    }catch(e: any){console.log(e)}

}

onMounted(async()=>{
    await getEmployeeIpcrsAccomplishmentReportForPmReview()
    await Promise.all([
        fetchSelectOptions('get_accomplishments_purposes', 'accomplishments_purposes'),
        fetchSelectOptions('get_employees', 'employees')

    ])
})
</script>
<style scoped>
.table-header{
    padding: 0.75rem 1rem;
    /* background: #ffffff; */
    border-color: #e2e8f0;
    border-style: solid;
    border-width: 1px;
    color: #334155;
    font-weight:normal;
    text-align:start;
}

.table-cell{
    text-align:start;
    border-color:#e2e8f0;
    border-style:solid;
    border-width:1px;
    padding: 0.75rem 1rem;
}

.targets-highlight{
    background:#fff2cc;
}
</style>