<template>
    <div class="flex flex-col xl:flex-row items-start gap-3 w-full h-full">
        <div class="w-full h-full xl:w-4/12 flex flex-col gap-2">
            <div class="flex flex-col gap-5 w-full">
                <div class="flex items-center gap-2">
                    <img src="@/assets/hrmo-vector.svg" height="50" width="50" class=""/>
                    <div class="flex flex-col w-full">
                        <p class="text-[#35A174] sm:text-[1.5rem] text-[1rem] w-full drop-shadow-md">Human Resource Management Office</p>
                        <p class="text-[#A13550] sm:text-[1.3rem] text-[0.9rem] w-full drop-shadow-md">Information System</p>
                    </div>
                </div>
            </div>
   

            <div class="flex flex-col xl:flex-row items-start gap-2 w-full h-full grow border-r">
                <div class="w-2/12 h-full">
                    <div class="w-full border-r max-h-[570px] overflow-y-auto">
                        <div class="flex xl:flex-col flex-row flex-wrap items-center justify-center">
                            <!--Rooms-->
                            <!-- <template v-for="_ in 30"> -->
                            <template v-for="(room, index) in personnelWall" :key="index">
                                <div class="flex items-center mx-1 m-2 cursor-pointer hover:bg-slate-200 p-2 rounded-lg" @click="openRoom(room)">
                                    <img :src="JBLMGH_LOGO.href" height="45" width="45"/>
                                </div>
                            </template>
                            <!-- </template> -->
                        </div>
                    </div>
                </div>
                <div v-if="selectedValues.room != null" class="w-10/12 h-full flex flex-col gap-3">
                    <div class="w-full flex flex-row xl:flex-col flex-nowrap px-2 max-h-[300px] overflow-y-auto overflow-x-auto">
                        <template v-for="group in selectedValues.room.groups">
                            <!--Groups-->
                            <!-- <template v-for="_ in 30"> -->
                                <Panel toggleable class="mb-2 text-sm w-full" :pt="{header:{class:'p-0 px-2'}}">
                                    <template #toggleicon="{collapsed}">
                                        <i :class="collapsed ? 'pi pi-chevron-down' : 'pi pi-chevron-up'" class="text-sm"></i>
                                    </template>
                                    <template #header>
                                        <div class="flex items-center grow justify-between">
                                            <p class="truncate">{{group.groupName}}</p>
                                            <Button text class="p-0 flex items-start"><i class="pi pi-plus text-sm"></i></Button>
                                        </div>
                                    </template>
        
                                    <!--Channels-->
                                    <div class="flex flex-col items-start">
                                        <template v-for="channel in group.channels">
                                            <Button text class="p-0 w-full" size="small" @click="openChannel(channel)">
                                                <p class="w-full text-left"><i :class="channel.channelIcon" class="text-xs"></i> {{ channel.channelName }}</p>
                                            </Button>
                                        </template>
                                    </div>
                                </Panel>
                            <!-- </template> -->
                        </template>
                    </div>
                    <div>
                        <!--Members-->
                        <template v-if="selectedValues.channel != null">
                            <Card :pt="{header:{class:'p-2 bg-slate-200 rounded-t-lg'}}">
                                <template #header>
                                    <p class="text-sm">{{ selectedValues.channel.channelName }}</p>
                                </template>
                                <template #content>
                                    <template v-for="member in selectedValues.channel.members">
                                        <div class="flex items-center gap-1">
                                            <img :src="member.userIcon" height="25" width="25"/>
                                            <p class="text-sm">{{ member.full_name }}</p>
                                        </div>
                                    </template>
                                </template>
                            </Card>
                        </template>
                    </div>
                </div>
                <div v-else class="w-10/12 h-full">
                    <p class="text-sm text-center">Your channels can be found here.</p>

                </div>

            </div>

        </div>
        <div class="w-8/12 h-full"> <!--Actual Wall Interaction-->
            <template v-if="selectedValues.channel != null">
                <!-- {{selectedValues.channel}} -->
                <Card :pt="{root:{class:'h-full overflow-y-auto p-2'}, body:{class:'h-full p-2'}, content:{class:'h-full p-2'}, contentcontainer:{class:'h-full'}}">
                    <template #content>
                        <div class="flex items-center mb-3 gap-2">
                            <Avatar :label="userAccount.abbr ?? 'N/A'" class="mr-2 p-2 text-xs" shape="circle"></Avatar>
                            <InputText placeholder="What's on your mind?" class="w-full" size="small"></InputText>
                            <Button size="small" severity="info"><i class="pi pi-upload text-xs"></i>Post</Button>
                        </div>

                        <div class="flex flex-col gap-3">
                            <template v-if="selectedValues.channel.content.length != 0">
                                <template v-for="(item, index) in selectedValues.channel.content" :key="item.id">
                                    {{ item }}
                                    <Card class="shadow-lg" :pt="{ root: { class: 'mb-3' } }">
                                        <template #content>
                                            <div>
                                                <div class="flex items-center gap-2">
                                                <img :src="JBLMGH_LOGO.href" height="30" width="30" />
                                                <p class="text-sm">
                                                    Roger Federer
                                                    <span class="text-xs text-slate-400">Posted at July 9, 2023</span>
                                                </p>
                                                </div>

                                                <p>Amazing caption hohoho</p>
                                                <p>Sample Content</p>
                                                <div class="flex items-center border border-b-none rounded-b-none border-slate-200 rounded-lg">
                                                    {{ item }}
                                                    <Button
                                                        size="small"
                                                        :icon="item.pressed ? 'pi pi-heart text-xs': 'pi pi-thumbs-up text-xs'"
                                                        :label="item.pressed ? 'React' : 'Like'"
                                                        :severity="item.pressed ? 'primary' : 'info'"
                                                        text
                                                        :pt="{
                                                        root: {
                                                            onpointerdown: () => startPress(index),
                                                            onpointerup: () => endPress(index),
                                                            ontouchend: () => endPress(index)
                                                        }
                                                        }"
                                                    >
                                                    
                                                    </Button>

                                                            
                                                    <!-- Emoji Bar -->
                                                    <div
                                                        v-if="showReactions[index]"
                                                        class=" mb-2 flex bg-white border rounded-lg shadow-md p-2 gap-2 z-50"
                                                        @mouseenter="isHoveringPopup[index] = true"
                                                        @mouseleave="() => hideReactions(index)"
                                                        >
                                                        <span
                                                            v-for="(reaction, key) in reactionMap"
                                                            :key="key"
                                                            class="cursor-pointer text-xl hover:scale-125 transition-transform"
                                                            @click="selectReaction(index, key)"
                                                        >
                                                            {{ reaction.emoji }}
                                                        </span>
                                                    </div>

                                                    <i class="pi pi-comment text-xs mr-1"></i><span class="text-xs">1</span>


                                                </div>
                                            </div>
                                        </template>
                                    </Card>
                                </template>
                            </template>
                            <template v-else>
                                Nothing to see here! Add a post or wait for others to share their thoughts.
                            </template>
                        </div>

                    </template>
                </Card>
            </template>
            <template v-else>
                <div class="border rounded flex items-center justify-center h-full">
                    <p class="text-sm">Welcome to you personal wall! Please select room and channel for more posts and conversations.</p>
                </div>
            </template>
        </div>
    </div>

</template>
<script setup lang="ts">
import { ref } from 'vue'
import { JBLMGH_LOGO } from '@/images';
import { storeToRefs } from 'pinia';
import { useUserAccountStore } from '@/stores/UserAccount';
const useraccountstore = useUserAccountStore();
const { userAccount, userModules, initializedToken } = storeToRefs(useraccountstore)

const selectedValues = ref<any>({
    room: null,
    channel: null
})
const personnelWall = ref([ //
    {
        roomName:'HRIS',
        roomIcon: JBLMGH_LOGO.href,
        groups:[
            {
                groupName:'moderator-vc-text',
                channels:[
                    {
                        channelName: 'Daily Announcements',
                        channelIcon: 'pi pi-hashtag',
                        content:[
                            { id: 1, pressed: null, reaction: null },
                            { id: 2, pressed: null, reaction: null },
                            { id: 3, pressed: null, reaction: null }
                        ],
                        members:[
                            {full_name: 'Fredo', userIcon: JBLMGH_LOGO.href}
                        ]
                    },
                    {
                        channelName:'Frequently Asked Questions',
                        channelIcon:'pi pi-question-circle',
                        content:[],
                        members:[
                            {full_name: 'Arnold', userIcon: JBLMGH_LOGO.href}
                        ]
                    }
                ]
            }
        ],
        
    },
    {
        roomName:'IHOMS',
        groups:[
            {
                groupName:'Programming Seniors'
            },
            {
                groupName:'Hardware and Spyware Team'
            }
        ]
    }

])

const openRoom = (room: any) =>{
    selectedValues.value.room = room
    selectedValues.value.channel = null
}

const openChannel = (channel: any)=>{
    selectedValues.value.channel = channel
}

const showReactions = ref<any>({}) // Show/hide reaction bar per item
const timers = ref<any>({}) // Timeout references for press detection
const isHoveringPopup = ref<any>({})  // new ref to track emoji bar hover

// Emoji mapping
const reactionMap = {
  like: { emoji: '👍', label: 'Like', icon: 'pi pi-thumbs-up' },
  love: { emoji: '❤️', label: 'Love', icon: 'pi pi-heart' },
  haha: { emoji: '😂', label: 'Haha', icon: 'pi pi-smile' },
  wow:  { emoji: '😮', label: 'Wow', icon: 'pi pi-megaphone' },
  sad:  { emoji: '😢', label: 'Sad', icon: 'pi pi-question-circle' },
  angry:{ emoji: '😡', label: 'Angry', icon: 'pi pi-ban' }
}

const startPress = (index: any) => {
  console.log('startPress')
  timers.value[index] = setTimeout(() => {
    showReactions.value[index] = true
    selectedValues.value.channel.content[index].pressed = true;
  }, 300)
}

const endPress = (index: any) => {
  clearTimeout(timers.value[index])
  selectedValues.value.channel.content[index].pressed = null;
  // Allow reactions to stay visible if hovered
  setTimeout(() => {
    if (!isHoveringPopup.value[index]) {
      showReactions.value[index] = false
    }
  }, 100)
}

const maybeHideReactions = (index: any) => {
  // Slight delay to allow pointer to enter popup
  setTimeout(() => {
    if (!isHoveringPopup.value[index]) {
      showReactions.value[index] = false
    }
  }, 100)
}

const hideReactions = (index:any ) => {
  isHoveringPopup.value[index] = false
  selectedValues.value.channel.content[index].pressed = null;

  showReactions.value[index] = false
}

const selectReaction = (index: any, key: any) => {
  selectedValues.value.channel.content[index].reaction = key
  //modify here what you want to do with the selected reaction, like axios store to database
  hideReactions(index)
}


</script>