<template>
  <!-- {{ listOfPlantillaItems }} -->
  <!-- As of May 20, 2025, implementation of frozen columns is not yet consistent and possible with `frozen` attribute wih 3 and more columns, so cannot use attribute directly
    and manipulated throught headerClass and bodyClass in cols
    -->
  <div class="flex items-center justify-between mb-3">
    <div>
      <Button @click="downloadCsvPsipopTemplate" size="small" severity="info">
        <i class="pi pi-download text-xs"></i>
        <span class="text-xs">Download PSIPOP Template</span>
      </Button>
    </div>
    <div class="flex items-center gap-2">
      <Button size="small" @click="visibleDialogs.addPlantillaItem = true">
        <i class="pi pi-plus text-xs"></i>
        <span class="text-xs">Add Plantilla Item</span>
      </Button>
      <!-- <Button size="small" severity="info">
          <i class="pi pi-file text-xs"></i>
          <span class="text-xs">Update Profile through CSV</span>
        </Button> -->
      <FileUpload
        mode="basic"
        @select="onCsvUpload"
        chooseLabel="Update Profile through CSV"
        chooseIcon="pi pi-download text-xs"
        customUpload
        auto
        severity="secondary"
        class="px-[10px] py-[6px] text-xs"
      />
    </div>
  </div>
  <!-- {{ listOfPlantillaItems }}dadsa -->
  <TableList
    :values="listOfPlantillaItems"
    :cols="psipop_plantilla_items_cols"
    :rows="10"
    @returnAction="(r) => resolveAction(profileFunctions, r)"
    :filterable="true"

  >

</TableList>

  <Dialog
    v-model:visible="visibleDialogs.addPlantillaItem"
    modal
    :style="{ width: '40%' }"
  >
    <template #header>
      <p>Add Plantilla Item</p>
    </template>
    <div class="flex flex-col gap-2">
      <div class="flex items-center gap-2">
        <p class="text-sm w-4/12">Item Number:</p>
        <InputText
          v-model="plantillaItemSchema.item_number"
          :invalid="!plantillaItemSchema.item_number"
          size="small"
          class="w-full uppercase truncate"
        ></InputText>
      </div>

      <div class="flex items-center gap-2">
        <p class="text-sm w-4/12">Position Title:</p>
        <Select
          v-model="plantillaItemSchema.position_title"
          :options="listOfPositions"
          optionLabel="position_title"
          class="text-sm w-full truncate"
          :pt="{ option: { class: 'text-sm' }, filter: { class: 'text-sm' } }"
          filter
          placeholder="Select Position"
        ></Select>
      </div>
      <div class="flex items-center gap-2">
        <p class="text-sm w-4/12">Parenthetical:</p>
        <Select
          v-model="plantillaItemSchema.parenthetical"
          :options="listOfParentheticals"
          optionLabel="description"
          class="text-sm w-full truncate"
          :pt="{ option: { class: 'text-sm' }, filter: { class: 'text-sm' } }"
          filter
          placeholder="Select Parenthetical"
        ></Select>
      </div>
      <div class="flex items-center gap-2">
        <p class="text-sm w-4/12">Level:</p>
        <Select
          v-model="plantillaItemSchema.level"
          :options="listOfLevels"
          optionLabel="level_description"
          class="text-sm w-full truncate"
          :pt="{ option: { class: 'text-sm' }, filter: { class: 'text-sm' } }"
          filter
          placeholder="Select Level"
        ></Select>
      </div>
      <div class="flex items-center gap-2">
        <div class="flex items-center gap-2 w-4/12">
          <p class="text-sm">FT/PT:</p>
          <Checkbox
            v-model="plantillaItemSchema.ft_pt"
            :true-value="'PT'"
            :false-value="'FT'"
            binary
          />
        </div>
        <InputText
          :model-value="String(plantillaItemSchema.ft_pt)"
          @update:model-value="(e) => (plantillaItemSchema.ft_pt = Number(e))"
          size="small"
          class="w-full truncate"
        ></InputText>
      </div>
      <div class="flex items-center gap-2">
        <p class="text-sm w-4/12">Step:</p>
        <InputNumber
          v-model="plantillaItemSchema.step"
          size="small"
          class="w-full truncate"
          showButtons
          :max="8"
          :min="1"
        ></InputNumber>
      </div>
      <div class="flex items-center gap-2">
        <p class="text-sm w-4/12">Department</p>
        <Select
          v-model="plantillaItemSchema.department"
          :invalid="!plantillaItemSchema.department"
          :options="listOfDepartments"
          optionLabel="department_description"
          class="text-sm w-full truncate"
          :pt="{ option: { class: 'text-sm' }, filter: { class: 'text-sm' } }"
          filter
          placeholder="Select Department"
        ></Select>
      </div>
      <div class="flex items-center gap-2">
        <p class="text-sm w-4/12">Previous Incumbent</p>
        <Select
          v-model="plantillaItemSchema.payroll_id"
          :invalid="!plantillaItemSchema.payroll_id"
          :options="listOfEmployees"
          optionLabel="full_name"
          class="text-sm w-full truncate"
          :virtual-scroller-options="{ itemSize: 38 }"
          :pt="{ option: { class: 'text-sm' }, filter: { class: 'text-sm' } }"
          filter
          placeholder="Select Incumbent"
        ></Select>
      </div>
    </div>

    <template #footer>
      <Button
        size="small"
        class="text-sm"
        @click="addPlantillaItem"
        ><i class="pi pi-plus text-xs"></i>Add Item</Button
      >
    </template>
  </Dialog>

  <!--Display CSV imports and confirmation-->
  <Dialog
    v-model:visible="visibleDialogs.confirmCsvChanges"
    :style="{ width: '90%' }"
  >
    <template #header>
      <div class="w-full flex items-center justify-between">
        <p>Validate CSV import</p>
        <Button size="small" @click="confirmSaveCsv"
          ><i class="pi pi-check-circle"></i
          ><span>Confirm Plantilla Items</span></Button
        >
      </div>
    </template>
    <!-- {{ csvDataForChange }} -->
    <p>Csv Data received:</p>
    <!--TableList still inconsistent with rowClass-->
    <div class="flex items-center gap-2 mb-2">
      <p class="text-sm">Entry Legends:</p>
      <Tag class="bg-emerald-400 text-primary-contrast font-light">
        <i class="pi pi-plus text-xs"></i>
        <span>Add</span>
      </Tag>
      <Tag class="bg-sky-400 text-primary-contrast font-light">
        <i class="pi pi-file text-xs"></i>
        <span>Update</span>
      </Tag>

      <Tag class="bg-red-400 text-primary-contrast font-light">
        <i class="pi pi-times text-xs"></i>
        <span>Invalid</span>
      </Tag>
    </div>
    <table class="w-full text-sm">
      <tbody>
        <tr>
          <th class="table-header">Item Number</th>
          <th class="table-header">Position Title</th>
          <th class="table-header">Parenthetical</th>
          <th class="table-header">Level</th>
          <th class="table-header">FT/PT</th>
          <th class="table-header">Step</th>
          <th class="table-header">Department</th>
          <th class="table-header">Incumbent</th>
        </tr>
        <template v-for="csvItem in csvDataForChange">
          <tr :class="`${returnItemStatus(csvItem)}`">
            <td
              class="table-cell"
              :class="!csvItem.item_number.valid ? 'bg-red-500' : ''"
            >
              {{ csvItem.item_number.value }}
            </td>
            <td
              class="table-cell"
              :class="!csvItem.position_title.valid ? 'bg-red-500' : ''"
            >
              {{ csvItem.position_title.value }}
            </td>
            <td
              class="table-cell"
              :class="!csvItem.parenthetical.valid ? 'bg-red-500' : ''"
            >
              {{ csvItem.parenthetical.value }}
            </td>
            <td
              class="table-cell"
              :class="!csvItem.level.valid ? 'bg-red-500' : ''"
            >
              {{ csvItem.level.value }}
            </td>
            <td
              class="table-cell"
              :class="!csvItem.ft_pt.valid ? 'bg-red-500' : ''"
            >
              {{ csvItem.ft_pt.value }}
            </td>
            <td
              class="table-cell"
              :class="!csvItem.step.valid ? 'bg-red-500' : ''"
            >
              {{ csvItem.step.value }}
            </td>
            <td
              class="table-cell"
              :class="!csvItem.department.valid ? 'bg-red-500' : ''"
            >
              {{ csvItem.department.value }}
            </td>
            <td
              class="table-cell"
              :class="!csvItem.incumbent.valid ? 'bg-red-500' : ''"
            >
              {{ csvItem.incumbent.value }}
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </Dialog>
</template>
<script setup lang="ts">
import { ref, onMounted, inject } from "vue";
import axios from "@/services/axios";
import { PSIPOP_API, PSIPOP_CSV_API } from "@/api_config";
import { psipopPlantillaItemsCols } from "@/schema/cols/rsp/columns";
import TableList from "@/reusables/components/TableList.vue";
import { resolveAction } from "@/schema/cols/functions";
import { parseFullName } from "@/reusables/functions";
import downloadFile from "@/services/download_file";
import { match } from "assert";
import { boolean, number, string } from "~/zod";

interface InitialPlantillaItem {
  item_number: null | string;
  position_title: Record<string, unknown>;
  parenthetical: Record<string, unknown>;
  level: Record<string, unknown>;
  ft_pt: number | string;
  step: number;
  department: Record<string, unknown>;
  payroll_id: {
    full_name: string;
    payrollid: number;
  } | null;
}

interface PlantillaItems {
  cti_1?: number | null;
  cti_2: number;
  deleted: number;
  department: {
    department_id: number;
    department_description: string;
    division_id: number;
  };
  department_description: string;
  department_id: number;
  division: string;
  division_id: number;
  edited: boolean;
  filled: boolean;
  full_name: string;
  item_id: number;
  item_number: string;
  items_id: number;
  level: { level_id: number; level_description: string };
  level_description: string;
  lname: string;
  mname: string;
  name: string;
  no: number;
  parenthetical: { parenthetical_id: number; description: string };
  parenthetical_description: string;
  parenthetical_id: number;
  payrollid: number;
  position: { position_id: number; position_title: string; grade: number };
  position_id: number;
  position_title: string;
  posted: number;
  posting_id: number;
  salary: string;
  salary_grade: number;
  save_datetime: string;
  step: number;
  suffix: string;
  work_time: number;
}

const toast: any = inject("toast");
const alert: any = inject("alert");

const listOfPlantillaItems = ref<PlantillaItems[]>([]);

const plantillaSalaries = ref<any[]>([]);

const listOfEmployees = ref([]);
const listOfDepartments = ref([]);
const listOfDivisions = ref([]);
const listOfPositions = ref([]);
const listOfParentheticals = ref([]);
const listOfEditedItems = ref([]);

const listOfLevels = ref([
  { level_id: 1, level_description: "KEY" },
  { level_id: 2, level_description: "TECHNICAL" },
  { level_id: 3, level_description: "SUPPORT TO TECHNICAL" },
  { level_id: 4, level_description: "ADMIN" },
]);

const visibleDialogs = ref({
  addPlantillaItem: false,
  confirmCsvChanges: false,
});

const initialPlantillaItemSchema: InitialPlantillaItem = {
  item_number: null,
  position_title: {},
  parenthetical: {},
  level: {},
  ft_pt: '',
  step: 1,
  department: {},
  payroll_id: null,
};

const plantillaItemSchema = ref({ ...initialPlantillaItemSchema });

// const addPlantillaItem = async() =>{

//   const confirm_add_item = await alert.value.dialog({message:'Confirm and add plantilla item?'})
//   if(confirm_add_item){
//     try{
//       const add_item_response = await axios.post(PSIPOP_API, {method: 'add_plantilla_item', plantilla_item: plantillaItemSchema.value})
//       if(add_item_response.data.errors.length == 0){
//         toast.add({severity:'success', summary:'Success', detail:'Successfully added plantilla item.', life: 3000})
//         await getPlantillaItems()
//         Object.assign(plantillaItemSchema.value, initialPlantillaItemSchema)
//         visibleDialogs.value.addPlantillaItem = false

//       }else{
//         toast.add({severity:'success', summary:'Success', detail:'Something went wrong with adding plantilla item. Please contact IHOMS', life: 3000})

//       }
//     }catch(e){console.error(e)}
//   }

// }

const addPlantillaItem = async () => {
  if (!plantillaItemSchema.value.payroll_id) return;

  console.log(
    "🚀 ~ addPlantillaItem ~ plantillaItemSchema:",
    plantillaItemSchema
  );
  const itemNumber = plantillaItemSchema.value.item_number
    ?.trim()
    .toUpperCase();
  const incumbent = plantillaItemSchema.value.payroll_id.payrollid;
  const incumbentName = plantillaItemSchema.value.payroll_id.full_name;
  const position = plantillaItemSchema.value.position_title.position_id;
  const department = plantillaItemSchema.value.department.department_id;

  // 🔹 Validate empty input
  // if (
  //   (!itemNumber) &&
  //   (!incumbent)&&
  //   (!position)&&
  //   (!department)
  // ) {
  //   toast.add({
  //     severity: 'warn',
  //     summary: 'Missing Input Fields',
  //     detail: 'Please complete all required fields before proceeding.',
  //     life: 3000,
  //   });
  //   return;
  // }

  if (!itemNumber) {
    toast.add({
      severity: "warn",
      summary: "Missing Item Number",
      detail: "Please enter a valid Item Number before saving.",
      life: 3000,
    });
    return;
  }

  if (!position) {
    toast.add({
      severity: "warn",
      summary: "Position Required",
      detail: "Please choose a position for this plantilla item.",
      life: 3000,
    });
    return;
  }

  if (!department) {
    toast.add({
      severity: "warn",
      summary: "Department Required",
      detail: "Please choose a department for this plantilla item.",
      life: 3000,
    });
    return;
  }

  if (!incumbent) {
    toast.add({
      severity: "warn",
      summary: "Incumbent Required",
      detail: "Select a person from the list to proceed.",
      life: 3000,
    });
    return;
  }

  // console.log("🚀 ~ addPlantillaItem ~ listOfPlantillaItems:", listOfPlantillaItems)
  try {
    const itemNumberExists = listOfPlantillaItems.value.some(
      (item) => item.item_number.toUpperCase() == itemNumber
    );

    const prevIncumbentExists = listOfPlantillaItems.value.some(
      (prevIncumbent) => prevIncumbent.payrollid === incumbent
    );

    console.log("🚀 ~ addPlantillaItem ~ itemNumberExists:", itemNumberExists);

    console.log(
      "🚀 ~ addPlantillaItem ~ prevIncumbentExists:",
      prevIncumbentExists
    );

    if (itemNumberExists) {
      toast.add({
        severity: "error",
        summary: "Duplicate Item Number",
        detail: `The item number "${itemNumber}" already exists.`,
        life: 3000,
      });
      plantillaItemSchema.value.item_number = null;
      return; // ❌ Stop function if duplicate
    }

    if (prevIncumbentExists) {
      toast.add({
        severity: "error",
        summary: "Duplicate Previous Incumbent",
        detail: `${incumbentName} is already assigned to another plantilla item. Please choose someone else.`,
        life: 4000,
      });
      // plantillaItemSchema.value.payroll_id = 0;

      return;
    }

    // 🔹 Ask user confirmation
    const confirm_add_item = await alert.value.dialog({
      message: "Confirm and add this plantilla item?",
    });

    if (confirm_add_item) {
      const add_item_response = await axios.post(PSIPOP_API, {
        method: "add_plantilla_item",
        plantilla_item: plantillaItemSchema.value,
      });

      if (add_item_response.data.errors.length === 0) {
        toast.add({
          severity: "success",
          summary: "Success",
          detail: "Successfully added plantilla item.",
          life: 3000,
        });
        await getPlantillaItems();
        Object.assign(plantillaItemSchema.value, initialPlantillaItemSchema);
        visibleDialogs.value.addPlantillaItem = false;
      } else {
        toast.add({
          severity: "error",
          summary: "Add Failed",
          detail:
            "Something went wrong while adding the plantilla item. Please contact IHOMS.",
          life: 3000,
        });
      }
    }
  } catch (e) {
    console.error(e);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "An unexpected error occurred while adding the plantilla item.",
      life: 3000,
    });
  }
};

const downloadCsvPsipopTemplate = async () => {
  // let template_path = 'rsp/succession/succession_csv_template.csv'
  let template_path = "rsp/psipop/plantilla_items_template.csv";
  const download_template = await downloadFile(template_path, {
    name: "PSIPOP_CSV_Template",
  });
};

const csvDataForChange = ref<any>([]);
const onCsvUpload = async (event: any) => {
  const csv_file = event.files[0];

    const formData = new FormData();
    formData.append("csv[]", csv_file);

  try {
    const item_csv_response = await axios.post(PSIPOP_CSV_API, formData);
    csvDataForChange.value = item_csv_response.data.output;
    visibleDialogs.value.confirmCsvChanges = true;
  } catch (e) {
    console.error(e);
  }
};

const returnItemStatus = (item: any) => {
  console.log(item);
  let itemClass = "";
  if (item.valid == true) {
    switch (item.status) {
      case "add":
        itemClass = "bg-emerald-400";
        break;
      case "update":
        itemClass = "bg-sky-400";
        break;
    }
  } else {
    itemClass = "bg-red-300";
  }

  return itemClass;
};

const confirmSaveCsv = async () => {
  const confirm_save_csv = await alert.value.dialog({
    message:
      "Confirm and save plantilla item entries? Invalid entries will be ignored.",
  });
  if (confirm_save_csv) {
    try {
      const save_csv_response = await axios.post(PSIPOP_API, {
        method: "confirm_save_csv",
        plantilla_items_csv: csvDataForChange.value,
      });
      if (save_csv_response.data.errors.length == 0) {
        toast.add({
          severity: "success",
          summary: "Success",
          detail: "Successfully updated table of plantilla items.",
          life: 3000,
        });
        csvDataForChange.value = [];
        visibleDialogs.value.confirmCsvChanges = false;
        await getPlantillaItems();
      } else {
        toast.add({
          severity: "success",
          summary: "Success",
          detail:
            "Something went wrong with adding plantilla item. Please contact IHOMS",
          life: 3000,
        });
      }
    } catch (e) {
      console.error(e);
    }
  }
};

const profileFunctions = {
  changePosition: async (plantilla_item: any) => {
    console.log(plantilla_item);
    const newPosition: any = listOfPositions.value.find(
      (position: any) =>
        position.position_id == plantilla_item.position.position_id
    );
    if (newPosition) {
      console.log(newPosition);
      plantilla_item.salary_grade = newPosition.grade;
      await profileFunctions.changeSalary(plantilla_item);
    } else {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "Invalid Position.",
        life: 3000,
      });
      await getPlantillaItems();
    }
  },
  changeSalary: async (plantilla_item: any) => {
    const newSalary: any = plantillaSalaries.value.find(
      (salary: any) =>
        salary.sg == plantilla_item.salary_grade &&
        salary.step == plantilla_item.step
    );
    if (newSalary) {
      plantilla_item.salary = newSalary.salary;
      plantilla_item.edited = true;
    } else {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "Invalid Salary grade and step combination.",
        life: 3000,
      });
      await getPlantillaItems();
    }
  },
  changeDepartment: async (plantilla_item: any) => {
    console.log("changeDepartment", plantilla_item);
    const newDepartment: any = listOfDivisions.value.find(
      (division: any) => division.id == plantilla_item.department.division_id
    );
    if (newDepartment) {
      console.log("changeDepartment", newDepartment);
      plantilla_item.division = newDepartment.division;
    } else {
      toast.add({
        severity: "error",
        summary: "Error",
        detail:
          "Department does not have any connected division. Verify with IHOMS.",
        life: 3000,
      });
      await getPlantillaItems();
    }
  },
  reassignIncumbent: async (plantilla_item: any) => {
    console.log(plantilla_item);
    const newIncumbent: any = listOfEmployees.value.find(
      (employee: any) => employee.payrollid == plantilla_item.payrollid
    );
    if (newIncumbent) {
      console.log("reassignIncumbent", newIncumbent);
      const names = parseFullName(newIncumbent.full_name);

      plantilla_item.full_name = newIncumbent.full_name;
      plantilla_item.lname = names.LastName;
      plantilla_item.name = names.Name;
      plantilla_item.mname = names.MiddleName;
      plantilla_item.edited = true;
    } else {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "Employee does not exist.",
        life: 3000,
      });
      await getPlantillaItems();
    }
  },
  changeParenthetical: async (plantilla_item: any) => {
    console.log("plantilla_item1", plantilla_item);
    const newParenthetical: any = listOfParentheticals.value.find(
      (parenthetical: any) => {
        console.log(" ~ plantilla_item2:", plantilla_item);
        return (
          parenthetical.parenthetical_id ==
          plantilla_item.parenthetical.parenthetical_id
        );
      }
    );
    if (newParenthetical) {
      console.log("newParenthetical", newParenthetical);
    } else {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "Invalid Parenthetical.",
        life: 3000,
      });
      await getPlantillaItems();
    }
  },
  saveChanges: async (obj: any) => {
    try {
      const confirmSave = await alert.value.dialog({
        message:
          "Are you sure you want to save these changes? This action cannot be undone.",
        title: "Confirm Save",
        confirmButtonText: "Save",
        cancelButtonText: "Cancel",
      });

      if (!confirmSave) return; // Exit if user cancels
      obj.filled = true;
      obj.edited = false;

      const response = await axios.post(PSIPOP_API, {
        method: "update_filled",
        obj,
      });

      toast.add({
        severity: "success",
        summary: "Success",
        detail: "Changes saved successfully!",
        life: 3000,
      });
      await getPlantillaItems();
      return { saveFilledStatus: obj, success: true };
    } catch (error) {
      console.error("Error saving item:", error);
      return { success: false, error };
    }
  },
};

const getPlantillaItems = async () => {
  try {
    const plantilla_items_response = await axios.post(PSIPOP_API, {
      method: "get_plantilla_items",
    });

    if (!plantilla_items_response.data.output) {
      throw new Error("Invalid response from the server");
    }

    if (!Array.isArray(plantilla_items_response.data.output)) {
      throw new Error(
        "Invalid response from the server. Output is not an array."
      );
    }

    listOfPlantillaItems.value = plantilla_items_response.data
      .output as PlantillaItems[];

    console.log(
      "🚀 ~ getPlantillaItems ~ listOfPlantillaItems.value:",
      listOfPlantillaItems.value
    );
  } catch (e) {
    console.error(e);
  }
};

const getPlantillaSalaries = async () => {
  try {
    const salaries_response = await axios.post(PSIPOP_API, {
      method: "get_plantilla_salaries",
    });
    plantillaSalaries.value = salaries_response.data.output;
  } catch (e) {
    console.error(e);
  }
};

const getEmployees = async () => {
  try {
    const employees_response = await axios.post(PSIPOP_API, {
      method: "get_employees",
    });
    listOfEmployees.value = employees_response.data.output;
  } catch (e) {
    console.error(e);
  }
};

const getDepartments = async () => {
  try {
    const departments_response = await axios.post(PSIPOP_API, {
      method: "get_departments",
    });
    listOfDepartments.value = departments_response.data.output;
  } catch (e) {
    console.error(e);
  }
};

const getDivisions = async () => {
  try {
    const divisions_response = await axios.post(PSIPOP_API, {
      method: "get_divisions",
    });
    listOfDivisions.value = divisions_response.data.output;
  } catch (e) {
    console.error(e);
  }
};

const getPositions = async () => {
  try {
    const positions_response = await axios.post(PSIPOP_API, {
      method: "get_positions",
    });
    listOfPositions.value = positions_response.data.output;
  } catch (e) {
    console.error(e);
  }
};

const getParentheticals = async () => {
  try {
    const parentheticals_response = await axios.post(PSIPOP_API, {
      method: "get_parentheticals",
    });
    listOfParentheticals.value = parentheticals_response.data.output;
  } catch (e) {
    console.error(e);
  }
};

const psipop_plantilla_items_cols = ref<any>([]);
onMounted(async () => {
  const cols = await psipopPlantillaItemsCols();
  psipop_plantilla_items_cols.value = [...cols];

  await getPlantillaItems();
  await getPlantillaSalaries();
  await Promise.all([
    getEmployees(),
    getDepartments(),
    getDivisions(),
    getPositions(),
    getParentheticals(),
  ]);
});
</script>
<style scoped>
/* Set z-index and background to avoid overlap/bleed */
/* .p-column-header,
.p-cell {
  background: white;
  z-index: 1;
} */
.table-header {
  padding: 0.75rem 1rem;
  /* background: #ffffff; */
  border-color: #e2e8f0;
  border-style: solid;
  border-width: 1px;
  color: #334155;
  font-weight: normal;
  text-align: start;
}

.table-cell {
  text-align: start;
  border-color: #e2e8f0;
  border-style: solid;
  border-width: 1px;
  padding: 0.75rem 1rem;
}

/* Sticky columns with manual left offsets */
::v-deep(.sticky-col-1) {
  background: white;
  position: sticky;
  left: 0px;
  z-index: 2;
}
::v-deep(.sticky-col-2) {
  background: white;
  position: sticky;
  left: 50px;
  z-index: 2;
}
::v-deep(.sticky-col-3) {
  background: white;
  position: sticky;
  left: 300px;
  z-index: 2;
}
::v-deep(.sticky-col-4) {
  background: white;
  position: sticky;
  left: 400px;
  z-index: 2;
}

::v-deep(.sticky-col-right) {
  background: white;
  position: sticky;
  right: 0;
  z-index: 2;
}
</style>
