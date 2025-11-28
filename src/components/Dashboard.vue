<template>
  <div id="dashboard" class="flex flex-col justify-between h-full w-full relative">
    <!--Main structure-->
    <div class="sticky top-0 z-20">
      <NavigationBar />
    </div>

    <div class="w-full h-full">
      <div class="h-full p-2">
        <Card class="shadow-lg bg-[#FFFFFF40] backdrop-blur-sm" :pt="{root:{class:'h-full'},body:{class:'h-full'}, content:{class:'h-full'},contentcontainer:{class:'h-full'},header:{class:'p-2'}}">
          <template #header>
            <div class="flex items-center justify-between">
              <BreadCrumb />
              <div class="flex items-center gap-1">
                <Button 
                  @mouseenter="isHovered = true" 
                  @mouseleave="isHovered = false" 
                  @click="displayMessaging()" 
                  severity="secondary" 
                  class="p-1"
                  :icon="isHovered ? 'pi pi-inbox' : 'pi pi-envelope'"
                  text
                >
                </Button>
                <Button icon="pi pi-chart-pie" class="p-1"  severity="secondary" text  @click="displayParamsPanel()"></Button>
                <!-- <Button
                  class="p-1"
                  :icon="utilities.panel.layout === 'horizontal' ? 'pi pi-arrows-h' : 'pi pi-arrows-v'"
                  severity="secondary"
                  v-if="utilities.panel.visible"
                  @click="changeLayoutParamsPanel()"
                  text
                ></Button> -->
              </div>
            </div>
          </template>
          <template #content>
 
            <div class="flex w-full h-full overflow-y-auto gap-3" >
                <div class="p-3 h-full" :class="utilities.panel.visible ? 'w-4/12' : 'hidden'">
                  <ParametersPanel class="h-full"/>
                </div>
                <div :class="utilities.panel.visible ? 'w-8/12 ' : 'w-full'">
                  <RouterView v-if="route.name != 'Dashboard'" class="p-3 bg-[#FFFFFFE6] max-h-[695px] overflow-y-auto rounded-lg"></RouterView>
                  <template v-else>
                    <HomePage :visible="utilities.panel.visible"></HomePage>
                  </template>
                </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
      
    <div>
      <Footer />
    </div>

  </div>

  <!--Messaging component-->
  <Dialog
    v-model:visible="utilities.messaging.visible"
    :position="messagePosition"
    :draggable="false"
    maximizable
    @maximize="messagePosition = 'center'"
    @unmaximize="messagePosition = 'bottomright'"
    @hide="hideMessaging()"
    :breakpoints="{ '1199px': '75vw', '200px': '80vw' }"
    :pt="{
      root:{style:'box-shadow:0 8px 10px 1px rgba(0,0,0,.14),0 3px 14px 2px rgba(0,0,0,.12),0 5px 5px -3px rgba(0,0,0,.2)', class: '!m-0 '},
      mask:{class:''},
      header:{class:'p-2 px-5 rounded-t-lg border-none bg-teal-950 text-white gap-1'}
    }"
  >
    <template #header>
      <p>New Message</p>
    </template>
    <Messaging v-model="utilities.messaging.visible"></Messaging>
  </Dialog>

  <!--Parameters Panel Component-->
  <!-- <Dialog
    v-model:visible="utilities.panel.visible"
    :position="'bottom'"
    :draggable="false"
    maximizable
    :breakpoints="{ '100%': '15vw', '575px': '90vw' }"
    :pt="{
      root:{style:'box-shadow:0 8px 10px 1px rgba(0,0,0,.14),0 3px 14px 2px rgba(0,0,0,.12),0 5px 5px -3px rgba(0,0,0,.2)'},
      mask:{class:''},
      header:{class:'p-2 px-5 rounded-t-lg border-none bg-teal-950 text-white gap-1'}
    }"
  >
    <template #header>
      <p>Parameters Panel</p>
    </template>
    <ParametersPanel/>
  </Dialog> -->

  
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, Router } from "vue-router";
import { getCookie, setCookie } from "@/reusables/functions";
import HomePage from "@/components/HomePage.vue";
import NavigationBar from "@/components/NavigationBar.vue";
import Sidebar from "@/components/Sidebar.vue";
import TopBar from "@/components/TopBar.vue";
import BreadCrumb from "@/components/BreadCrumb.vue";
import Messaging from "@/components/Messaging.vue";
import ParametersPanel from "@/components/ParametersPanel.vue";
import Footer from "@/components/Footer.vue";
import { util } from "zod";
import { main_background } from "@/images";
import { storeToRefs } from "pinia";
import { useUserAccountStore } from "@/stores/UserAccount";

const useraccountstore = useUserAccountStore();
const { userAccount } = storeToRefs(useraccountstore);

const route = useRoute();

const isHovered = ref(false);

const utilities = ref({
  messaging: {
    visible: false,
  },
  panel: {
    visible: false,
    layout: "horizontal",
  },
});

const displayMessaging = () => {
  utilities.value.messaging.visible = !utilities.value.messaging.visible;
  setCookie("messaging_visible", utilities.value.messaging.visible);
};

const hideMessaging = () => {
  //@hide event already automatically sets value to false
  setCookie("messaging_visible", utilities.value.messaging.visible);
};

const displayParamsPanel = () => {
  utilities.value.panel.visible = !utilities.value.panel.visible;
  setCookie("panel_visible", utilities.value.panel.visible);
};

const changeLayoutParamsPanel = () => {
  let layout =
    utilities.value.panel.layout === "horizontal" ? "vertical" : "horizontal";
  utilities.value.panel.layout = layout;
  setCookie("panel_layout", layout);
};

const messagePosition = ref<"bottomright" | "center" | undefined>("bottomright");

onMounted(() => {
  const panel_visible = getCookie("panel_visible");
  const panel_layout = getCookie("panel_layout");
  const messaging_visible = getCookie("messaging_visible");
  if (panel_visible) {
    let boolValue = panel_visible === "true";
    utilities.value.panel.visible = boolValue;
  }
  if (panel_layout) utilities.value.panel.layout = panel_layout;
  if (messaging_visible) {
    let msgbool = messaging_visible === "true";
    utilities.value.messaging.visible = msgbool;
  }
});
</script>

<style scoped>
#main_background {
  background-repeat: no-repeat;
  background-size: cover;
}
</style>
