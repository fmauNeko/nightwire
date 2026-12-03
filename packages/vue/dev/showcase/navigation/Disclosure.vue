<script setup lang="ts">
import { ref } from 'vue'
import {
  NwAccordion,
  NwAccordionContent,
  NwAccordionItem,
  NwAccordionTrigger,
  NwCollapsible,
  NwCollapsibleContent,
  NwCollapsibleTrigger,
  NwStepper,
  NwStepperDescription,
  NwStepperIndicator,
  NwStepperItem,
  NwStepperSeparator,
  NwStepperTitle,
  NwStepperTrigger,
  NwTabs,
  NwTabsContent,
  NwTabsIndicator,
  NwTabsList,
  NwTabsTrigger,
} from '../../../src/index.js'

const sizes = ['sm', 'md', 'lg'] as const
const tabVariants = ['line', 'segment'] as const
const accordionVariants = ['line', 'panel', 'ghost'] as const
const view = ref<string | number>('traffic')
const stage = ref(2)
const advanced = ref(true)
const requests = [
  'GET /routes 200',
  'POST /keys 201',
  'GET /health 200',
  'PUT /limits 204',
  'GET /audit 200',
  'DELETE /keys/7 404',
]
const stages = ['Select endpoint', 'Review route', 'Confirm changes']
</script>

<template>
  <div class="grid min-w-0 gap-12">
    <section id="tabs" aria-labelledby="nav-tabs" class="grid gap-4">
      <h3 id="nav-tabs" class="font-display text-2xl font-semibold">Tabs</h3>
      <NwTabs v-model="view" stretch>
        <NwTabsList aria-label="Endpoint views">
          <NwTabsTrigger value="traffic">Traffic</NwTabsTrigger>
          <NwTabsTrigger value="keys">Keys</NwTabsTrigger>
          <NwTabsTrigger value="billing" disabled>Billing</NwTabsTrigger>
          <NwTabsIndicator />
        </NwTabsList>
        <NwTabsContent value="traffic"
          ><p class="bg-canvas-subtle p-4 text-fg-muted">
            12.4k requests in the last hour, 0.2% errors.
          </p></NwTabsContent
        >
        <NwTabsContent value="keys"
          ><p class="bg-canvas-subtle p-4 text-fg-muted">
            Three active keys, one expiring.
          </p></NwTabsContent
        >
      </NwTabs>
      <div class="grid min-w-0 gap-6 xl:grid-cols-2">
        <div v-for="variant in tabVariants" :key="variant" class="grid min-w-0 gap-4">
          <NwTabs
            v-for="(size, index) in sizes"
            :key="size"
            :variant="variant"
            :size="size"
            :intent="(['primary', 'secondary', 'tertiary'] as const)[index]"
            default-value="map"
          >
            <NwTabsList :aria-label="`${variant} ${size} tabs`">
              <NwTabsTrigger value="map">Map</NwTabsTrigger>
              <NwTabsTrigger value="log">Log</NwTabsTrigger>
              <NwTabsIndicator />
            </NwTabsList>
            <NwTabsContent value="map">{{ variant }} / {{ size }} / route map</NwTabsContent>
            <NwTabsContent value="log">Recent changes</NwTabsContent>
          </NwTabs>
        </div>
        <NwTabs
          v-for="variant in tabVariants"
          :key="`vertical-${variant}`"
          :variant="variant"
          orientation="vertical"
          default-value="audio"
        >
          <NwTabsList :aria-label="`Vertical ${variant} settings`">
            <NwTabsTrigger value="audio">Alerts</NwTabsTrigger>
            <NwTabsTrigger value="video">Webhooks</NwTabsTrigger>
            <NwTabsIndicator />
          </NwTabsList>
          <NwTabsContent value="audio">Page the on-call engineer.</NwTabsContent>
          <NwTabsContent value="video">Post to the incident channel.</NwTabsContent>
        </NwTabs>
        <NwTabs
          label="Data-driven views"
          :items="[
            { value: 'summary', label: 'Summary' },
            { value: 'raw', label: 'Raw' },
          ]"
        >
          <template #summary>Generated from items with named panel slots.</template>
          <template #raw>{ "status": "ok" }</template>
        </NwTabs>
      </div>
    </section>

    <section id="stepper" aria-labelledby="nav-stepper" class="grid gap-6">
      <h3 id="nav-stepper" class="font-display text-2xl font-semibold">Stepper</h3>
      <NwStepper
        v-slot="{ nextStep, prevStep, isLastStep, isFirstStep }"
        v-model="stage"
        class="flex-wrap"
      >
        <NwStepperItem v-for="(title, index) in stages" :key="title" :step="index + 1">
          <NwStepperTrigger
            ><NwStepperIndicator /><NwStepperTitle as="span">{{
              title
            }}</NwStepperTitle></NwStepperTrigger
          >
          <NwStepperDescription>{{
            ['Choose a relay', 'Check every hop', 'Apply to production'][index]
          }}</NwStepperDescription>
          <NwStepperSeparator v-if="index < stages.length - 1" />
        </NwStepperItem>
        <div class="flex w-full flex-wrap gap-3">
          <button
            type="button"
            :disabled="isFirstStep"
            class="min-h-10 rounded-sm px-4 text-fg-muted hover:bg-panel-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:text-fg-disabled"
            @click="prevStep"
          >
            Previous
          </button>
          <button
            type="button"
            :disabled="isLastStep"
            class="min-h-10 rounded-sm bg-primary px-4 font-semibold text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:bg-panel disabled:text-fg-disabled"
            @click="nextStep"
          >
            Next
          </button>
        </div>
      </NwStepper>
      <div class="grid gap-6 md:grid-cols-2">
        <NwStepper
          orientation="vertical"
          intent="secondary"
          :default-value="2"
          :linear="false"
          :items="[
            { title: 'Draft', description: 'Saved locally' },
            { title: 'Review', description: 'Waiting on two approvals' },
            { title: 'Publish', description: 'Locked until review', disabled: true },
          ]"
        />
        <NwStepper :default-value="3" :items="['Plan', 'Build', 'Ship']" intent="success" />
      </div>
    </section>

    <section id="accordion" aria-labelledby="nav-accordion" class="grid gap-4">
      <h3 id="nav-accordion" class="font-display text-2xl font-semibold">Accordion</h3>
      <div class="grid min-w-0 gap-6 xl:grid-cols-3">
        <NwAccordion
          v-for="variant in accordionVariants"
          :key="variant"
          :variant="variant"
          :type="variant === 'panel' ? 'multiple' : 'single'"
          :default-value="variant === 'panel' ? ['routing'] : 'routing'"
          collapsible
        >
          <NwAccordionItem value="routing"
            ><NwAccordionTrigger>{{ variant }} routing</NwAccordionTrigger
            ><NwAccordionContent
              >Requests follow the lowest-latency available route.</NwAccordionContent
            ></NwAccordionItem
          >
          <NwAccordionItem value="checks"
            ><NwAccordionTrigger>Health checks</NwAccordionTrigger
            ><NwAccordionContent
              >Connectivity is checked before failover.</NwAccordionContent
            ></NwAccordionItem
          >
          <NwAccordionItem value="audit" disabled
            ><NwAccordionTrigger>Audit logs</NwAccordionTrigger
            ><NwAccordionContent>Requires the auditor role.</NwAccordionContent></NwAccordionItem
          >
        </NwAccordion>
      </div>
      <NwAccordion
        type="single"
        collapsible
        :items="[
          { value: 'limits', label: 'Data-driven: rate limits' },
          { value: 'retries', label: 'Data-driven: retries' },
        ]"
      >
        <template #limits>1,000 requests per minute per key.</template>
        <template #retries>Three retries with exponential backoff.</template>
      </NwAccordion>
    </section>

    <section id="collapsible" aria-labelledby="nav-collapsible" class="grid gap-4">
      <h3 id="nav-collapsible" class="font-display text-2xl font-semibold">Collapsible</h3>
      <NwCollapsible v-model:open="advanced"
        ><NwCollapsibleTrigger
          >{{ advanced ? 'Hide' : 'Show' }} advanced settings</NwCollapsibleTrigger
        ><NwCollapsibleContent
          ><p class="px-3 py-4">
            Retry budget: 3. Circuit breaker opens after 50% errors.
          </p></NwCollapsibleContent
        ></NwCollapsible
      >
      <NwCollapsible disabled
        ><NwCollapsibleTrigger>Danger zone (locked)</NwCollapsibleTrigger
        ><NwCollapsibleContent>Delete the endpoint.</NwCollapsibleContent></NwCollapsible
      >
    </section>
  </div>
</template>
