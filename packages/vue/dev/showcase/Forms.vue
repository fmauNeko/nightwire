<script setup lang="ts">
import Choices from './forms/Choices.vue'
import Compound from './forms/Compound.vue'
import NodeForm from './forms/NodeForm.vue'
import Numbers from './forms/Numbers.vue'
import TextEntry from './forms/TextEntry.vue'
</script>
<template>
  <section id="forms" aria-labelledby="forms-title" class="grid min-w-0 gap-10">
    <h2 id="forms-title" class="font-display text-3xl font-semibold">Forms</h2>
    <NodeForm />
    <TextEntry />
    <Choices />
    <Numbers />
    <Compound />
  </section>
</template>
