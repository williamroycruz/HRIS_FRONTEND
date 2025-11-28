<template>
  <div class="main-container">
    <!-- Header -->
    <h2 v-if="props.header" class="editor-title block ml-1 mb-1 font-semibold font-large text-black dark:text-gray-200">
      {{ props.header }}
    </h2>

    <!-- Skeleton Loader -->
    <div v-if="props.loading" class="skeleton-editor space-y-2 rounded-lg p-4 border border-gray-200 animate-pulse">
      <div class="h-10 bg-gray-300 rounded w-3/4"></div>
      <!-- Toolbar mock -->
      <div class="h-64 bg-gray-100 rounded mt-2"></div>
      <!-- Editor body mock -->
      <div class="h-20 bg-gray-100 rounded mt-2"></div>
      <!-- Minimap/sidebar mock -->
    </div>

    <!-- CKEditor -->
    <div v-if="!props.loading"
      class="editor-container editor-container_document-editor editor-container_include-minimap editor-container_include-style editor-container_include-fullscreen rounded-lg"
      ref="editorContainerElement">
      <div class="editor-container__toolbar" ref="editorToolbarElement"></div>
      <div class="editor-container__minimap-wrapper">
        <div class="editor-container__editor-wrapper">
          <div class="editor-container__editor">
            <div ref="editorElement" v-if="editor && config">
              <Ckeditor
                :editor="editor"
                :config="config"
                @ready="onReady"
                v-bind="$attrs"
              />
            </div>
          </div>
        </div>
        <div v-show="props.minimap" class="editor-container__sidebar editor-container__sidebar_minimap"
          ref="editorMinimapElement"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, useTemplateRef } from "vue";
import { Ckeditor } from "@ckeditor/ckeditor5-vue";

import {
  DecoupledEditor,
  Autosave,
  Essentials,
  Paragraph,
  ImageUtils,
  ImageEditing,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Code,
  Subscript,
  Superscript,
  FontBackgroundColor,
  FontColor,
  FontFamily,
  FontSize,
  Highlight,
  List,
  ListProperties,
  TodoList,
  Title,
  TextPartLanguage,
  Heading,
  Link,
  AutoLink,
  BlockQuote,
  HorizontalLine,
  CodeBlock,
  Indent,
  IndentBlock,
  Alignment,
  Table,
  TableToolbar,
  PlainTableOutput,
  TableCaption,
  ShowBlocks,
  GeneralHtmlSupport,
  HtmlComment,
  Fullscreen,
  Autoformat,
  TextTransformation,
  ImageInline,
  ImageToolbar,
  ImageBlock,
  ImageUpload,
  CloudServices,
  ImageInsertViaUrl,
  AutoImage,
  ImageStyle,
  Style,
  LinkImage,
  ImageCaption,
  ImageTextAlternative,
  Minimap,
  BalloonToolbar,
  BlockToolbar,
} from "ckeditor5";

import "ckeditor5/ckeditor5.css";
import { EditorConfig } from "~/@ckeditor/ckeditor5-core/src/editor/editorconfig";
import { ExtractEditorType } from "~/@ckeditor/ckeditor5-vue/dist/types";

const props = defineProps({
  header: { type: String, default: null },
  placeholder: { type: String, default: 'Enter message here........' },
  loading: { type: Boolean, default: false },
  minimap: { type: Boolean, default: false },
  zoom: { type: Number, default: 1 },
});



const emit = defineEmits(["update:loading"]);

const editorToolbar = useTemplateRef("editorToolbarElement");
const editorMinimap = useTemplateRef("editorMinimapElement");
const editorElement = useTemplateRef("editorElement");

const editor = DecoupledEditor;
const exposeMe = ref<any>(null);
defineExpose({
  editor: exposeMe
})

const LICENSE_KEY = "GPL"; // or <YOUR_LICENSE_KEY>.

const config = computed<EditorConfig | null>(() => {
  if (!editorMinimap.value) {
    return null;
  }

  return {
    toolbar: {
      items: [
        "undo",
        "redo",
        "|",
        // 'showBlocks',
        // 'textPartLanguage',
        // "fullscreen",
        "|",
        // 'heading',
        // 'style',
        // '|',
        "fontSize",
        "fontFamily",
        "fontColor",
        'fontBackgroundColor',
        "|",
        "bold",
        "italic",
        "underline",
        'strikethrough',
        // 'subscript',
        // 'superscript',
        // 'code',
        "|",
        "horizontalLine",
        // "link",
        // "insertTable",
        // "highlight",
        // 'blockQuote',
        // 'codeBlock',
        // '|',
        "alignment",
        "|",
        "bulletedList",
        "numberedList",
        'todoList',
        "outdent",
        "indent",
      ],
      shouldNotGroupWhenFull: false,
    },
    plugins: [
      Alignment,
      Autoformat,
      AutoImage,
      AutoLink,
      Autosave,
      BalloonToolbar,
      BlockQuote,
      BlockToolbar,
      Bold,
      CloudServices,
      Code,
      CodeBlock,
      Essentials,
      FontBackgroundColor,
      FontColor,
      FontFamily,
      FontSize,
      Fullscreen,
      GeneralHtmlSupport,
      Heading,
      Highlight,
      HorizontalLine,
      HtmlComment,
      ImageBlock,
      ImageCaption,
      ImageEditing,
      ImageInline,
      ImageInsertViaUrl,
      ImageStyle,
      ImageTextAlternative,
      ImageToolbar,
      ImageUpload,
      ImageUtils,
      Indent,
      IndentBlock,
      Italic,
      Link,
      LinkImage,
      List,
      ListProperties,
      TodoList,
      Minimap,
      Paragraph,
      PlainTableOutput,
      ShowBlocks,
      Strikethrough,
      Style,
      Subscript,
      Superscript,
      Table,
      TableCaption,
      TableToolbar,
      TextPartLanguage,
      TextTransformation,
      // Title,
      TodoList,
      Underline,
    ],
    balloonToolbar: [
      "bold",
      "italic",
      "|",
      "link",
      "|",
      "bulletedList",
      "numberedList",
    ],
    blockToolbar: [
      "fontSize",
      "fontColor",
      "fontBackgroundColor",
      "|",
      "bold",
      "italic",
      "|",
      "link",
      "insertTable",
      "|",
      "bulletedList",
      "numberedList",
      "outdent",
      "indent",
    ],
    fontFamily: {
      supportAllValues: true,
    },
    fontSize: {
      options: [10, 12, 14, "default", 18, 20, 22],
      supportAllValues: true,
    },
    fullscreen: {
      onEnterCallback: (container) =>
        container.classList.add(
          "editor-container",
          "editor-container_document-editor",
          "editor-container_include-minimap",
          "editor-container_include-style",
          "editor-container_include-fullscreen",
          "main-container"
        ),
    },
    heading: {
      options: [
        {
          model: "paragraph",
          title: "Paragraph",
          class: "ck-heading_paragraph",
        },
        {
          model: "heading1",
          view: "h1",
          title: "Heading 1",
          class: "ck-heading_heading1",
        },
        {
          model: "heading2",
          view: "h2",
          title: "Heading 2",
          class: "ck-heading_heading2",
        },
        {
          model: "heading3",
          view: "h3",
          title: "Heading 3",
          class: "ck-heading_heading3",
        },
        {
          model: "heading4",
          view: "h4",
          title: "Heading 4",
          class: "ck-heading_heading4",
        },
        {
          model: "heading5",
          view: "h5",
          title: "Heading 5",
          class: "ck-heading_heading5",
        },
        {
          model: "heading6",
          view: "h6",
          title: "Heading 6",
          class: "ck-heading_heading6",
        },
      ],
    },
    htmlSupport: {
      allow: [
        {
          name: /^.*$/,
          styles: true,
          attributes: true,
          classes: true,
        },
      ],
    },
    image: {
      toolbar: [
        "toggleImageCaption",
        "imageTextAlternative",
        "|",
        "imageStyle:inline",
        "imageStyle:wrapText",
        "imageStyle:breakText",
      ],
    },
    initialData: "",

    licenseKey: LICENSE_KEY,
    link: {
      addTargetToExternalLinks: true,
      defaultProtocol: "https://",
      decorators: {
        toggleDownloadable: {
          mode: "manual",
          label: "Downloadable",
          attributes: {
            download: "file",
          },
        },
      },
    },
    minimap: {
      container: editorMinimap.value,
      extraClasses:
        "editor-container_include-minimap ck-minimap__iframe-content",
    },
    placeholder: props.placeholder,
    style: {
      definitions: [
        {
          name: "Article category",
          element: "h3",
          classes: ["category"],
        },
        {
          name: "Title",
          element: "h2",
          classes: ["document-title"],
        },
        {
          name: "Subtitle",
          element: "h3",
          classes: ["document-subtitle"],
        },
        {
          name: "Info box",
          element: "p",
          classes: ["info-box"],
        },
        {
          name: "CTA Link Primary",
          element: "a",
          classes: ["button", "button--green"],
        },
        {
          name: "CTA Link Secondary",
          element: "a",
          classes: ["button", "button--black"],
        },
        {
          name: "Marker",
          element: "span",
          classes: ["marker"],
        },
        {
          name: "Spoiler",
          element: "span",
          classes: ["spoiler"],
        },
      ],
    },
    table: {
      contentToolbar: ["tableColumn", "tableRow", "mergeTableCells"],
    },
  };
});

onMounted(() => { });

const onReady = (editorInstance: { ui: { view: {toolbar: {element: any}}}} ) => {
  exposeMe.value = editorInstance
  const setZoom = () => {
    if (!editorElement.value) return;
    editorElement.value.style.transform = `scale(${props.zoom})`;
    editorElement.value.style.transformOrigin = "top left";
    editorElement.value.style.width = `${100 / props.zoom}%`;
  };

  if (!editorToolbar.value) return;

  [...editorToolbar.value.children].forEach((child) => child.remove());
  editorToolbar.value.appendChild(editorInstance.ui.view.toolbar.element);



  emit("update:loading", false);

  // setZoom()
  if (!editorElement.value) return;
  // editorElement.value.addEventListener("wheel", (e) => {
  //   if (e.ctrlKey) {
  //     e.preventDefault();
  //     // props.zoom =
  //     //   e.deltaY < 0
  //     //     ? Math.min(3, props.zoom + 0.1)
  //     //     : Math.max(0.5, props.zoom - 0.1);
  //     setZoom();
  //   }
  // });
};
</script>

<style scoped>
.ck-editor__editable_inline {
  padding-left: 2rem !important;
  padding-right: 2rem !important;
  padding-top: .2rem !important;
  padding-bottom: .2rem !important;
}

/* Optional: Also add some vertical spacing for a nicer layout */
/* .ck-editor__editable_inline {
  padding-top: .2rem !important;
  padding-bottom: .2rem !important;
}  */

/* .editor-title {
  font-family: "Lato", sans-serif;
} */

.skeleton-editor div {
  background-color: #e5e7eb;
  /* Tailwind gray-200 fallback */
}
</style>
