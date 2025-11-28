<template>
  <template v-if="model">
    <div class="flex flex-col w-full sm:min-h-[700px] md:min-h-full gap-2 p-2">
      <!-- Row 1: Purpose & Modes -->
      <div class="grid grid-cols-[60%_40%] items-center">
        <!-- Purpose + Templates -->
        <div class=" gap-2">
          <Select
            v-model="selectedPurpose.detailsid"
            :options="groupedCities"
            optionLabel="label"
            optionGroupLabel="label"
            optionValue="detailsid"
            optionGroupChildren="items"
            placeholder="Select Messaging Purpose"
            class="w-full text-md h-[35px] items-center pl-2"
            size="small"
            :pt="{
              root: { class: 'text-m' },
              option: { class: 'text-m' },
              pcfilter: { root: { class: 'text-xs' } },
            }"
            @change="async () => await reflectPlaceholderAndOptions()"
            filter
          >
            <template #optiongroup="slotProps">
              <div
                v-if="slotProps.option.label === 'Selection Process'"
                class="flex items-center p-2"
              >
                <img
                  :alt="slotProps.option.label"
                  src="@/assets/icons/selection.png"
                  style="width: 30px"
                />
                <div class="ml-2 font-bold">{{ slotProps.option.label }}</div>
              </div>
              <div
                v-else-if="slotProps.option.label === 'Placement'"
                class="flex items-center p-2"
              >
                <img
                  :alt="slotProps.option.label"
                  src="@/assets/icons/placement-1.png"
                  style="width: 30px"
                />
                <div class="ml-2">{{ slotProps.option.label }}</div>
              </div>
            </template>
          </Select>

          <Button
            size="small"
            class="text-xs justify-start"
            severity="secondary"
            @click="panelTemplates"
            v-show="selectedPurpose.detailsid"
          >
            <i class="pi pi-book text-xl"></i>
            <span>Message Templates</span>
          </Button>
        </div>

        <!-- Modes -->
        <div class="flex flex-wrap justify-center gap-4">
          <div class="flex items-center gap-2">
            <Checkbox
              v-model="currentMessageModel.mode"
              inputId="text_id"
              name="message_mode"
              value="text"
            />
            <label for="text_id" class="text-xs">Text</label>
          </div>

          <div class="flex items-center gap-2">
            <Checkbox
              v-model="currentMessageModel.mode"
              inputId="email_id"
              name="message_mode"
              value="email"
            />
            <label for="email_id" class="text-xs">Email</label>
          </div>

          <div class="flex items-center gap-2">
            <Checkbox
              v-model="currentMessageModel.mode"
              inputId="jobportal_id"
              name="message_mode"
              value="jobportal"
            />
            <label for="jobportal_id" class="text-xs">Job Portal</label>
          </div>
        </div>
      </div>

      <!-- Row 2: Recipients -->
      <MultiSelect
        v-model="currentMessageModel.receipients"
        :options="listOptions.receipients"
        class="w-full text-sm"
        :placeholder="selectedPurpose.placeholder"
        optionLabel="name"
        :maxSelectedLabels="3"
        filter
        :pt="{ option: { class: 'text-sm' } }"
      ></MultiSelect>

      <!-- Row 3: Template title and placeholders -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <InputText
          v-model="currentEditorTitle"
          placeholder="Set Template Title (optional)"
          class="w-full text-sm"
        ></InputText>

        <Select
          :options="listOptions.placeholders"
          optionValue="key"
          optionLabel="key"
          class="w-full items-center"
          placeholder="Select Placeholder"
          @change="addPlaceholder"
          :pt="{
            root: { class: 'text-sm' },
            option: { class: 'text-sm' },
            trigger: { class: 'text-sm' },
            label: { class: 'text-[14px]'}
          }"
        />
      </div>

      <!-- Row 4: Editor -->
      <!-- {{ currentEditorModel }} -->
      <Editor
        v-model="currentEditorModel"
        ref="currentEditorRef"
        scrollable
        :key="editorKey"
        class="min-h-[200px] max-h-[400px] w-full border"
          style="white-space: normal; word-break: break-word;"

        
      />

      <!-- Row 5: Attachments -->
      <div>
        <Panel toggleable :collapsed="true">
          <template #header>
            <p class="text-sm items-center">Add Attachments</p>
          </template>
          <FileUploader
            placeholder="Select or Drop Files Here."
            @retrieveSelected="(files: any) => (currentMessageModel.files = files)"
            :resetstates="resetAttachments"
          ></FileUploader>
        </Panel>
      </div>

      <!-- Row 6: Buttons -->
      <div class="flex flex-col justify-end gap-2">
        <Button
          size="small"
          severity="info"
          class="text-xs"
          @click="saveCurrentMessageAsTemplate"
        >
          <i class="pi pi-file text-xs"></i>
          Save Message as Template
        </Button>
        <Button size="small" class="text-xs" @click="sendMessage">
          <i class="pi pi-send text-xs"></i>
          Send Message
        </Button>
      </div>

      <!-- Row 7: Text notice -->
      <p
        v-if="
          currentMessageModel.mode.includes('text') &&
          currentMessageModel.files.length != 0
        "
        class="text-[10px]"
      >
        *note that attachments set will not be sent to text due to limitations.
      </p>
    </div>

    <!-- Popovers -->
    <Popover ref="templates">
      <TableList
        :values="messagingTemplates"
        :cols="messaging_templates_cols"
        :rows="3"
        :filterable="true"
        @returnAction="(r: any) => resolveAction(functions, r)"
      ></TableList>
    </Popover>

    <Popover ref="viewTemplatePopover">
      <Editor v-model="selectedTemplate.message" class="h-full" readonly>
        <template #toolbar>
          <span class="ql-formats">
            <p class="text-sm">{{ selectedTemplate.title }}</p>
          </span>
        </template>
      </Editor>
    </Popover>

    <Popover ref="updateTemplatePopover">
      <div class="mb-2 flex justify-end">
        <Button class="text-sm" size="small" @click="saveEditedMessageTemplate">
          <i class="pi pi-save text-sm"></i>
          <span>save</span>
        </Button>
      </div>
      <Editor v-model="selectedTemplate.message" class="h-full w-[600px]">
        <template #toolbar>
          <div class="ql-formats flex items-center gap-2">
            <Button v-tooltip.bottom="'bold'" class="ql-bold"></Button>
            <Button v-tooltip.bottom="'italic'" class="ql-italic"></Button>
            <Button
              v-tooltip.bottom="'underline'"
              class="ql-underline"
            ></Button>
          </div>
        </template>
      </Editor>
    </Popover>
  </template>
</template>

<script setup lang="ts">
import { ref, inject, onMounted, watch, computed } from "vue";
import axios from "@/services/axios";
import FileUploader from "@/reusables/components/FileUploader.vue"
import TableList from "@/reusables/components/TableList.vue";
import { messaging_templates_cols } from "@/schema/cols/rsp/columns"
import { MESSAGING_API } from "@/api_config";
import { resolveAction } from "@/schema/cols/functions";
import upFile from "@/services/upload_file"
import Editor from "@/reusables/components/Editor.vue";
import { SelectChangeEvent } from "primevue";
const props = defineProps<{
    visible?: boolean;
}>()

const model = defineModel();
const alert: any = inject("alert");
const toast: any = inject("toast");

const currentEditorModel = ref("");
const currentEditorTitle = ref("");
const currentMessageModel = ref<any>({
  receipients: [],
  mode: [],
  files: [],
});
const resetAttachments = ref(false);

const selectedPlaceholder = ref(null);
const groupedCities = ref([]);
const currentEditorRef = ref();
// const editorInstance = ref();
const editorKey = ref(0);
const templates = ref();
const viewTemplatePopover = ref();
const updateTemplatePopover = ref();

const panelTemplates = (event: any) => {
  templates.value.toggle(event);
};

const selectedPurpose = ref<{
  detailsid: number;
  placeholder?: string;
}>({
  detailsid: 0,
  placeholder: "Select Recipients",
});

// watch(currentEditorRef, ()=> {
//   console.log('dkdkfsadf', currentEditorRef)
//   if (currentEditorRef.value) {
//     editorInstance.value = currentEditorRef.value.editor
//   }
// })

const listOptions = ref({
  purpose: [],
  receipients: [],
  placeholders: [
    { key: "@Applicant Name" },
    { key: "@Position" },
    { key: "@Department" },
  ],
});

const reflectPlaceholderAndOptions = async () => {
  console.log(selectedPurpose.value.detailsid);
  currentMessageModel.value.receipients = [];
  try {
    await getMessageTemplates();

    const optionsResponse = await axios.get(MESSAGING_API, {
      params: {
        method: "getReceipients",
        detailsid: selectedPurpose.value.detailsid,
      },
    });
    listOptions.value.receipients = optionsResponse.data.output.applicants;
    listOptions.value.placeholders = optionsResponse.data.output.placeholders;
  } catch (e: any) {
    console.error("reflectPlaceholderAndOptions axios error", e);
  }
};

const selectedTemplate = ref();
const functions = {
  viewSelectedTemplate: (d: any) => {
    selectedTemplate.value = d.data.obj;
    viewTemplatePopover.value.toggle(d.data.event);
  },
  useSelectedTemplate: (template: any) => {
    currentEditorTitle.value = template.title;
    currentEditorModel.value = template.message;
  },
  updateSelectedTemplate: (d: any) => {
    selectedTemplate.value = d.data.obj;
    updateTemplatePopover.value.toggle(d.data.event);
  },
};

const saveEditedMessageTemplate = async () => {
  const confirmUpdateTemplate = await alert.value.dialog({
    message: "Confirm and save changes to template?",
  });

  if (confirmUpdateTemplate) {
    try {
      const updateTemplateResponse = await axios.post(MESSAGING_API, {
        method: "saveEditedMessageTemplate",
        template: selectedTemplate.value,
      });
      if (updateTemplateResponse.data.output.affected_rows == 1) {
        toast.add({
          severity: "success",
          summary: "Success",
          detail: "Successfully updated template message.",
          life: 3000,
        });
        await getMessageTemplates();
      }
    } catch (e: any) {
      console.error("saveEditedMessageTemplate axios error", e);
    }
  }
};

const saveCurrentMessageAsTemplate = async () => {
  if (selectedPurpose.value.detailsid === 0) {
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "Please select message purpose.",
      life: 3000,
    });
    return;
  }

  if (currentEditorTitle.value == "") {
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "Message template has no title",
      life: 3000,
    });
    return;
  }

  const confirmInsertTemplate = await alert.value.dialog({
    message: "Save message as template?",
  });

  if (confirmInsertTemplate) {
    try {
      const insertTemplateResponse = await axios.post(MESSAGING_API, {
        method: "saveCurrentMessageAsTemplate",
        title: currentEditorTitle.value,
        message: currentEditorModel.value,
        detailsid: selectedPurpose.value.detailsid,
      });
      if (insertTemplateResponse.data.output.affected_rows == 1) {
        toast.add({
          severity: "success",
          summary: "Success",
          detail: "Successfully saved message template.",
          life: 3000,
        });
        await getMessageTemplates();
      }
    } catch (e: any) {
      console.error("saveCurrentMessageAsTemplate axios error", e);
    }
  }
};

const sendMessage = async () => {
  if (currentMessageModel.value.mode.length == 0) {
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "Please select mode of communication.",
      life: 3000,
    });
    return;
  }

  if (currentMessageModel.value.receipients.length == 0) {
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "Please select at least one applicant to receive message.",
      life: 3000,
    });
    return;
  }

  const confirmSendMessage = await alert.value.dialog({
    message:
      "Confirm and send your message to designated applicants? (and files if any).",
  });

  if (confirmSendMessage) {
    try {
      let uploadedFiles: any = [];
         const MessageModel = JSON.parse(JSON.stringify(currentMessageModel.value)); 


      if (currentMessageModel.value.files.length != 0) {
        let userIds = currentMessageModel.value.receipients.map((x: any) => {
          return x.appid;
        });

        const uploadResponse = await upFile(currentMessageModel.value.files, {
          path: `rsp\\message_file_attachment\\`,
          receipients: userIds,
          unique: true,
        });

        uploadedFiles = uploadResponse.data.output;
    
        uploadedFiles.forEach((x: any) => {
          MessageModel.receipients.forEach((y: any) => {
            if (x.appid == y.appid) {
              y.uploaded_files.push(x);
            }
          });
        });
      }

      const sendMessageResponse = await axios.post(MESSAGING_API, {
        method: "sendMessage",
        detailsid: selectedPurpose.value.detailsid,
        title: currentEditorTitle.value,
        message: currentEditorModel.value,
        message_details: MessageModel,
      });

      if (sendMessageResponse.data.output === true) {
        toast.add({
          severity: "success",
          summary: "Success",
          detail: "Successfully sent messages to recipients.",
          life: 3000,
        });

        currentEditorTitle.value = "";
        currentEditorModel.value = "";
        currentMessageModel.value.receipients = [];
        currentMessageModel.value.files = [];
        resetAttachments.value = true;
        currentMessageModel.value.mode = [];
        selectedPurpose.value.detailsid = 0;

        setTimeout(() => {
          resetAttachments.value = false;
        }, 100);

        model.value = false;
      }
    } catch (e: any) {
      console.error("sendMessage axios error", e);
    }
  }
};

const messagingTemplates = ref([]);
const getMessageTemplates = async () => {
  try {
    const templatesResponse = await axios.get(MESSAGING_API, {
      params: {
        method: "getMessageTemplates",
        detailsid: selectedPurpose.value.detailsid,
      },
    });
    messagingTemplates.value = templatesResponse.data.output;
  } catch (e: any) {
    console.error("getMessageTemplates axios error", e);
  }
};

const getMessagingPurposes = async () => {
  try {
    const purposesResponse = await axios.get(MESSAGING_API, {
      params: { method: "getMessagingPurposes" },
    });
    groupedCities.value = purposesResponse.data.output;
  } catch (e: any) {}
};

const addPlaceholder = (selected: SelectChangeEvent) => {
  const editor   = currentEditorRef.value.editor;
  if (!editor) {
    console.error("Current Editor is not initialized")
    return
  }

  editor.editing.view.focus();
  

  const ckEditor = currentEditorRef.value.editor as import('@ckeditor/ckeditor5-core').Editor;
  ckEditor.model.change((writer) => {
    const selection = editor.model.document.selection;
    let position = selection.getFirstPosition();

    if (!position) {
      console.log('213')
      const root = editor.model.document.getRoot();
      position = writer.createPositionAt(root, 0);
    }

    writer.insertText(selected.value, position);

    const newPosition = writer.createPositionAt(
      position.parent,
      position.offset + selected.value.length
    );
    writer.setSelection(newPosition);
  });

  editor.editing.view.focus();
};

onMounted(async () => {
  await getMessagingPurposes();
});
</script>
