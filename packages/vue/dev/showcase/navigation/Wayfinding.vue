<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  NwBreadcrumb,
  NwBreadcrumbEllipsis,
  NwBreadcrumbItem,
  NwBreadcrumbLink,
  NwBreadcrumbList,
  NwBreadcrumbPage,
  NwBreadcrumbSeparator,
  NwNavbar,
  NwNavbarActions,
  NwNavbarBrand,
  NwNavbarLink,
  NwNavigationMenu,
  NwNavigationMenuContent,
  NwNavigationMenuIndicator,
  NwNavigationMenuItem,
  NwNavigationMenuLink,
  NwNavigationMenuList,
  NwNavigationMenuSub,
  NwNavigationMenuTrigger,
  NwNavigationMenuViewport,
  NwPagination,
  NwPaginationEllipsis,
  NwPaginationFirst,
  NwPaginationLast,
  NwPaginationList,
  NwPaginationListItem,
  NwPaginationNext,
  NwPaginationPrev,
  NwSidenav,
  NwSidenavGroup,
  NwSidenavItem,
  NwSidenavLink,
  NwSidenavList,
} from '../../../src/index.js'

const sizes = ['sm', 'md', 'lg'] as const
const logPage = ref(2)
interface Node {
  readonly name: string
  readonly children?: Node[]
}
const regions: Node[] = [
  { name: 'North relay', children: [{ name: 'Edge 01' }, { name: 'Edge 02' }] },
  { name: 'South relay', children: [{ name: 'Edge 03' }, { name: 'Cold standby' }] },
  { name: 'Archive' },
]
const requests = [
  'GET /routes 200',
  'POST /keys 201',
  'GET /health 200',
  'PUT /limits 204',
  'GET /audit 200',
  'DELETE /keys/7 404',
]
const visibleRequests = computed(() => requests.slice((logPage.value - 1) * 2, logPage.value * 2))
</script>

<template>
  <div class="grid min-w-0 gap-12">
    <section aria-labelledby="nav-bars" class="grid gap-4">
      <h3 id="nav-bars" class="font-display text-2xl font-semibold">Navbar and sidenav</h3>
      <NwNavbar label="Example navigation bar">
        <template #brand><NwNavbarBrand href="#navigation">Relay console</NwNavbarBrand></template>
        <NwNavbarLink href="#navigation" current>Endpoints</NwNavbarLink>
        <NwNavbarLink href="#navigation">Audit logs</NwNavbarLink>
        <template #actions
          ><NwNavbarActions><span class="text-sm text-fg-muted">ops@relay</span></NwNavbarActions>
        </template>
      </NwNavbar>
      <div class="grid gap-6 sm:grid-cols-2">
        <NwSidenav label="Example routes">
          <NwSidenavGroup label="Traffic">
            <NwSidenavList>
              <NwSidenavItem
                ><NwSidenavLink href="#tabs" current>Routes</NwSidenavLink></NwSidenavItem
              >
              <NwSidenavItem
                ><NwSidenavLink href="#pagination">Rate limits</NwSidenavLink></NwSidenavItem
              >
            </NwSidenavList>
          </NwSidenavGroup>
          <NwSidenavGroup label="Security">
            <NwSidenavList>
              <NwSidenavItem><NwSidenavLink href="#tree">Keys</NwSidenavLink></NwSidenavItem>
            </NwSidenavList>
          </NwSidenavGroup>
        </NwSidenav>
        <NwSidenav
          label="Data-driven routes"
          :items="[
            { href: '#actions', label: 'Controls' },
            { href: '#navigation', label: 'Wayfinding', current: true },
            { href: '#overlays', label: 'Overlays' },
          ]"
        />
      </div>
    </section>

    <section id="breadcrumb" aria-labelledby="nav-breadcrumb" class="grid gap-4">
      <h3 id="nav-breadcrumb" class="font-display text-2xl font-semibold">Breadcrumb</h3>
      <NwBreadcrumb
        ><NwBreadcrumbList>
          <NwBreadcrumbItem
            ><NwBreadcrumbLink href="#main">Workspace</NwBreadcrumbLink></NwBreadcrumbItem
          ><NwBreadcrumbSeparator /> <NwBreadcrumbItem><NwBreadcrumbEllipsis /></NwBreadcrumbItem
          ><NwBreadcrumbSeparator />
          <NwBreadcrumbItem
            ><NwBreadcrumbLink href="#navigation">Relays</NwBreadcrumbLink></NwBreadcrumbItem
          ><NwBreadcrumbSeparator />
          <NwBreadcrumbItem><NwBreadcrumbPage>North relay</NwBreadcrumbPage></NwBreadcrumbItem>
        </NwBreadcrumbList></NwBreadcrumb
      >
      <NwBreadcrumb
        label="Data-driven trail"
        :items="[{ href: '#main', label: 'Library' }, { label: 'Navigation' }]"
      />
    </section>

    <section id="navigation-menu" aria-labelledby="nav-menu" class="grid gap-4">
      <h3 id="nav-menu" class="font-display text-2xl font-semibold">Navigation menu</h3>
      <NwNavigationMenu aria-label="Workspace">
        <NwNavigationMenuList>
          <NwNavigationMenuItem value="regions"
            ><NwNavigationMenuTrigger>Regions</NwNavigationMenuTrigger
            ><NwNavigationMenuContent
              ><NwNavigationMenuLink href="#tree" active>North relay</NwNavigationMenuLink
              ><NwNavigationMenuLink href="#pagination"
                >South relay</NwNavigationMenuLink
              ></NwNavigationMenuContent
            ></NwNavigationMenuItem
          >
          <NwNavigationMenuItem value="tools"
            ><NwNavigationMenuTrigger>Tools</NwNavigationMenuTrigger
            ><NwNavigationMenuContent>
              <NwNavigationMenuSub default-value="monitoring"
                ><NwNavigationMenuList
                  ><NwNavigationMenuItem value="monitoring"
                    ><NwNavigationMenuTrigger>Monitoring</NwNavigationMenuTrigger
                    ><NwNavigationMenuContent class="relative"
                      ><NwNavigationMenuLink href="#splitter"
                        >Dashboards</NwNavigationMenuLink
                      ></NwNavigationMenuContent
                    ></NwNavigationMenuItem
                  ></NwNavigationMenuList
                ></NwNavigationMenuSub
              >
            </NwNavigationMenuContent></NwNavigationMenuItem
          >
          <NwNavigationMenuItem
            ><NwNavigationMenuTrigger disabled
              >Billing</NwNavigationMenuTrigger
            ></NwNavigationMenuItem
          >
          <NwNavigationMenuIndicator />
        </NwNavigationMenuList>
        <NwNavigationMenuViewport align="start" />
      </NwNavigationMenu>
    </section>

    <section id="pagination" aria-labelledby="nav-pagination" class="grid gap-4">
      <h3 id="nav-pagination" class="font-display text-2xl font-semibold">Pagination</h3>
      <ul class="divide-y divide-line border border-line bg-canvas-subtle font-mono text-sm">
        <li v-for="request in visibleRequests" :key="request" class="p-3">{{ request }}</li>
      </ul>
      <NwPagination v-model:page="logPage" :total="6" :items-per-page="2" label="Request log pages">
        <NwPaginationList v-slot="{ items }"
          ><NwPaginationFirst /><NwPaginationPrev /><template
            v-for="(item, index) in items"
            :key="index"
            ><NwPaginationListItem
              v-if="item.type === 'page'"
              :value="item.value" /><NwPaginationEllipsis v-else /></template
          ><NwPaginationNext /><NwPaginationLast
        /></NwPaginationList>
      </NwPagination>
      <NwPagination
        v-for="(size, index) in sizes"
        :key="size"
        :size="size"
        :intent="(['primary', 'secondary', 'tertiary'] as const)[index]"
        :total="200"
        :items-per-page="10"
        :default-page="5"
        show-edges
        :label="`Audit pages ${size}`"
      />
      <NwPagination disabled :total="30" :items-per-page="10" label="Offline pages" />
    </section>
  </div>
</template>
