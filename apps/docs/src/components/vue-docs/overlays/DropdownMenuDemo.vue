<script setup lang="ts">
import { ref } from 'vue'
import {
  NwButton,
  NwDropdownMenu,
  NwDropdownMenuCheckboxItem,
  NwDropdownMenuContent,
  NwDropdownMenuGroup,
  NwDropdownMenuItem,
  NwDropdownMenuLabel,
  NwDropdownMenuRadioGroup,
  NwDropdownMenuRadioItem,
  NwDropdownMenuSeparator,
  NwDropdownMenuShortcut,
  NwDropdownMenuSub,
  NwDropdownMenuSubContent,
  NwDropdownMenuSubTrigger,
  NwDropdownMenuTrigger,
  NwProvider,
} from '@nightwire/vue'

const last = ref('none')
const monitored = ref(true)
const tier = ref('standard')
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <NwDropdownMenu>
        <NwDropdownMenuTrigger as-child>
          <NwButton variant="outline">Relay actions</NwButton>
        </NwDropdownMenuTrigger>
        <NwDropdownMenuContent>
          <NwDropdownMenuLabel>Relay fra-02</NwDropdownMenuLabel>
          <NwDropdownMenuGroup>
            <NwDropdownMenuItem @select="last = 'restarted'">
              Restart
              <NwDropdownMenuShortcut>Ctrl+R</NwDropdownMenuShortcut>
            </NwDropdownMenuItem>
            <NwDropdownMenuItem disabled>Promote to primary</NwDropdownMenuItem>
            <NwDropdownMenuSub>
              <NwDropdownMenuSubTrigger>Move to region</NwDropdownMenuSubTrigger>
              <NwDropdownMenuSubContent>
                <NwDropdownMenuItem @select="last = 'moved to eu-west'">eu-west</NwDropdownMenuItem>
                <NwDropdownMenuItem @select="last = 'moved to eu-north'"
                  >eu-north</NwDropdownMenuItem
                >
              </NwDropdownMenuSubContent>
            </NwDropdownMenuSub>
          </NwDropdownMenuGroup>
          <NwDropdownMenuSeparator />
          <NwDropdownMenuCheckboxItem v-model="monitored">Monitoring</NwDropdownMenuCheckboxItem>
          <NwDropdownMenuSeparator />
          <NwDropdownMenuLabel>Tier</NwDropdownMenuLabel>
          <NwDropdownMenuRadioGroup v-model="tier">
            <NwDropdownMenuRadioItem value="standard">Standard</NwDropdownMenuRadioItem>
            <NwDropdownMenuRadioItem value="priority">Priority</NwDropdownMenuRadioItem>
          </NwDropdownMenuRadioGroup>
          <NwDropdownMenuSeparator />
          <NwDropdownMenuItem intent="danger" @select="last = 'drained'">Drain</NwDropdownMenuItem>
        </NwDropdownMenuContent>
      </NwDropdownMenu>
      <output class="text-sm text-fg-muted"
        >Last action: {{ last }} · monitoring: {{ monitored }} · tier: {{ tier }}</output
      >
    </div>
  </NwProvider>
</template>
