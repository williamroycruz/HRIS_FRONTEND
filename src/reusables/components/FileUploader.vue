<template>
  <FileUpload
    name="files[]"
    ref="fileUpload"
    customUpload
    @select="handleUploaderMethod($event, props.showupload)"
    @uploader="customBase64Uploader"
    :multiple="true"
    :maxFileSize="10000000"
  >
    <template
      #header="{ chooseCallback, uploadCallback, clearCallback, files }"
    >
      <div class="flex flex-wrap items-center flex-1 gap-4">
        <div class="flex flex-1 justify-between">
          <div class="flex gap-2">
            <Button
              @click="chooseCallback()"
              icon="pi pi-images"
              rounded
              outlined
              severity="secondary"
            ></Button>
            <Button
              v-if="props.showupload"
              @click="uploadEvent(uploadCallback)"
              icon="pi pi-cloud-upload"
              rounded
              outlined
              severity="success"
              :disabled="!files || files.length === 0"
            ></Button>
            <Button
              @click="
                clearCallback();
                emitResetState();
              "
              icon="pi pi-times"
              rounded
              outlined
              severity="danger"
              :disabled="!files || files.length === 0"
            ></Button>
          </div>
          <div>
            <!-- <span class="whitespace-nowrap text-sm">{{ totalSize }}B / 1 MB</span> -->
            {{ totalFiles }} File{{ totalFiles > 1 ? "s" : "" }} Selected
          </div>
        </div>

        <div class="w-full flex flex-col">
          <ProgressBar
            :value="totalSizePercent"
            :showValue="true"
            class="h-4 w-full"
            >
            {{ totalSizePercent.toFixed(2) }}
          </ProgressBar>
          <div class="text-[10px] text-gray-700 mt-1 text-right">
            {{ (totalSize / 1048576).toFixed(2) }} MB / 150 MB
          </div>
        </div>
      </div>
    </template>

    <template
      #content="{
        files,
        uploadedFiles,
        removeUploadedFileCallback,
        removeFileCallback,
      }"
    >
      <!-- {{ files }} -->
      <div class="flex flex-col gap-8 pt-4">
        <div v-if="files.length > 0">
          <!-- <h5>Pending</h5> -->
          <div class="grid grid-cols-5 gap-4">
            <div
              v-for="(file, index) of files"
              :key="file.name + file.type + file.size"
              class="flex flex-col items-center justify-center border border-gray-200 rounded-lg p-2 bg-white shadow-sm text-center h-[150px]"
            >
              <!-- <Button 
                                    class=""
                                    icon="pi pi-times" 
                                    @click="onRemoveTemplatingFile(file, removeFileCallback, index)"
                                    outlined rounded severity="danger" 
                                /> -->
              <div
                class="flex items-center justify-center w-12 h-12 rounded-md bg-gray-50 mb-2 overflow-hidden"
              >
                <img
                  role="presentation"
                  :alt="file.name"
                  :src="fileImageObjectUrl(file)"
                  class="object-contain w-10 h-10"
                />
              </div>
              <span
                class="font-medium text-gray-800 text-xs truncate w-[90px]"
                :title="file.name"
              >
                {{ file.name }}
              </span>
              <div class="text-xs text-gray-500 mt-1">
                {{ formatSize(file.size) }}
              </div>
              <!-- <Badge value="Pending" severity="warn" /> -->
              <!-- <Button 
                                    icon="pi pi-times" 
                                    @click="onRemoveTemplatingFile(file, removeFileCallback, index)"
                                    outlined rounded severity="danger" 
                                /> -->
              <Button
                icon="pi pi-times"
                @click="onRemoveTemplatingFile(file, removeFileCallback, index)"
                outlined
                rounded
                severity="danger"
                size="small"
                class="w-6 h-6 flex items-center justify-center hover:bg-[#c1121f] hover:text-white mt-2"
              />
            </div>
          </div>
        </div>

        <div v-if="uploadedFiles.length < 0">
          <h5>Completed</h5>
          <div class="flex flex-wrap gap-4">
            <div
              v-for="(file, index) of uploadedFiles"
              :key="file.name + file.type + file.size"
              class="p-8 rounded-border flex flex-col border border-surface items-center gap-4"
            >
              <div>
                <img
                  role="presentation"
                  :alt="file.name"
                  :src="fileImageObjectUrl(file)"
                  width="75"
                  height="75"
                />
              </div>
              <span
                class="font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden"
                >{{ file.name }}</span
              >
              <div>{{ formatSize(file.size) }}</div>
              <Badge value="Completed" class="mt-4" severity="success" />
              <Button
                icon="pi pi-times"
                @click="removeUploadedFileCallback(index)"
                outlined
                rounded
                severity="danger"
              />
            </div>
          </div>
        </div>
      </div>
    </template>

    <template #empty>
      <div class="flex items-center justify-center flex-col">
        <i
          class="pi pi-cloud-upload !border-2 !rounded-full !p-8 !text-4xl !text-muted-color"
        />
        <span class="text-sm mt-2">{{
          props.placeholder ?? "Drag and drop files to here to upload."
        }}</span>
      </div>
    </template>
  </FileUpload>
</template>
<script setup lang="ts">
import { ref, watch, inject, onMounted } from "vue";
import { usePrimeVue } from "primevue/config";
import { fileImageObjectUrl } from "@/reusables/functions";

const toast: any = inject("toast");

const $primevue = usePrimeVue();
const props = defineProps<{
  placeholder?: string;
  showupload?: boolean;
  resetStates?: boolean;
  max?: number;
}>();

const fileUpload = ref();

const emit = defineEmits(["retrieveSelected", "resetFiles"]);

const formatSize = (bytes: any) => {
  const k = 1024;
  const dm = 3;
  const sizes = $primevue.config.locale?.fileSizeTypes;

  if (bytes === 0) {
    return `0 ${sizes![0]}`;
  }

  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const formattedSize = parseFloat((bytes / Math.pow(k, i)).toFixed(dm));

  return `${formattedSize} ${sizes![i]}`;
};

// const files = ref([])
// const totalSize = ref(0)
// const totalSizePercent = ref(0)

// const onRemoveTemplatingFile = (file: any, removeFileCallback: any, index: any) =>{
//     removeFileCallback(index);
//     totalSize.value -= parseInt(formatSize(file.size));
//     totalSizePercent.value = totalSize.value / 10;
// }

// const onClearTemplatingUpload = (clear: any) =>{
//     clear();
//     totalSize.value = 0;
//     totalSizePercent.value = 0
// }

// const onSelectedFiles = async (event: any) => {
//     console.log(event)
//     files.value = event.files;
//     files.value.forEach((file: any)=>{
//         totalSize.value += parseInt(formatSize(file.size))
//     })
// }

const files = ref([]);
const totalFiles = ref(0);
const totalSize = ref(0);
const totalSizePercent = ref(0);
const maxSize = 150 * 1024 * 1024; // MB in bytes ; change first value to set the MB size
// const maxSize = 1000
const allowedExtensions = [
  "pdf",
  "doc",
  "docx",
  "png",
  "jpg",
  "jpeg",
  "csv",
  "txt",
  "ppt",
  "pptx",
];

const onSelectedFiles = async (event: any) => {
  // console.log("onSelectedFiles: ", event)
  // files.value = event.files
  // totalSize.value = 0
  // files.value.forEach((file: any) => {
  //     totalSize.value += file.size
  //     console.log("🚀 ~ onSelectedFiles ~ totalSize.value:", totalSize.value)
  // })
  // totalFiles.value = files.value.length

  // totalSizePercent.value = Math.min((totalSize.value / maxSize) * 100, 100)
  // console.log("🚀 ~ onSelectedFiles ~ totalSizePercent:", totalSizePercent.value)

  // if (totalSize.value > maxSize) {
  //     toast.add({
  //     severity: 'error',
  //     summary: 'Error',
  //     detail: `Total file size exceeds the limit of ${formatSize(maxSize)}.`,
  //     life: 3000,
  //     })
  //     fileUpload.value.clear()
  //     emitResetState()
  // }

  const selectedFiles = event.files || [];

  const validFiles = selectedFiles.filter((file: File) => {
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!allowedExtensions.includes(ext)) {
      toast.add({
        severity: "error",
        summary: "Invalid File Type",
        detail: `${file.name} rejected.`,
        life: 4000,
      });
      return false;
    }
    return true;
  });

  fileUpload.value.files = validFiles;

  // Update local state
  files.value = validFiles;
  totalFiles.value = validFiles.length;
  totalSize.value = validFiles.reduce(
    (acc: number, f: File) => acc + f.size,
    0
  );
  totalSizePercent.value = Math.min((totalSize.value / maxSize) * 100, 100);

  // Size validation
  if (totalSize.value > maxSize) {
    toast.add({
      severity: "error",
      summary: "Error",
      detail: `Total file size exceeds ${formatSize(maxSize)}.`,
      life: 3000,
    });
    fileUpload.value.clear();
    emitResetState();
  }
};

const onRemoveTemplatingFile = (
  file: any,
  removeFileCallback: any,
  index: any
) => {
  removeFileCallback(index);
  totalSize.value -= file.size;
  totalSizePercent.value = Math.min((totalSize.value / maxSize) * 100, 100);
};

const onClearTemplatingUpload = (clear: any) => {
  clear();
  totalSize.value = 0;
  totalSizePercent.value = 0;
};

const handleUploaderMethod = async (event: any, showupload: boolean) => {
  await onSelectedFiles(event);

  if (!showupload) emitOnSelect(event.files);

  if (props.max) {
    if (event.files.length > props.max) {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: `Number of selected files exceeds limit. (${props.max})`,
        life: 3000,
      });
      fileUpload.value.clear();
      emitResetState();
    } else {
    }
  }
};

const customBase64Uploader = async (files: any) => {
  console.log("customBase64Uploader");
  console.log(files);
};

watch(
  () => props.resetStates,
  async (newResetTrigger, oldResetTrigger) => {
    console.log("resetState triggered", newResetTrigger, oldResetTrigger);
    console.log(newResetTrigger);
    if (newResetTrigger) {
      fileUpload.value.clear();
      emitResetState();
    }
  }
);

const emitOnSelect = async (newFiles: any) => {
  files.value = newFiles;
  //   console.log("🚀 ~ emitOnSelect ~ newFiles:", newFiles)
  emit("retrieveSelected", newFiles);
};

const emitResetState = () => {
  console.log("trigger emit resetFiles");
  files.value = [];
  totalSize.value = 0;
  totalFiles.value = 0;
  totalSizePercent.value = 0;
  // console.log("🚀 ~ emitResetState ~ Canceled Files:", files)
};

const uploadEvent = (callback: any) => {
  totalSizePercent.value = totalSize.value / 10;
  // console.log("🚀 ~ uploadEvent ~ totalSizePercent.value:", totalSizePercent.value)
  callback();
};

const onTemplatedUpload = () => {
  console.log("uploaded");
};

onMounted(() => {
  console.log("file onmoundre");
  fileUpload.value.clear();
});
</script>
