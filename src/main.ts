import "@fontsource-variable/inter";
import "@fontsource/aboreto";
import '@fontsource/rammetto-one';
import '@fontsource/righteous';
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import './style.css'
import 'primeicons/primeicons.css'

import router from '@/router/index.ts'
import App from './App.vue'

//Primevue imports are done manually for now until auto-import-resolver primevue is resolved.
import Avatar from 'primevue/avatar';
import Accordion  from 'primevue/accordion';
import AccordionPanel from 'primevue/accordionpanel';
import AccordionHeader from 'primevue/accordionheader';
import AccordionContent from 'primevue/accordioncontent';
import Badge from 'primevue/badge';
import BlockUI from 'primevue/blockui';
import Breadcrumb from 'primevue/breadcrumb';
import Button from 'primevue/button';
import Card from 'primevue/card';
import Chart from 'primevue/chart';
import Chip from 'primevue/chip';
import Checkbox from 'primevue/checkbox';
import Column from 'primevue/column';
import ColorPicker from "primevue/colorpicker";
import { useConfirm } from "primevue/useconfirm";
import CKEditor from '@ckeditor/ckeditor5-vue';

import ConfirmDialog from 'primevue/confirmdialog';
import ConfirmationService from 'primevue/confirmationservice';
import DataTable from 'primevue/datatable';
import DatePicker from 'primevue/datepicker';
import Dialog from 'primevue/dialog';
import Divider from 'primevue/divider';
import Drawer from 'primevue/drawer';
import Editor from 'primevue/editor';
import Fieldset from 'primevue/fieldset';
import FileUpload from 'primevue/fileupload';
import FloatLabel from 'primevue/floatlabel';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import InputNumber from 'primevue/inputnumber';
import InputText from 'primevue/inputtext';
import Knob from 'primevue/knob';
import Listbox from 'primevue/listbox';
import MultiSelect from "primevue/multiselect";
import Menu from 'primevue/menu';
import Menubar from "primevue/menubar";
import Message from 'primevue/message';
import OrderList from "primevue/orderlist";
import Password from 'primevue/password';
import Panel from 'primevue/panel';
import PanelMenu from "primevue/panelmenu";
import Popover from 'primevue/popover';
import ProgressBar from 'primevue/progressbar';
import ProgressSpinner from 'primevue/progressspinner';
import RadioButton from 'primevue/radiobutton';
import Select from 'primevue/select';
import SpeedDial from "primevue/speeddial";
import Skeleton from "primevue/skeleton";
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import Tag from 'primevue/tag';
import Textarea from 'primevue/textarea';
import TieredMenu from "primevue/tieredmenu";
import Toast from 'primevue/toast'
import ToastService from 'primevue/toastservice';
import ToggleButton from 'primevue/togglebutton';
import ToggleSwitch from 'primevue/toggleswitch';
import Tooltip from 'primevue/tooltip';

import VueSignaturePad from "vue-signature-pad";

// console.log("🚀 ~ ck:", CKEditor)
// import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

const pinia = createPinia()
const app = createApp(App)

//~-\
interface PrimeVueOptions{
    ripple: boolean,
    theme:{
        preset: any,
        options:{
            cssLayer:{
                name: string,
                order: string
            }
            darkModeSelector: string
        }
    },
    pt: any
}
//-~\

const primeVue: any = PrimeVue
const primeVueOptions: PrimeVueOptions = {
    ripple: true,
    theme:{
        preset: Aura,
        options:{
            cssLayer: {
                name: "primevue",
                order: "tailwind-base, primevue, tailwind-utilities",
            },
            darkModeSelector: '.dark'
        }
    },
    pt:{
        dialog:{
            root:{class:'border-none m-3'},
            header:{class:'p-2 px-5 mb-5 rounded-t-lg border-none bg-teal-950 text-white gap-1'},
            mask:{class:'backdrop-blur-sm'},
            title:{class:' font-normal text-base'},
            pcMaximizeButton: {
                root: {
                    class: 'text-white hover:text-black ',
                },
            },
            pcCloseButton: {
                root: {
                    class: 'text-white hover:text-black ',
                },
            },
        }
    }
}



const toastService: any = ToastService
const confirmationService: any = ConfirmationService

app.use(VueSignaturePad)
app.use(primeVue, primeVueOptions)
app.use(pinia)

app.use(router)
app.use(toastService);
app.use(confirmationService);
// app.use(CKEditor);

app.component('Accordion', Accordion);
app.component('AccordionPanel', AccordionPanel);
app.component('AccordionHeader', AccordionHeader);
app.component('AccordionContent', AccordionContent);
app.component('Avatar', Avatar);
app.component('Badge', Badge);
app.component('BlockUI', BlockUI);
app.component('Breadcrumb', Breadcrumb);
app.component('Button', Button);
app.component('Card', Card);
app.component('Chart', Chart);
app.component('Chip', Chip);
app.component('Checkbox', Checkbox);
app.component('Column', Column);
app.component('ColorPicker', ColorPicker);
app.component('ConfirmDialog', ConfirmDialog);
app.component('DataTable', DataTable);
app.component('DatePicker', DatePicker);
app.component('Dialog', Dialog);
app.component('Divider', Divider);
app.component('Drawer', Drawer);
app.component('Editor', Editor);
app.component('Fieldset', Fieldset);
app.component('FileUpload', FileUpload);
app.component('FloatLabel', FloatLabel);
app.component('IconField', IconField);
app.component('InputIcon', InputIcon);
app.component('InputNumber', InputNumber);
app.component('InputText', InputText);
app.component('Knob', Knob);
app.component('Listbox', Listbox);
app.component('Menu', Menu);
app.component('Message', Message);
app.component('Menubar', Menubar);
app.component('MultiSelect', MultiSelect);
app.component('Password', Password);
app.component('Panel', Panel);
app.component('PanelMenu', PanelMenu);
app.component('Popover', Popover);
app.component('ProgressBar', ProgressBar);
app.component('ProgressSpinner', ProgressSpinner);
app.component('OrderList', OrderList);
app.component('RadioButton', RadioButton);
app.component('Select', Select);
app.component('SpeedDial', SpeedDial);
app.component('Skeleton', Skeleton);
app.component('Tabs', Tabs);
app.component('TabList', TabList);
app.component('Tab', Tab);
app.component('TabPanels', TabPanels);
app.component('TabPanel', TabPanel);
app.component('Tag', Tag);
app.component('Textarea', Textarea);
app.component('TieredMenu', TieredMenu);
app.component('Toast', Toast);
app.component('ToggleButton', ToggleButton);
app.component('ToggleSwitch', ToggleSwitch);

app.directive('tooltip', Tooltip);


try {
    // Load the font and wait for it to be ready
    await document.fonts.load('1rem "Inter Variable"'); // Adjust the size and name as necessary
    app.mount('#app')  // Show your content once the font is loaded
} catch (error) {
    console.error('Error loading font:', error);
}


